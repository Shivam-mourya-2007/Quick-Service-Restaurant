import { useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import savingsChartSvg from '@/assets/booking/savings-chart.svg'
import tagSvg from '@/assets/booking/tag.svg'
import starSvg from '@/assets/deals/star.svg'
import arrowRightSvg from '@/assets/home/arrow-right.svg'
import bgImg from '@/assets/home/bg.webp'
import locationPinSvg from '@/assets/home/location-pin.svg'
import backSvg from '@/assets/place/back.svg'
import { DesktopTopNav, FOCUS_RING_DARK, FOCUS_RING_LIGHT } from '@/components/layout/MainNav'
import { getBestPlatform, getRestaurantById } from '@/data/demo'
import { getBookingDraft, saveBookingDraft } from '@/lib/bookingStorage'

function CompareScreen() {
  const { id } = useParams()
  const navigate = useNavigate()
  const restaurant = getRestaurantById(id)

  const bestPlatform = restaurant ? getBestPlatform(restaurant) : null
  const existingDraft = restaurant ? getBookingDraft(restaurant.id) : null

  const [selectedPlatformId, setSelectedPlatformId] = useState(
    () => existingDraft?.platformId || bestPlatform?.id || '',
  )

  if (!restaurant || !bestPlatform) {
    return <Navigate to="/deals" replace />
  }

  const maxSaving = bestPlatform.saving

  function handleContinue() {
    saveBookingDraft({
      ...existingDraft,
      restaurantId: restaurant.id,
      platformId: selectedPlatformId || bestPlatform.id,
    })
    navigate(`/place/${restaurant.id}/book`)
  }

  const restaurantCard = (
    <div className="flex items-stretch gap-3.5 rounded-[20px] border border-black/6 bg-white p-2.5 shadow-[0_6px_20px_rgba(0,0,0,0.06)]">
      <img
        src={restaurant.heroImage}
        alt={restaurant.name}
        className="h-24 w-32 shrink-0 rounded-2xl object-cover sm:w-36"
      />
      <div className="flex min-w-0 flex-1 flex-col justify-center">
        <h2 className="truncate font-poppins text-xl font-bold text-black">{restaurant.name}</h2>
        <p className="truncate font-poppins text-xs font-medium text-[#586c80]">
          {restaurant.cuisineSubtitle}
        </p>
        <p className="mt-1.5 flex items-center gap-1 font-poppins text-xs font-semibold text-black">
          <img
            src={locationPinSvg}
            alt=""
            width={12}
            height={12}
            aria-hidden="true"
            className="size-3.5 shrink-0"
          />
          <span className="truncate">{restaurant.shortLocation}</span>
        </p>
        <p className="mt-1 flex items-center gap-1 font-poppins text-xs font-bold text-black">
          <img src={starSvg} alt="" width={12} height={12} aria-hidden="true" className="size-3" />
          <span>{restaurant.rating}</span>
          <span className="font-medium text-[#586c80]">{restaurant.reviewsCountLabel}</span>
        </p>
      </div>
    </div>
  )

  const savingsBanner = (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#c6f3e4] bg-white/90 p-3 shadow-xs">
      <div className="flex min-w-0 items-center gap-2.5">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#dffaf0]">
          <img
            src={savingsChartSvg}
            alt=""
            width={22}
            height={22}
            aria-hidden="true"
            className="size-5"
          />
        </div>
        <div className="min-w-0">
          <p className="font-poppins text-xs font-bold text-black sm:text-sm">
            You save up to <span className="text-teal">₹{maxSaving}</span>
          </p>
          <p className="font-manrope text-[11px] leading-tight font-medium text-[#586c80]">
            We compare prices across top platforms so you don&apos;t have to.
          </p>
        </div>
      </div>

      <div className="hidden shrink-0 rounded-xl bg-[#ebfbf4] px-2.5 py-2 text-center sm:block">
        <img
          src={tagSvg}
          alt=""
          width={14}
          height={14}
          aria-hidden="true"
          className="mx-auto size-3.5"
        />
        <p className="mt-0.5 font-poppins text-[9px] leading-tight font-semibold text-[#1a1a1a]">
          Same restaurant
          <br />
          Different savings
        </p>
      </div>
    </div>
  )

  const continueButton = (
    <button
      type="button"
      onClick={handleContinue}
      className={`flex h-13 w-full items-center justify-center gap-2 rounded-full bg-brand-gradient px-6 font-poppins text-base font-bold text-white shadow-[0_8px_20px_rgba(24,170,170,0.3)] transition hover:brightness-105 active:scale-[0.99] ${FOCUS_RING_DARK}`}
    >
      <span>Continue</span>
      <img
        src={arrowRightSvg}
        alt=""
        width={16}
        height={16}
        aria-hidden="true"
        className="size-4 rotate-180 brightness-0 invert"
      />
    </button>
  )

  return (
    <div className="relative min-h-dvh w-full overflow-x-hidden bg-[#f4fbf8] lg:bg-[linear-gradient(125deg,#e5faf3_0%,#ffffff_50%,#fdfae2_100%)]">
      <img
        src={bgImg}
        alt=""
        width={412}
        height={1003}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-top lg:hidden"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-4 pt-5 pb-28 sm:px-6 lg:px-8 lg:pt-7 lg:pb-14">
        <div className="mb-6 hidden lg:block">
          <DesktopTopNav activeTab="deals" />
        </div>

        {/* Page Header */}
        <header className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Back to restaurant details"
            onClick={() => navigate(`/place/${restaurant.id}`)}
            className={`flex size-10 shrink-0 items-center justify-center rounded-full bg-white/80 text-black shadow-xs transition hover:bg-white ${FOCUS_RING_LIGHT}`}
          >
            <img src={backSvg} alt="" width={18} height={18} aria-hidden="true" className="size-[18px]" />
          </button>
          <h1 className="font-poppins text-xl font-bold text-black lg:text-2xl">Compare Deals</h1>
        </header>

        {/* Responsive 2-column Desktop / Stacked Mobile */}
        <div className="mt-5 lg:mt-8 lg:grid lg:grid-cols-12 lg:items-start lg:gap-8">
          <div className="space-y-4 lg:col-span-5">
            {restaurantCard}
            {savingsBanner}
          </div>

          <div className="mt-6 lg:col-span-7 lg:mt-0">
            <h2 className="font-poppins text-lg font-bold text-black">Available on</h2>

            <div role="radiogroup" aria-label="Choose a booking platform" className="mt-4 space-y-3.5">
              {restaurant.platforms.map((platform) => {
                const isSelected = selectedPlatformId === platform.id
                const isBest = platform.id === bestPlatform.id

                return (
                  <button
                    key={platform.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setSelectedPlatformId(platform.id)}
                    className={`relative flex w-full items-center justify-between gap-3 rounded-[20px] border bg-white p-3 text-left transition ${
                      isSelected
                        ? 'border-teal ring-2 ring-teal/20 shadow-[0_6px_20px_rgba(24,170,170,0.12)]'
                        : 'border-black/8 shadow-[0_3px_12px_rgba(0,0,0,0.04)] hover:border-black/20'
                    } ${FOCUS_RING_LIGHT}`}
                  >
                    {isBest && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#099e86] px-3 py-0.5 font-poppins text-[10px] font-semibold whitespace-nowrap text-white shadow-xs">
                        Best Deal Found
                      </span>
                    )}

                    <div className="flex min-w-0 items-center gap-3">
                      <img
                        src={platform.logo}
                        alt={platform.name}
                        width={60}
                        height={60}
                        className="size-14 shrink-0 rounded-2xl object-cover sm:size-16"
                      />
                      <div className="min-w-0">
                        <p className="font-poppins text-lg font-bold text-black">{platform.name}</p>
                        <div className="mt-1 inline-flex items-center gap-1.5 rounded-lg border border-black/8 bg-[#fafafa] px-2 py-1">
                          <img
                            src={platform.cardLogo}
                            alt=""
                            width={14}
                            height={14}
                            aria-hidden="true"
                            className="size-3.5 shrink-0 object-contain"
                          />
                          <div className="leading-tight">
                            <p className="font-poppins text-[10px] font-semibold text-black">
                              {platform.cardName}
                            </p>
                            <p className="font-manrope text-[9px] font-medium text-[#586c80]">
                              {platform.cardExtra}
                            </p>
                          </div>
                          <span
                            aria-hidden="true"
                            className="ml-1 flex size-4 items-center justify-center rounded-full bg-[#10b981] text-[10px] font-bold text-white"
                          >
                            ✓
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-start gap-2.5">
                      <div className="text-right">
                        <p className="font-poppins text-xs text-[#7c8a98] line-through">
                          ₹{platform.originalPrice.toLocaleString('en-IN')}
                        </p>
                        <p className="font-poppins text-xl leading-tight font-bold text-[#0b947f]">
                          ₹{platform.dealPrice.toLocaleString('en-IN')}
                        </p>
                        <span className="mt-1 inline-block rounded-full bg-[#fef3c7] px-2 py-0.5 font-poppins text-[10px] font-semibold text-[#5c4200]">
                          saved ₹{platform.saving} ({platform.discountPercent}%)
                        </span>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`mt-1 flex size-5 shrink-0 items-center justify-center rounded-full border-2 ${
                          isSelected ? 'border-teal' : 'border-black/20'
                        }`}
                      >
                        {isSelected && <span className="size-2.5 rounded-full bg-teal" />}
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>

            <div className="mt-6 hidden lg:block">{continueButton}</div>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Continue */}
      <div className="fixed right-4 bottom-4 left-4 z-30 lg:hidden">{continueButton}</div>
    </div>
  )
}

export default CompareScreen
