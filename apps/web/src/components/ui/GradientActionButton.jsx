import nextArrowSvg from '@/assets/cards/next-arrow.svg'

function GradientActionButton({ label, onClick, disabled = false, className = '' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`mx-auto flex h-[55px] w-full items-center justify-center gap-3 rounded-full border-[0.5px] border-white bg-linear-to-r from-[#0ecfc0] via-[#8bcc55] to-[#f7c400] shadow-[0_4px_19px_rgba(0,0,0,0.22),inset_0_6px_9px_rgba(255,255,255,0.43)] transition duration-150 hover:brightness-105 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18aaaa] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-65 ${className}`}
    >
      <span className="font-poppins text-[24px] leading-none font-bold tracking-[-0.48px] text-white">
        {label}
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
  )
}

export default GradientActionButton
