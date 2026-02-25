'use client'

import Link from 'next/link'
import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Loader2 } from 'lucide-react'

type SignUpSuccessClientProps = {
  email: string
}

const APP_URL = process.env.REACT_APP_API_URL ?? ''
const EMAIL_REDIRECT_URL = APP_URL
  ? `${APP_URL.replace(/\/$/, '')}/auth/callback`
  : '/auth/callback'

export default function SignUpSuccessClient({
  email,
}: SignUpSuccessClientProps) {
  const [isResending, setIsResending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)

  const handleResend = async () => {
    if (!email) {
      setError('Missing email. Please return to sign up and try again.')
      return
    }

    setIsResending(true)
    setError(null)
    setMessage(null)

    try {
      const supabase = createClient()
      const { error: resendError } = await supabase.auth.resend({
        type: 'signup',
        email,
        options: {
          emailRedirectTo: EMAIL_REDIRECT_URL,
        },
      })

      if (resendError) {
        setError(resendError.message)
        return
      }

      setMessage('Verification email sent. Please check your inbox.')
    } catch (resendError) {
      setError(
        resendError instanceof Error
          ? resendError.message
          : 'Network error. Please try again.'
      )
    } finally {
      setIsResending(false)
    }
  }

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-6">
      <div className="w-full max-w-sm space-y-8 text-center">
        <div className="space-y-4">
          <div className="text-5xl mb-4">OK</div>
          <h1 className="text-3xl font-bold">
            Account Created Successfully!
          </h1>
          <p className="text-neutral-400">
            Check your email to confirm your account. Once verified, you can sign in and start scanning.
          </p>
          {email && (
            <p className="text-sm text-neutral-300 break-all">
              Verification sent to: <span className="font-medium text-white">{email}</span>
            </p>
          )}
        </div>

        {error && (
          <div className="p-3 rounded bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
            {error}
          </div>
        )}

        {message && (
          <div className="p-3 rounded bg-green-500/10 border border-green-500/30 text-green-400 text-sm">
            {message}
          </div>
        )}

        <div className="space-y-3">
          <button
            type="button"
            onClick={handleResend}
            disabled={isResending}
            className="block w-full px-6 py-3 rounded border border-neutral-700 hover:border-white transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isResending ? (
              <span className="inline-flex items-center justify-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                Resending verification...
              </span>
            ) : (
              'Resend verification email'
            )}
          </button>

          <Link
            href="/auth/login"
            className="block w-full px-6 py-3 rounded bg-white text-black hover:bg-neutral-200 transition font-medium"
          >
            Back to Sign In
          </Link>
          <Link
            href="/"
            className="block w-full px-6 py-3 rounded border border-neutral-700 hover:border-white transition"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}
