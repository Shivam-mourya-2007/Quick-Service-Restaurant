import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import backArrowSvg from '@/assets/cards/back-arrow.svg'
import bgImg from '@/assets/cards/bg.webp'
import lockSvg from '@/assets/cards/lock.svg'
import nextArrowSvg from '@/assets/cards/next-arrow.svg'
import skipArrowSvg from '@/assets/cards/skip-arrow.svg'
import titleSparklesSvg from '@/assets/cards/title-sparkles.svg'
import BankCardRow from '@/components/ui/BankCardRow'
import Stepper from '@/components/ui/Stepper'
import { useAuth } from '@/features/auth/AuthContext'
import { saveSelectedBanks } from '@/lib/onboardingStorage'
import { BANKS } from './banks'

const ONBOARDING_STEPS = ['1. Preferences', "2. You're all set!"]

function LinkCardsScreen() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [selectedIds, setSelectedIds] = useState(() => new Set())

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
        <header className="flex w-full items-center justify-between">
          <button
            type="button"
            onClick={() => navigate('/home')}
            aria-label="Back to home"
            className="flex size-[50px] items-center justify-center rounded-full transition hover:brightness-95 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18aaaa]"
          >
            <img
              src={backArrowSvg}
              alt=""
              width={50}
              height={50}
              aria-hidden="true"
              className="size-[50px] -scale-y-100 rotate-180"
            />
          </button>

          <button
            type="button"
            onClick={() => navigate('/onboarding/location')}
            className="flex items-center gap-[4px] py-2 pl-2 font-poppins text-[16px] font-medium text-black transition hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18aaaa]"
          >
            <span>Skip</span>
            <img
              src={skipArrowSvg}
              alt=""
              width={9}
              height={9}
              aria-hidden="true"
              className="size-[9px]"
            />
          </button>
        </header>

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
          <button
            type="button"
            onClick={handleNext}
            className="mx-auto flex h-[55px] w-full max-w-[365px] items-center justify-center gap-3 rounded-full border-[0.5px] border-white bg-linear-to-r from-[#0ecfc0] via-[#8bcc55] to-[#f7c400] shadow-[0_4px_19px_rgba(0,0,0,0.22),inset_0_6px_9px_rgba(255,255,255,0.43)] transition duration-150 hover:brightness-105 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18aaaa] focus-visible:ring-offset-2"
          >
            <span className="font-poppins text-[24px] leading-none font-bold tracking-[-0.48px] text-white">
              Next
            </span>
            <img
              src={nextArrowSvg}
              alt=""
              width={18}
              height={14}
              aria-hidden="true"
              className="h-[14px] w-[18px] shrink-0"
            />
          </button>
        </div>
      </div>
    </section>
  )
}

export default LinkCardsScreen
