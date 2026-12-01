import type { Metadata } from 'next'
import { Suspense } from 'react'
import { redirect } from 'next/navigation'
import { CodeSignInForm } from '@/components/CodeSignInForm'
import { getCurrentUser } from '@/lib/auth'

export const metadata: Metadata = {
  title: 'Sign in with a code',
  robots: { index: false, follow: true },
}

export const dynamic = 'force-dynamic'

export default async function CodeSignInPage() {
  if (await getCurrentUser()) redirect('/account')

  return (
    <Suspense>
      <CodeSignInForm siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY} />
    </Suspense>
  )
}
