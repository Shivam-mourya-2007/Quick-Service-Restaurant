import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import bgImg from '@/assets/cards/bg.webp'
import lockSvg from '@/assets/cards/lock.svg'
import mapHeroImg from '@/assets/location/map-hero.webp'
import GradientActionButton from '@/components/ui/GradientActionButton'
import OnboardingHeader from '@/components/ui/OnboardingHeader'
import Stepper from '@/components/ui/Stepper'
import { useAuth } from '@/features/auth/AuthContext'
import { saveUserLocation, setOnboardingCompleted } from '@/lib/onboardingStorage'

const ONBOARDING_STEPS = ['1. Preferences', "2. You're all set!"]

function LocationScreen() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [requesting, setRequesting] = useState(false)
  const [fallbackMessage, setFallbackMessage] = useState('')
  const isActiveRef = useRef(true)

  useEffect(() => {
    isActiveRef.current = true
    return () => {
      isActiveRef.current = false
    }
  }, [])

  function completeAndGoHome() {
    setOnboardingCompleted(user?.id)
    navigate('/home', { replace: true })
  }

  function handleAllowLocation() {
    if (requesting) return

    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setFallbackMessage('Location is not supported on this browser.')
      return
    }

    setFallbackMessage('')
    setRequesting(true)

    navigator.geolocation.getCurrentPosition(
      (position) => {
        if (!isActiveRef.current) return
        saveUserLocation(user?.id, {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        })
        setRequesting(false)
        completeAndGoHome()
      },
      (error) => {
        if (!isActiveRef.current) return
        setRequesting(false)
        if (error.code === error.PERMISSION_DENIED) {
          setFallbackMessage('Location permission was denied. You can still continue without it.')
        } else if (error.code === error.TIMEOUT) {
          setFallbackMessage('Location request timed out. You can continue without it.')
        } else {
          setFallbackMessage('Unable to fetch your location right now. You can continue without it.')
        }
      },
      {
        timeout: 10000,
        maximumAge: 60000,
      },
    )
  }

  return (
    <section
      className="relative flex min-h-dvh w-full flex-1 flex-col items-center overflow-hidden md:bg-desktop-glow"
      aria-label="Enable location"
    >
      <img
        src={bgImg}
        alt=""
        width={941}
        height={1672}
        decoding="async"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-center md:hidden"
      />

      <div className="relative z-10 flex min-h-dvh w-full max-w-[440px] flex-1 flex-col items-center px-[26px] pt-[clamp(16px,4vh,42px)] pb-[clamp(20px,3.5vh,36px)]">
        <OnboardingHeader
          onBack={() => navigate('/onboarding/cards')}
          onSkip={completeAndGoHome}
          backLabel="Back to cards"
        />

        <div className="mt-4 w-full">
          <Stepper steps={ONBOARDING_STEPS} currentStep={2} />
        </div>

        <div className="mt-[clamp(16px,4vh,40px)] flex w-full items-center justify-center">
          <img
            src={mapHeroImg}
            alt="Map pin showing great food and better deals near you"
            width={396}
            height={238}
            className="h-auto max-h-[clamp(150px,28dvh,238px)] w-full max-w-[396px] object-contain"
          />
        </div>

        <div className="mt-[clamp(16px,3.5vh,36px)] flex flex-col items-center text-center">
          <h1 className="max-w-[302px] font-poppins text-[clamp(26px,7.2vw,30px)] leading-[35px] font-bold text-black">
            Find the best deals{' '}
            <span className="bg-linear-to-r from-[#0ecfc0] via-[#8bcc55] to-[#f7c400] bg-clip-text text-transparent">
              near you
            </span>
          </h1>
          <p className="mt-3 max-w-[291px] font-poppins text-[14px] leading-[17px] font-normal tracking-[-0.42px] text-[#6e6e6e]">
            Allow location access to show you the most relevant restaurant deals around you.
          </p>
        </div>

        <div className="mt-auto w-full pt-6">
          <GradientActionButton
            label={requesting ? 'Locating...' : 'Allow location'}
            onClick={handleAllowLocation}
            disabled={requesting}
            className="max-w-[350px]"
          />

          {fallbackMessage && (
            <div className="mx-auto mt-3 flex max-w-[350px] flex-col items-center text-center">
              <p role="status" className="font-manrope text-xs font-semibold text-[#6e6e6e]">
                {fallbackMessage}
              </p>
              <button
                type="button"
                onClick={completeAndGoHome}
                className="mt-2 font-poppins text-sm font-semibold text-teal underline underline-offset-2 transition hover:opacity-80"
              >
                Continue without location
              </button>
            </div>
          )}

          <div className="mx-auto mt-6 flex max-w-[295px] items-start gap-2.5 text-left">
            <img
              src={lockSvg}
              alt=""
              width={12}
              height={14}
              aria-hidden="true"
              className="mt-0.5 h-[14px] w-[12px] shrink-0"
            />
            <p className="font-manrope text-[10px] leading-[14px] font-semibold tracking-[-0.2px] text-[#6e6e6e]">
              We only use your location to show nearby deals. Your location is never shared with
              third parties.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default LocationScreen
