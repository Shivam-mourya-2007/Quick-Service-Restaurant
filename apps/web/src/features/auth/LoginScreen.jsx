import { useEffect, useRef, useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { hasCompletedOnboarding } from '@/lib/onboardingStorage'
import { supabase } from '@/lib/supabase'
import { useAuth } from './AuthContext'

const OTP_LENGTH = 6
const RESEND_COOLDOWN_SECONDS = 60

function LoginScreen() {
  const { session, loading: authLoading } = useAuth()
  const location = useLocation()

  const [step, setStep] = useState('email')
  const [email, setEmail] = useState('')
  const [otpDigits, setOtpDigits] = useState(Array(OTP_LENGTH).fill(''))
  const [cooldown, setCooldown] = useState(0)
  const [submitting, setSubmitting] = useState(false)
  const [googleLoading, setGoogleLoading] = useState(false)
  const [error, setError] = useState('')

  const inputRefs = useRef([])

  useEffect(() => {
    if (cooldown <= 0) return undefined
    const timer = setTimeout(() => setCooldown((c) => c - 1), 1000)
    return () => clearTimeout(timer)
  }, [cooldown])

  useEffect(() => {
    function handlePageShow() {
      setGoogleLoading(false)
    }
    window.addEventListener('pageshow', handlePageShow)
    return () => window.removeEventListener('pageshow', handlePageShow)
  }, [])

  if (!authLoading && session) {
    const onboardingDone = hasCompletedOnboarding(session.user?.id)
    const redirectTo = onboardingDone
      ? location.state?.from?.pathname || '/home'
      : '/onboarding/cards'
    return <Navigate to={redirectTo} replace />
  }

  async function handleSendOtp(event) {
    event?.preventDefault()
    const trimmed = email.trim().toLowerCase()
    if (!trimmed) {
      setError('Please enter your email address.')
      return
    }

    setError('')
    setSubmitting(true)
    const { error: otpError } = await supabase.auth.signInWithOtp({
      email: trimmed,
      options: { shouldCreateUser: true },
    })
    setSubmitting(false)

    if (otpError) {
      setError(otpError.message)
      return
    }

    setEmail(trimmed)
    setStep('otp')
    setCooldown(RESEND_COOLDOWN_SECONDS)
    setOtpDigits(Array(OTP_LENGTH).fill(''))
    setTimeout(() => inputRefs.current[0]?.focus(), 50)
  }

  async function handleVerifyOtp(event) {
    event?.preventDefault()
    const token = otpDigits.join('')
    if (token.length !== OTP_LENGTH) {
      setError('Please enter the 6-digit verification code.')
      return
    }

    setError('')
    setSubmitting(true)
    const { error: verifyError } = await supabase.auth.verifyOtp({
      email: email.trim().toLowerCase(),
      token,
      type: 'email',
    })
    setSubmitting(false)

    if (verifyError) {
      setError(verifyError.message)
    }
  }

  async function handleResend() {
    if (cooldown > 0 || submitting) return
    setError('')
    setSubmitting(true)
    const { error: resendError } = await supabase.auth.signInWithOtp({
      email: email.trim().toLowerCase(),
      options: { shouldCreateUser: true },
    })
    setSubmitting(false)

    if (resendError) {
      setError(resendError.message)
      return
    }
    setCooldown(RESEND_COOLDOWN_SECONDS)
    setOtpDigits(Array(OTP_LENGTH).fill(''))
    inputRefs.current[0]?.focus()
  }

  async function handleGoogleSignIn() {
    setError('')
    setGoogleLoading(true)
    const { error: oauthError } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/login`,
      },
    })
    if (oauthError) {
      setGoogleLoading(false)
      setError(oauthError.message)
    }
  }

  function handleDigitChange(index, rawValue) {
    const cleaned = rawValue.replace(/\D/g, '')
    if (!cleaned) {
      const next = [...otpDigits]
      next[index] = ''
      setOtpDigits(next)
      return
    }

    if (cleaned.length > 1) {
      applyPastedDigits(cleaned, index)
      return
    }

    const next = [...otpDigits]
    next[index] = cleaned
    setOtpDigits(next)
    if (index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  function applyPastedDigits(rawText, startIndex = 0) {
    const digits = rawText.replace(/\D/g, '').slice(0, OTP_LENGTH)
    if (!digits) return

    const next = [...otpDigits]
    const targetStart = digits.length === OTP_LENGTH ? 0 : startIndex
    for (let i = 0; i < digits.length && targetStart + i < OTP_LENGTH; i += 1) {
      next[targetStart + i] = digits[i]
    }
    setOtpDigits(next)

    const focusIndex = Math.min(targetStart + digits.length, OTP_LENGTH - 1)
    inputRefs.current[focusIndex]?.focus()
  }

  function handleKeyDown(index, event) {
    if (event.key === 'Backspace' && !otpDigits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    } else if (event.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus()
    } else if (event.key === 'ArrowRight' && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  return (
    <section
      className="relative flex min-h-dvh w-full flex-1 flex-col items-center justify-center bg-[#f8f8f4] bg-[radial-gradient(circle_at_12%_15%,rgba(24,170,170,0.14)_0%,transparent_55%),radial-gradient(circle_at_88%_12%,rgba(247,196,0,0.12)_0%,transparent_50%),radial-gradient(circle_at_85%_88%,rgba(139,204,85,0.12)_0%,transparent_55%)] px-4 py-8 md:bg-desktop-glow"
      aria-label="Log in"
    >
      <div className="w-full max-w-[380px] rounded-3xl border border-black/5 bg-white/90 p-6 shadow-[0_12px_32px_rgba(0,0,0,0.06)] backdrop-blur-sm sm:p-8">
        <div className="text-center">
          <p className="font-manrope text-[11px] font-bold tracking-[0.35em] text-muted uppercase">
            NoCapDeals
          </p>
          <h1 className="mt-2 font-poppins text-[28px] leading-tight font-bold text-[#1a1a1a]">
            Welcome{' '}
            <span className="bg-brand-gradient bg-clip-text text-transparent">Back</span>
          </h1>
          <p className="mt-1.5 font-manrope text-sm font-bold text-muted">
            {step === 'email'
              ? 'Sign in with a one-time email code or Google.'
              : `Enter the 6-digit code sent to ${email}`}
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 font-manrope text-xs font-bold text-red-700"
          >
            {error}
          </div>
        )}

        {step === 'email' ? (
          <form onSubmit={handleSendOtp} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="block font-manrope text-xs font-bold text-[#1a1a1a]"
              >
                Email address
              </label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 h-12 w-full rounded-xl border border-black/10 bg-white px-3.5 font-manrope text-sm font-bold text-[#1a1a1a] placeholder:font-semibold placeholder:text-black/35 focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
              />
            </div>

            <button
              type="submit"
              disabled={submitting || googleLoading}
              className="flex h-12 w-full items-center justify-center rounded-full border-[0.5px] border-white bg-linear-to-r from-[#1bcfb6] via-[#7acc62] to-[#edc408] font-poppins text-base font-bold text-white shadow-[0_4px_9.5px_rgba(0,0,0,0.18),inset_0_4px_6px_rgba(255,255,255,0.4)] transition hover:brightness-105 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? 'Sending code...' : 'Send OTP'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="mt-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              {otpDigits.map((digit, idx) => (
                <input
                  key={idx}
                  ref={(el) => {
                    inputRefs.current[idx] = el
                  }}
                  type="text"
                  inputMode="numeric"
                  autoComplete={idx === 0 ? 'one-time-code' : 'off'}
                  maxLength={OTP_LENGTH}
                  aria-label={`Digit ${idx + 1}`}
                  value={digit}
                  onChange={(e) => handleDigitChange(idx, e.target.value)}
                  onPaste={(e) => {
                    e.preventDefault()
                    applyPastedDigits(e.clipboardData.getData('text'), idx)
                  }}
                  onKeyDown={(e) => handleKeyDown(idx, e)}
                  className="h-12 w-11 rounded-xl border border-black/15 bg-white text-center font-poppins text-lg font-bold text-[#1a1a1a] focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
                />
              ))}
            </div>

            <button
              type="submit"
              disabled={submitting || googleLoading}
              className="flex h-12 w-full items-center justify-center rounded-full border-[0.5px] border-white bg-linear-to-r from-[#1bcfb6] via-[#7acc62] to-[#edc408] font-poppins text-base font-bold text-white shadow-[0_4px_9.5px_rgba(0,0,0,0.18),inset_0_4px_6px_rgba(255,255,255,0.4)] transition hover:brightness-105 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? 'Verifying...' : 'Verify & Continue'}
            </button>

            <div className="flex items-center justify-between pt-1 font-manrope text-xs font-bold">
              <button
                type="button"
                onClick={() => {
                  setStep('email')
                  setError('')
                }}
                className="text-muted underline-offset-2 hover:text-[#1a1a1a] hover:underline"
              >
                Change email
              </button>

              <button
                type="button"
                onClick={handleResend}
                disabled={cooldown > 0 || submitting}
                className="text-teal disabled:cursor-not-allowed disabled:text-muted"
              >
                {cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend code'}
              </button>
            </div>
          </form>
        )}

        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-black/10" />
          <span className="font-manrope text-xs font-bold text-muted">OR</span>
          <div className="h-px flex-1 bg-black/10" />
        </div>

        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={googleLoading || submitting}
          className="flex h-12 w-full items-center justify-center gap-2.5 rounded-full border border-black/10 bg-white font-manrope text-sm font-bold text-[#1a1a1a] shadow-xs transition hover:bg-black/2 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-8.97Z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
            />
            <path
              fill="#FBBC05"
              d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
            />
          </svg>
          <span>{googleLoading ? 'Redirecting...' : 'Continue with Google'}</span>
        </button>
      </div>
    </section>
  )
}

export default LoginScreen
