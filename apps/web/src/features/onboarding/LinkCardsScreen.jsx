import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import bgImg from '@/assets/cards/bg.webp'
import lockSvg from '@/assets/cards/lock.svg'
import titleSparklesSvg from '@/assets/cards/title-sparkles.svg'
import BankCardRow from '@/components/ui/BankCardRow'
import GradientActionButton from '@/components/ui/GradientActionButton'
import OnboardingHeader from '@/components/ui/OnboardingHeader'
import Stepper from '@/components/ui/Stepper'
import { useAuth } from '@/features/auth/AuthContext'
import { getSelectedBanks, saveSelectedBanks } from '@/lib/onboardingStorage'
import { BANKS } from './banks'

const ONBOARDING_STEPS = ['1. Preferences', "2. You're all set!"]

function LinkCardsScreen() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [selectedIds, setSelectedIds] = useState(() => new Set(getSelectedBanks(user?.id)))

  function toggleBank(bankId) {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (next.has(bankId)) {
        next.delete(bankId)
      } else {
        next.add(bankId)
      }
      return next
    })
  }

  function handleNext() {
    saveSelectedBanks(user?.id, Array.from(selectedIds))
    navigate('/onboarding/location')
  }

  return (
    <section
      className="relative flex min-h-dvh w-full flex-1 flex-col items-center overflow-hidden md:bg-desktop-glow"
      aria-label="Link your cards"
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

      <div className="relative z-10 flex min-h-dvh w-full max-w-[440px] flex-1 flex-col items-center px-[26px] pt-[clamp(20px,4.5vh,42px)] pb-[clamp(20px,3.5vh,36px)]">
        <OnboardingHeader
          onBack={() => navigate('/home')}
          onSkip={() => navigate('/onboarding/location')}
          backLabel="Back to home"
        />

        <div className="mt-5 w-full">
          <Stepper steps={ONBOARDING_STEPS} currentStep={1} />
        </div>

        <div className="mt-6 flex flex-col items-center text-center">
          <div className="relative inline-flex items-center justify-center">
            <h1 className="font-poppins text-[30px] leading-tight font-semibold tracking-[-0.9px] text-black">
              Link Your Cards
            </h1>
            <img
              src={titleSparklesSvg}
              alt=""
              width={18}
              height={18}
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 -right-5 size-[18px] rotate-15"
            />
          </div>
          <p className="mt-1.5 max-w-[274px] font-manrope text-[14px] leading-[17px] font-semibold tracking-[-0.42px] text-[#6e6e6e]/90">
            Select the cards you use, so we can show you the best deals and offers.
          </p>
        </div>

        <div className="mt-6 flex w-full flex-col gap-[14px]" role="group" aria-label="Banks">
          {BANKS.map((bank) => (
            <BankCardRow
              key={bank.id}
              name={bank.name}
              subtitle={bank.subtitle}
              logo={bank.logo}
              logoClassName={bank.logoClassName}
              selected={selectedIds.has(bank.id)}
              onToggle={() => toggleBank(bank.id)}
            />
          ))}
        </div>

        <div className="mt-6 flex max-w-[295px] items-start gap-2.5 text-left">
          <img
            src={lockSvg}
            alt=""
            width={12}
            height={14}
            aria-hidden="true"
            className="mt-0.5 h-[14px] w-[12px] shrink-0"
          />
          <p className="font-manrope text-[10px] leading-[14px] font-semibold tracking-[-0.2px] text-[#6e6e6e]">
            Your card details are never stored. We only use this to find the best offers for you.
          </p>
        </div>

        <div className="mt-auto w-full pt-5">
          <GradientActionButton label="Next" onClick={handleNext} className="max-w-[365px]" />
        </div>
      </div>
    </section>
  )
}

export default LinkCardsScreen
