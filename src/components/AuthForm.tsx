'use client'

import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useState } from 'react'
import { PasswordField } from '@/components/PasswordField'
import { Turnstile, resetTurnstile } from '@/components/Turnstile'

export function AuthForm({
  mode,
  /**
   * Whether to offer "Create one" beneath the sign-in form.
   *
   * Passed in from the page rather than read here, because the flag lives in
   * an environment variable and this is a client component. Defaults to true
   * so the register form — which is only rendered when registration is open
   * anyway — never has to think about it.
   */
  canRegister = true,
  /** Turnstile site key. Absent means it is not configured here. */
  siteKey,
}: {
  mode: 'login' | 'register'
  canRegister?: boolean
  siteKey?: string
}) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [token, setToken] = useState<string | null>(null)

  const isRegister = mode === 'register'

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setLoading(true)

    const form = new FormData(event.currentTarget)
    const payload = Object.fromEntries(form) as Record<string, string>

    // Checked here rather than server-side: the confirmation is a typing aid,
    // not a credential. The API only ever receives one password, so there is
    // nothing for it to compare.
    if (isRegister && payload.password !== payload.confirm) {
      setError('Those passwords don\u2019t match.')
      setLoading(false)
      return
    }
    delete payload.confirm

    // Only registration is gated. Sign-in is not: a bot guessing passwords is
    // already met by the per-account rate limit, and putting a challenge in
    // front of the form real customers use every visit costs more than it buys.
    if (isRegister && token) payload.turnstileToken = token

    try {
      const res = await fetch(
        isRegister ? '/api/auth/register' : '/api/auth/login',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        },
      )
      const data = await res.json()

      if (!res.ok) {
        setError(data.error ?? 'Something went wrong.')
        if (isRegister) {
          // The token just spent is single-use and now worthless.
          resetTurnstile()
          setToken(null)
        }
        return
      }

      // Only allow same-site relative paths, so ?next= can't send users off-site.
      const next = searchParams.get('next')
      const target = next?.startsWith('/') && !next.startsWith('//') ? next : '/account'

      router.push(target)
      router.refresh()
    } catch {
      setError('Could not reach the server.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-md px-6 py-12">
      <div className="rounded-2xl border border-line bg-surface p-8">
        <h1 className="text-2xl font-semibold tracking-tight">
          {isRegister ? 'Create your account' : 'Sign in'}
        </h1>
        <p className="mt-2 text-sm text-muted">
          {isRegister
            ? 'An account lets you track your orders and reorder in one click.'
            : 'Welcome back.'}
        </p>

        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          {isRegister && (
            <Field
              label="Full name"
              name="name"
              type="text"
              autoComplete="name"
              required
            />
          )}

          <Field
            label="Email"
            name="email"
            type="email"
            autoComplete="email"
            required
          />

          <PasswordField
            label="Password"
            name="password"
            autoComplete={isRegister ? 'new-password' : 'current-password'}
            minLength={isRegister ? 8 : undefined}
            required
            hint={isRegister ? 'At least 8 characters.' : undefined}
          />

          {isRegister && (
            <PasswordField
              label="Confirm password"
              name="confirm"
              autoComplete="new-password"
              minLength={8}
              required
            />
          )}

          {!isRegister && (
            <p className="flex justify-between gap-4 text-sm">
              <Link
                href={
                  searchParams.get('next')
                    ? `/login/code?next=${encodeURIComponent(searchParams.get('next')!)}`
                    : '/login/code'
                }
                className="text-muted hover:text-brand-light hover:underline"
              >
                Email me a code instead
              </Link>
              <Link
                href="/forgot-password"
                className="text-muted hover:text-brand-light hover:underline"
              >
                Forgot your password?
              </Link>
            </p>
          )}

          {isRegister && siteKey && (
            <Turnstile siteKey={siteKey} onToken={setToken} />
          )}

          {error && (
            <p className="rounded-lg border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-300">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading || (isRegister && Boolean(siteKey) && !token)}
            className="w-full rounded-lg bg-brand px-4 py-3 font-semibold text-black transition hover:bg-brand-light disabled:opacity-60"
          >
            {loading
              ? 'Working…'
              : isRegister
                ? 'Create account'
                : 'Sign in'}
          </button>
        </form>

        {/* While registration is closed, "Create one" would send someone to a
            page that only explains why they can't. Point them at the thing
            they actually came to do instead — buying has never needed an
            account. */}
        {isRegister || canRegister ? (
          <p className="mt-6 text-center text-sm text-muted">
            {isRegister ? 'Already have an account? ' : "Don't have an account? "}
            <Link
              href={isRegister ? '/login' : '/register'}
              className="font-medium text-brand hover:underline"
            >
              {isRegister ? 'Sign in' : 'Create one'}
            </Link>
          </p>
        ) : (
          <p className="mt-6 text-center text-sm text-muted">
            New accounts are paused.{' '}
            <Link href="/#buy" className="font-medium text-brand hover:underline">
              You can order as a guest
            </Link>
            .
          </p>
        )}
      </div>
    </div>
  )
}

function Field({
  label,
  hint,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  label: string
  hint?: string
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium">{label}</span>
      <input
        {...props}
        className="mt-1.5 w-full rounded-md border border-line bg-surface-2 px-3 py-2.5 text-white outline-none focus:border-brand"
      />
      {hint && <span className="mt-1 block text-xs text-muted">{hint}</span>}
    </label>
  )
}
