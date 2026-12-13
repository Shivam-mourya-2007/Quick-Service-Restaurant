import clockSvg from '@/assets/deals/clock.svg'
import peopleSvg from '@/assets/deals/people.svg'
import starSvg from '@/assets/deals/star.svg'
import arrowRightSvg from '@/assets/home/arrow-right.svg'
import { FOCUS_RING_LIGHT } from '@/components/layout/MainNav'
import { calculateSaving } from '@/data/demo'

function RestaurantDealCard({ restaurant, onSelect }) {
  const { discountPercent } = calculateSaving(restaurant.originalPrice, restaurant.dealPrice)
  const isMint = restaurant.badgeTone !== 'amber'

  return (
    <article
      className="group relative flex items-stretch gap-3 rounded-[20px] border border-black/6 bg-white p-2.5 shadow-[0_4px_16px_rgba(0,0,0,0.06)] transition hover:shadow-[0_8px_24px_rgba(0,0,0,0.09)]"
    >
      {/* Left Thumbnail */}
      <div className="relative h-[126px] w-[118px] shrink-0 overflow-hidden rounded-[14px] sm:w-[132px]">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
        <span
          className={`absolute top-2 left-2 rounded-full px-2 py-0.5 font-poppins text-[10px] font-bold ${
            isMint ? 'bg-[#d8fbef] text-[#055744]' : 'bg-[#fef2c7] text-[#7c5300]'
          }`}
        >
          {discountPercent}% OFF
        </span>
        <div className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full bg-black/65 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-xs">
          <img src={starSvg} alt="" width={10} height={10} aria-hidden="true" className="size-2.5" />
          <span>{restaurant.rating}</span>
          <span className="text-white/80">{restaurant.reviewsShort}</span>
        </div>
      </div>

      {/* Right Details */}
      <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <span className="font-poppins text-[10px] font-semibold tracking-wider text-[#586c80] uppercase">
              {restaurant.cuisine}
            </span>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-poppins text-[9px] font-semibold sm:text-[10px] ${
                isMint ? 'bg-[#e7faf3] text-[#0b7e65]' : 'bg-[#fff5de] text-[#b46d04]'
              }`}
            >
              <img src={clockSvg} alt="" width={10} height={10} aria-hidden="true" className="size-2.5" />
              <span>{restaurant.validTill}</span>
            </span>
          </div>

          <h3 className="mt-0.5 truncate font-poppins text-[17px] leading-snug font-bold text-black">
            {restaurant.name}
          </h3>
          <p className="line-clamp-2 font-manrope text-[11px] leading-[14px] font-medium text-[#586c80]">
            {restaurant.tagline}
          </p>
        </div>

        <div className="mt-2 flex items-end justify-between gap-2">
          <div className="min-w-0 space-y-1">
            <div className="inline-flex items-center gap-1.5 rounded-lg border border-black/8 bg-[#fafafa] px-2 py-1">
              <span className="font-poppins text-[14px] leading-none font-bold text-black">
                ₹{restaurant.dealPrice}
              </span>
              <span className="font-poppins text-[10px] leading-none text-[#7c8a98] line-through">
                ₹{restaurant.originalPrice}
              </span>
              <span className="inline-flex items-center gap-0.5 font-poppins text-[10px] font-semibold text-[#1a1a1a]">
                <img
                  src={peopleSvg}
                  alt=""
                  width={10}
                  height={10}
                  aria-hidden="true"
                  className="size-2.5"
                />
                {restaurant.partySize}
              </span>
            </div>

            <div className="flex items-center gap-1.5 rounded-full bg-[#e9fbf3] px-2 py-0.5">
              <img
                src={restaurant.cardOffer.logo}
                alt=""
                width={12}
                height={12}
                aria-hidden="true"
                className="size-3 shrink-0 rounded-xs object-contain"
              />
              <span className="truncate font-poppins text-[10px] font-semibold text-[#1a1a1a]">
                {restaurant.cardOffer.text}
              </span>
            </div>
          </div>

          <button
            type="button"
            aria-label={`View deal for ${restaurant.name}`}
            onClick={() => onSelect(restaurant.id)}
            className={`flex size-9 shrink-0 items-center justify-center rounded-full bg-[#dffaf0] text-black transition hover:bg-[#c5f4e2] active:scale-95 ${FOCUS_RING_LIGHT}`}
          >
            <img
              src={arrowRightSvg}
              alt=""
              width={14}
              height={14}
              aria-hidden="true"
              className="size-3.5 rotate-180"
            />
          </button>
        </div>
      </div>
    </article>
  )
}

export default RestaurantDealCard
