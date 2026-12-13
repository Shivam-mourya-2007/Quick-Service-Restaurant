import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import backgroundImg from '@/assets/splash/background.webp'
import logoShadowSvg from '@/assets/splash/logo-shadow.svg'
import logoImg from '@/assets/splash/logo.webp'
import { useAuth } from '@/features/auth/AuthContext'
import { useSplashReady } from '@/hooks/useSplashReady'
import { hasCompletedOnboarding } from '@/lib/onboardingStorage'

const SPLASH_IMAGES = [backgroundImg, logoImg, logoShadowSvg]

function SplashScreen() {
  const navigate = useNavigate()
  const { session, loading } = useAuth()

  const handleComplete = useCallback(() => {
    if (session?.user?.id) {
      const target = hasCompletedOnboarding(session.user.id) ? '/home' : '/onboarding/cards'
      navigate(target, { replace: true })
      return
    }
    navigate('/onboarding', { replace: true })
  }, [navigate, session])

  const { handleAnimationEnd } = useSplashReady(SPLASH_IMAGES, handleComplete, !loading)

  return (
    <section
      className="relative flex min-h-dvh w-full flex-1 flex-col items-center justify-center overflow-hidden px-[clamp(16px,4vw,32px)] py-[clamp(12px,3vh,32px)] md:bg-desktop-glow"
      aria-label="NoCapDeals splash screen"
    >
      <img
        src={backgroundImg}
        alt=""
        width={851}
        height={1849}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-center md:hidden"
      />

      <div
        onAnimationEnd={handleAnimationEnd}
        className="relative z-1 flex w-full animate-splash-fade-in flex-col items-center text-center motion-reduce:animate-none"
      >
        <div className="flex w-[clamp(200px,min(60vw,42vh),420px)] flex-col items-center">
          <img
            src={logoImg}
            alt="NoCapDeals logo"
            width={1024}
            height={906}
            fetchPriority="high"
            className="block h-auto w-full"
          />
          <img
            src={logoShadowSvg}
            alt=""
            width={156}
            height={32}
            aria-hidden="true"
            className="mt-[clamp(2px,0.6vh,6px)] block h-auto w-[38%]"
          />
        </div>
        <h1 className="mt-[clamp(8px,2.5vh,24px)] bg-brand-gradient bg-clip-text font-poppins text-[clamp(2.25rem,1.5rem+3vw,4rem)] leading-[1.1] font-bold text-transparent">
          NoCapDeals
        </h1>
        <p className="mt-[6px] font-manrope text-[clamp(0.625rem,0.55rem+0.3vw,0.875rem)] font-bold tracking-[0.45em] text-muted">
          DINE MORE. PAY LESS
        </p>
      </div>
    </section>
  )
}

export default SplashScreen
