import { useNavigate } from 'react-router-dom'
import Stepper from '@/components/ui/Stepper'
import { useAuth } from '@/features/auth/AuthContext'
import { setOnboardingCompleted } from '@/lib/onboardingStorage'

const ONBOARDING_STEPS = ['1. Preferences', "2. You're all set!"]

function LocationPlaceholderScreen() {
  const navigate = useNavigate()
  const { user } = useAuth()

  function handleFinish() {
    setOnboardingCompleted(user?.id)
    navigate('/home', { replace: true })
  }

  return (
    <section
      className="flex min-h-dvh w-full flex-1 flex-col items-center justify-center bg-[#f8f8f4] px-6 text-center md:bg-desktop-glow"
      aria-label="Location setup"
    >
      <div className="w-full max-w-[400px]">
        <Stepper steps={ONBOARDING_STEPS} currentStep={2} />
        <h1 className="mt-8 font-poppins text-3xl font-semibold text-[#1a1a1a]">
          Location Setup{' '}
          <span className="bg-brand-gradient bg-clip-text text-transparent">Coming Soon</span>
        </h1>
        <p className="mt-2 font-manrope text-sm font-semibold text-muted">
          This placeholder will be replaced by the Location screen.
        </p>

        <div className="mt-8 flex flex-col gap-3">
          <button
            type="button"
            onClick={handleFinish}
            className="flex h-12 w-full items-center justify-center rounded-full bg-brand-gradient font-poppins text-base font-bold text-white shadow-sm transition hover:brightness-105"
          >
            Finish & Go to Home
          </button>
          <button
            type="button"
            onClick={() => navigate('/onboarding/cards')}
            className="flex h-11 w-full items-center justify-center rounded-full border border-black/15 bg-white font-manrope text-sm font-bold text-[#1a1a1a] transition hover:bg-black/5"
          >
            Back to Cards
          </button>
        </div>
      </div>
    </section>
  )
}

export default LocationPlaceholderScreen
