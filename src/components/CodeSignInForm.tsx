'use client'

import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useState } from 'react'
import { Turnstile, resetTurnstile } from '@/components/Turnstile'

/**
 * Sign in with a six-digit code sent by email, in two steps: ask for the code
 * (behind Turnstile, since it sends mail), then type it in.
 */
export function CodeSignInForm({ siteKey }: { siteKey?: string }) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [token, setToken] = useState<string | null>(null)

  async function requestCode(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setLoading(true)
    try {
      const res = await fetch('/api/auth/signin-code/request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, turnstileToken: token }),
      })
      const data = await res.json()
      // A Turnstile token is single-use, so it is spent whatever happened.
      resetTurnstile()
      setToken(null)
      if (!res.ok) {
        setError(data.error ?? 'Something went wrong.')
        return
      }
      setSent(data.message)
    } catch {
      setError('Could not reach the server.')
    } finally {
      setLoading(false)
    }
  }

  async function verifyCode(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setLoading(true)
    const form = new FormData(event.currentTarget)
    try {
      const res = await fetch('/api/auth/signin-code/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, code: form.get('code') }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error ?? 'Something went wrong.')
        return
      }
      // Only same-site relative paths, so ?next= can't send anyone off-site.
      const next = searchParams.get('next')
      router.push(next?.startsWith('/') && !next.startsWith('//') ? next : '/account')
      router.refresh()
    } catch {
      setError('Could not reach the server.')
    } finally {
      setLoading(false)
    }
  }

  const inputClass =
    'mt-1.5 w-full rounded-md border border-line bg-surface-2 px-3 py-2.5 text-white outline-none focus:border-brand'
  const buttonClass =
    'w-full rounded-lg bg-brand px-4 py-3 font-semibold text-black transition hover:bg-brand-light disabled:opacity-60'
  const errorBox = error && (
    <p className="rounded-lg border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-300">
      {error}
    </p>
  )

  return (
    <div className="mx-auto max-w-md px-6 py-12">
      <div className="rounded-2xl border border-line bg-surface p-8">
        <h1 className="text-2xl font-semibold tracking-tight">Sign in with a code</h1>

        {sent ? (
          <>
            <p className="mt-4 rounded-lg border border-brand/40 bg-brand/10 p-4 text-sm leading-relaxed text-brand-light">
              {sent}
            </p>
            <form key="verify" onSubmit={verifyCode} className="mt-6 space-y-4">
              <label className="block">
                <span className="text-sm font-medium">6-digit code</span>
                <input
                  name="code"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  pattern="[0-9 \-]*"
                  maxLength={9}
                  required
                  autoFocus
                  className={`${inputClass} text-lg tracking-[0.3em]`}
                />
              </label>
              {errorBox}
              <button type="submit" disabled={loading} className={buttonClass}>
                {loading ? 'Checking…' : 'Sign in'}
              </button>
            </form>
            <p className="mt-6 text-center text-sm text-muted">
              No email?{' '}
              <button
                type="button"
                onClick={() => {
                  setSent(null)
                  setError(null)
                }}
                className="font-medium text-brand-light hover:underline"
              >
                Send another code
              </button>
            </p>
          </>
        ) : (
          <>
            <p className="mt-2 text-sm text-muted">
              We’ll email you a code instead of asking for your password. Codes go
              to accounts that have placed an order.
            </p>
            <form key="request" onSubmit={requestCode} className="mt-6 space-y-4">
              <label className="block">
                <span className="text-sm font-medium">Email</span>
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClass}
                />
              </label>

              {siteKey && <Turnstile siteKey={siteKey} onToken={setToken} />}
              {errorBox}

              {/* Waits for the Turnstile token when Turnstile is configured;
                  without a site key the server skips the check too. */}
              <button
                type="submit"
                disabled={loading || (Boolean(siteKey) && !token)}
                className={buttonClass}
              >
                {loading ? 'Sending…' : 'Email me a code'}
              </button>
            </form>
          </>
        )}

        <p className="mt-6 text-center text-sm text-muted">
          <Link href="/login" className="font-medium text-brand-light hover:underline">
            Sign in with your password instead
          </Link>
        </p>
      </div>
    </div>
  )
}
