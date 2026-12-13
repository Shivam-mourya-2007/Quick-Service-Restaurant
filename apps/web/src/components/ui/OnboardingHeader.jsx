import backArrowSvg from '@/assets/cards/back-arrow.svg'
import skipArrowSvg from '@/assets/cards/skip-arrow.svg'

function OnboardingHeader({ onBack, onSkip, backLabel = 'Back' }) {
  return (
    <header className="flex w-full items-center justify-between">
      <button
        type="button"
        onClick={onBack}
        aria-label={backLabel}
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
        onClick={onSkip}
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
  )
}

export default OnboardingHeader
