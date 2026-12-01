import { NextResponse, after } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/db'
import { sendSignInCodeEmail } from '@/lib/email'
import { clientIp, rateLimit, tooManyRequests } from '@/lib/rate-limit'
import { claimAuthMail } from '@/lib/auth-mail-log'
import { CODE_TTL_MS, hashSignInCode, newSignInCode } from '@/lib/signin-code'
import {
  TURNSTILE_FAILED_MESSAGE,
  turnstileEnabled,
  verifyTurnstile,
} from '@/lib/turnstile'

const schema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email('Enter a valid email')),
  turnstileToken: z.string().optional(),
})

/**
 * Emails a sign-in code. This sends mail to a typed address, the same shape
 * as the password reset the September bot abused, so it is guarded the same
 * way: Turnstile, then lib/auth-mail-guard.ts (paid order or admin, account at
 * least an hour old, per-inbox and site-wide limits shared with resets). The
 * response is identical whatever happens.
 */
export async function POST(request: Request) {
  const ip = clientIp(request)
  const limited = await rateLimit(`signin-code:ip:${ip}`, {
    limit: 5,
    windowMs: 15 * 60_000,
  })
  if (!limited.ok) {
    return tooManyRequests(
      limited.retryAfter,
      'Too many code requests. Please wait a few minutes and try again.',
    )
  }

  const parsed = schema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Invalid input' },
      { status: 400 },
    )
  }

  if (turnstileEnabled()) {
    const check = await verifyTurnstile(parsed.data.turnstileToken, ip)
    if (!check.ok) {
      return NextResponse.json({ error: TURNSTILE_FAILED_MESSAGE }, { status: 403 })
    }
  }

  // The lookup and the send run after the response has gone out, so the
  // response takes the same time whether or not the address has an account.
  // Otherwise the extra database work and the email send would be a timing
  // signal for which addresses have accounts.
  const email = parsed.data.email
  after(async () => {
    try {
      const { user, decision } = await claimAuthMail(email, 'signin-code')

      if (user && decision.send) {
        // Only the newest code works.
        await prisma.signInCode.updateMany({
          where: { userId: user.id, usedAt: null },
          data: { usedAt: new Date() },
        })
        const code = newSignInCode()
        await prisma.signInCode.create({
          data: {
            userId: user.id,
            codeHash: hashSignInCode(user.id, code),
            expiresAt: new Date(Date.now() + CODE_TTL_MS),
          },
        })
        await sendSignInCodeEmail(user.email, code)
      }
    } catch (error) {
      console.error('[signin-code] could not send', error)
    }
  })

  return NextResponse.json({
    ok: true,
    message:
      'If that email has an account with an order on it, we’ve sent a 6-digit code. It expires in 10 minutes.',
  })
}
