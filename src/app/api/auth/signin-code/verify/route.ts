import { NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/db'
import { createSession } from '@/lib/session'
import { clientIp, rateLimit, tooManyRequests } from '@/lib/rate-limit'
import { MAX_CODE_ATTEMPTS, codeMatches, normalizeCode } from '@/lib/signin-code'

const schema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email('Enter a valid email')),
  code: z.string().max(20),
})

const WRONG = 'That code is wrong or has expired. Check the newest email, or ask for a new code.'

export async function POST(request: Request) {
  const ip = clientIp(request)
  const limited = await rateLimit(`signin-code-verify:ip:${ip}`, {
    limit: 20,
    windowMs: 15 * 60_000,
  })
  if (!limited.ok) {
    return tooManyRequests(
      limited.retryAfter,
      'Too many attempts. Please wait a few minutes and try again.',
    )
  }

  const parsed = schema.safeParse(await request.json().catch(() => null))
  const code = parsed.success ? normalizeCode(parsed.data.code) : null
  if (!parsed.success || !code) {
    return NextResponse.json({ error: 'Enter the 6-digit code from the email.' }, { status: 400 })
  }

  const user = await prisma.user.findUnique({ where: { email: parsed.data.email } })
  // Queried even when there is no account (against an id that cannot exist),
  // so the two cases take the same time and timing does not reveal accounts.
  const live = await prisma.signInCode.findFirst({
    where: { userId: user?.id ?? 'no-such-user', usedAt: null, expiresAt: { gt: new Date() } },
    orderBy: { createdAt: 'desc' },
  })

  // Same answer for no account, no code, and a wrong code.
  if (!user || !live) return NextResponse.json({ error: WRONG }, { status: 401 })

  /**
   * Every guess, right or wrong, first claims one of the code's five attempts
   * in a single conditional UPDATE. Postgres re-checks `attempts < 5` under
   * the row lock, so a burst of parallel guesses gets exactly five through and
   * the rest are refused. (Reading `attempts` and writing it back separately
   * would let every parallel request see "0 so far".)
   */
  const claimed = await prisma.signInCode.updateMany({
    where: { id: live.id, usedAt: null, attempts: { lt: MAX_CODE_ATTEMPTS } },
    data: { attempts: { increment: 1 } },
  })
  if (claimed.count !== 1) return NextResponse.json({ error: WRONG }, { status: 401 })

  if (!codeMatches(user.id, code, live.codeHash)) {
    // Out of attempts: burn it, so only a new code (under the email limits)
    // can be tried.
    await prisma.signInCode.updateMany({
      where: { id: live.id, usedAt: null, attempts: { gte: MAX_CODE_ATTEMPTS } },
      data: { usedAt: new Date() },
    })
    return NextResponse.json({ error: WRONG }, { status: 401 })
  }

  // Conditional on still being unused, so two requests racing with the same
  // code cannot both sign in.
  const spent = await prisma.signInCode.updateMany({
    where: { id: live.id, usedAt: null },
    data: { usedAt: new Date() },
  })
  if (spent.count !== 1) return NextResponse.json({ error: WRONG }, { status: 401 })

  await createSession({ userId: user.id, email: user.email })
  return NextResponse.json({ user: { id: user.id, email: user.email, name: user.name } })
}
