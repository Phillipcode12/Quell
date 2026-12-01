import { NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/db'
import { hashPassword } from '@/lib/auth'
import { createSession } from '@/lib/session'
import { clientIp, rateLimit, tooManyRequests } from '@/lib/rate-limit'
import { REGISTRATION_CLOSED_MESSAGE, registrationOpen } from '@/lib/registration'
import { REGISTRATION_BUSY_MESSAGE } from '@/lib/auth-mail-guard'
import { claimRegistration } from '@/lib/auth-mail-log'
import {
  TURNSTILE_FAILED_MESSAGE,
  turnstileEnabled,
  verifyTurnstile,
} from '@/lib/turnstile'

const schema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(100),
  // Normalize before validating so " Me@Example.com " is accepted and stored lowercase.
  email: z.string().trim().toLowerCase().pipe(z.email('Enter a valid email')),
  password: z.string().min(8, 'Password must be at least 8 characters').max(200),
  turnstileToken: z.string().optional(),
})

export async function POST(request: Request) {
  // Checked before anything else, including the rate limit: while this is
  // closed the endpoint does no work at all, so a bot cannot use it to probe
  // which addresses already have accounts.
  if (!registrationOpen()) {
    return NextResponse.json({ error: REGISTRATION_CLOSED_MESSAGE }, { status: 403 })
  }

  // Slows down bulk account creation from a single host.
  const ip = clientIp(request)
  const limited = await rateLimit(`register:ip:${ip}`, {
    limit: 5,
    windowMs: 60 * 60_000,
  })
  if (!limited.ok) {
    return tooManyRequests(
      limited.retryAfter,
      'Too many accounts created from this location. Please try again later.',
    )
  }

  const body = await request.json().catch(() => null)
  const parsed = schema.safeParse(body)

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Invalid input' },
      { status: 400 },
    )
  }

  // Before the existence check below, which is the part a bot could otherwise
  // use to learn which addresses already have accounts.
  if (turnstileEnabled()) {
    const check = await verifyTurnstile(parsed.data.turnstileToken, ip)
    if (!check.ok) {
      return NextResponse.json({ error: TURNSTILE_FAILED_MESSAGE }, { status: 403 })
    }
  }

  // A ceiling on new accounts for the whole site. Turnstile alone did not stop
  // the September bot (it bought solved tokens), so a burst is cut off here and
  // an admin is emailed. See lib/auth-mail-guard.ts.
  if (!(await claimRegistration())) {
    return NextResponse.json({ error: REGISTRATION_BUSY_MESSAGE }, { status: 429 })
  }

  const { name, email, password } = parsed.data

  const existing = await prisma.user.findUnique({ where: { email } })
  if (existing) {
    return NextResponse.json(
      { error: 'An account with that email already exists.' },
      { status: 409 },
    )
  }

  const user = await prisma.user.create({
    data: { name, email, passwordHash: await hashPassword(password) },
    select: { id: true, email: true, name: true },
  })

  await createSession({ userId: user.id, email: user.email })

  return NextResponse.json({ user }, { status: 201 })
}
