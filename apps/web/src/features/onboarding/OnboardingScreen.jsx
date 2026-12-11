import { useNavigate } from 'react-router-dom'
import arrowSvg from '@/assets/onboarding/arrow.svg'
import bgImg from '@/assets/onboarding/bg.webp'
import bowlShadowSvg from '@/assets/onboarding/bowl-shadow.svg'
import heroImg from '@/assets/onboarding/hero.webp'

function OnboardingScreen() {
  const navigate = useNavigate()

  return (
    <section
      style={{ '--onboarding-chrome': 'clamp(295px, calc(100dvh - 445px), 405px)' }}
      className="relative flex min-h-dvh w-full flex-1 flex-col items-center overflow-hidden md:bg-desktop-glow"
      aria-label="Onboarding"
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

      <div className="relative z-10 flex min-h-dvh w-full flex-1 flex-col items-center pt-[clamp(16px,calc(100dvh-730px),113px)]">
        <div className="flex flex-col items-center px-4 text-center">
          <h1 className="font-poppins text-[clamp(28px,8.5vw,35px)] leading-[1.15] font-semibold text-black">
            <span className="block whitespace-nowrap">One Search.</span>
            <span className="block whitespace-nowrap bg-linear-to-r from-[#18aaaa] via-[#75c665] to-[#f7c400] bg-clip-text text-transparent">
              Best Food Deals.
            </span>
          </h1>
          <p className="mt-2 max-w-[233px] font-manrope text-[15px] leading-[18px] font-bold tracking-[-0.3px] text-[#6e6e6e]">
            Compare food app prices to find the lowest deal in one place.
          </p>
        </div>

        <div className="relative mt-[clamp(10px,2.2dvh,20px)] mb-[clamp(10px,1.8dvh,16px)] flex w-[min(100%,412px,calc((max(100dvh,560px)-var(--onboarding-chrome))*0.8616))] justify-center">
          <img
            src={bowlShadowSvg}
            alt=""
            width={267}
            height={100}
            decoding="async"
            aria-hidden="true"
            className="pointer-events-none absolute top-[86.5%] left-1/2 z-0 h-auto w-[64.8%] -translate-x-1/2"
          />
          <img
            src={heroImg}
            alt=""
            width={1164}
            height={1351}
            decoding="async"
            aria-hidden="true"
            className="relative z-10 block h-auto w-full"
          />
        </div>

        <div className="mt-auto w-full px-4 pb-[clamp(20px,calc(100dvh-692px),48px)]">
          <button
            type="button"
            onClick={() => navigate('/login')}
            className="mx-auto flex h-[55px] w-full max-w-[353px] items-center justify-center gap-5 rounded-full border-[0.5px] border-white bg-linear-to-r from-[#1bcfb6] via-[#7acc62] to-[#edc408] shadow-[0_4px_9.5px_rgba(0,0,0,0.22),inset_0_6px_9px_rgba(255,255,255,0.43)] transition duration-150 hover:brightness-105 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18aaaa] focus-visible:ring-offset-2"
          >
            <span className="font-poppins text-[24px] leading-none font-bold tracking-[-0.48px] text-white">
              Get started
            </span>
            <img
              src={arrowSvg}
              alt=""
              width={23}
              height={18}
              decoding="async"
              aria-hidden="true"
              className="h-[18px] w-[23px] shrink-0"
            />
          </button>
        </div>
      </div>
    </section>
  )
}

export default OnboardingScreen
