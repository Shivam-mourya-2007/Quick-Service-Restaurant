import checkboxCheckedSvg from '@/assets/cards/checkbox-checked.svg'
import checkboxUncheckedSvg from '@/assets/cards/checkbox-unchecked.svg'

function BankCardRow({ name, subtitle, logo, logoClassName = 'size-full object-cover', selected, onToggle }) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={selected}
      onClick={onToggle}
      className={`flex h-[62px] w-full items-center justify-between rounded-[10px] border bg-white p-[10px] text-left shadow-[0_2px_2.5px_rgba(0,0,0,0.17),inset_0_0_4px_rgba(104,246,232,0.23)] transition duration-150 hover:border-[#69dac2]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18aaaa] focus-visible:ring-offset-1 ${
        selected ? 'border-[#69dac2]' : 'border-white'
      }`}
    >
      <div className="flex min-w-0 items-center gap-4">
        <div className="size-[43px] shrink-0 overflow-hidden rounded-[6px] bg-white shadow-[0_0_4px_rgba(0,0,0,0.12)]">
          <img src={logo} alt="" width={43} height={43} decoding="async" className={logoClassName} />
        </div>
        <div className="flex min-w-0 flex-col gap-[3px] font-manrope font-semibold">
          <span className="truncate text-[14px] leading-[17px] text-black">{name}</span>
          <span className="truncate text-[12px] leading-[17px] tracking-[-0.36px] text-[#6e6e6e]">
            {subtitle}
          </span>
        </div>
      </div>

      <img
        src={selected ? checkboxCheckedSvg : checkboxUncheckedSvg}
        alt=""
        width={24}
        height={24}
        aria-hidden="true"
        className="ml-3 size-6 shrink-0"
      />
    </button>
  )
}

export default BankCardRow
