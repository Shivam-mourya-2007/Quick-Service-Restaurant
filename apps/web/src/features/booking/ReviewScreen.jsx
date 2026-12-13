import { useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import calendarSvg from '@/assets/booking/calendar.svg'
import guestsSvg from '@/assets/booking/guests.svg'
import timeSvg from '@/assets/booking/time.svg'
import starSvg from '@/assets/deals/star.svg'
import arrowRightSvg from '@/assets/home/arrow-right.svg'
import bgImg from '@/assets/home/bg.webp'
import locationPinSvg from '@/assets/home/location-pin.svg'
import backSvg from '@/assets/place/back.svg'
import { DesktopTopNav, FOCUS_RING_DARK, FOCUS_RING_LIGHT } from '@/components/layout/MainNav'
import { getBestPlatform, getRestaurantById } from '@/data/demo'
import {
  clearBookingDraft,
  getBookingDraft,
  getNextFiveDays,
  isTimeSlotPassed,
  saveConfirmedBooking,
} from '@/lib/bookingStorage'

function CheckboxRow({ id, checked, onChange, children }) {
  return (
    <label
      htmlFor={id}
      className="flex cursor-pointer items-start gap-3 rounded-2xl p-2 transition hover:bg-white/60"
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 size-5 shrink-0 cursor-pointer rounded-md border-teal text-teal accent-[#0ecfc0] focus:ring-2 focus:ring-teal/30"
      />
      <span className="min-w-0 flex-1">{children}</span>
    </label>
  )
}

function ReviewScreen() {
  const { id } = useParams()
  const navigate = useNavigate()
  const restaurant = getRestaurantById(id)
  const draft = restaurant ? getBookingDraft(restaurant.id) : null
  const days = getNextFiveDays()

  const platform = restaurant?.platforms.find((p) => p.id === draft?.platformId) || null
  const bestPlatform = restaurant ? getBestPlatform(restaurant) : null
  const selectedDay = days.find((d) => d.iso === draft?.dateIso) || null

  const [reminders, setReminders] = useState(true)
  const [redirectAck, setRedirectAck] = useState(true)
  const [termsAccepted, setTermsAccepted] = useState(false)

  if (
    !restaurant ||
    !platform ||
    !selectedDay ||
    !draft?.time ||
    !draft?.guests ||
    draft.guests < 1 ||
    draft.guests > 20
  ) {
    return <Navigate to="/deals" replace />
  }

  if (isTimeSlotPassed(selectedDay.iso, draft.time)) {
    return <Navigate to={`/place/${restaurant.id}/book`} replace />
  }

  const isBestDeal = bestPlatform?.id === platform.id

  function handleProceedToPayment() {
    if (!termsAccepted) return

    if (isTimeSlotPassed(selectedDay.iso, draft.time)) {
      navigate(`/place/${restaurant.id}/book`, { replace: true })
      return
    }

    saveConfirmedBooking({
      id: `bk-${Date.now()}`,
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
      image: restaurant.heroImage,
      dateLabel: selectedDay.fullLabel,
      shortDate: selectedDay.shortLabel,
      weekdayLabel: selectedDay.weekday,
      time: draft.time,
      guests: draft.guests,
      platformName: platform.name,
      dealPrice: platform.dealPrice,
      originalPrice: platform.originalPrice,
      saving: platform.saving,
      status: 'Confirmed',
    })
    clearBookingDraft()

    navigate('/booking/confirmed', { replace: true })
  }

  const bookingSummary = (
    <div className="space-y-4">
      {/* Restaurant Banner Card */}
      <div className="overflow-hidden rounded-[22px] border border-black/6 bg-white p-2.5 shadow-[0_6px_20px_rgba(0,0,0,0.06)]">
        <img
          src={restaurant.heroImage}
          alt={restaurant.name}
          className="h-36 w-full rounded-2xl object-cover sm:h-44"
        />
        <div className="flex items-start justify-between gap-3 px-2 pt-3 pb-1">
          <div className="min-w-0">
            <h2 className="truncate font-poppins text-2xl font-bold text-black">
              {restaurant.name}
            </h2>
            <p className="font-poppins text-xs font-medium text-[#586c80]">
              {restaurant.cuisineSubtitle}
            </p>
            <p className="mt-1 flex items-center gap-1 font-poppins text-xs font-semibold text-black">
              <img
                src={locationPinSvg}
                alt=""
                width={12}
                height={12}
                aria-hidden="true"
                className="size-3.5 shrink-0"
              />
              <span>{restaurant.shortLocation}</span>
            </p>
          </div>

          <div className="shrink-0 rounded-2xl border border-black/8 bg-[#fafafa] px-3 py-1.5 text-center">
            <div className="inline-flex items-center gap-1 font-poppins text-sm font-bold text-black">
              <img
                src={starSvg}
                alt=""
                width={14}
                height={14}
                aria-hidden="true"
                className="size-3.5"
              />
              <span>{restaurant.rating}</span>
            </div>
            <p className="font-manrope text-[10px] font-semibold text-teal">
              {restaurant.reviewsLabel}
            </p>
          </div>
        </div>
      </div>

      {/* Selected Platform Deal */}
      <div className="relative flex items-center justify-between gap-3 rounded-[20px] border border-teal bg-white p-3.5 shadow-[0_6px_20px_rgba(24,170,170,0.1)]">
        {isBestDeal && (
          <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#099e86] px-3 py-0.5 font-poppins text-[10px] font-semibold whitespace-nowrap text-white shadow-xs">
            Best Deal Found
          </span>
        )}
        <div className="flex min-w-0 items-center gap-3">
          <img
            src={platform.logo}
            alt={platform.name}
            width={56}
            height={56}
            className="size-14 shrink-0 rounded-2xl object-cover"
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

        <div className="shrink-0 text-right">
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
      </div>

      {/* Date, Time, Guests Summary */}
      <div className="grid grid-cols-3 divide-x divide-teal/25 rounded-2xl border border-black/8 bg-white px-2 py-3 shadow-xs">
        <div className="flex items-center justify-center gap-2 px-2">
          <img
            src={calendarSvg}
            alt=""
            width={20}
            height={20}
            aria-hidden="true"
            className="size-5 shrink-0"
          />
          <div className="min-w-0 leading-tight">
            <p className="font-manrope text-[10px] font-medium text-[#586c80]">Date</p>
            <p className="truncate font-poppins text-xs font-bold text-black">
              {selectedDay.shortLabel}
            </p>
            <p className="font-poppins text-[10px] font-semibold text-teal">
              {selectedDay.weekday}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 px-2">
          <img
            src={timeSvg}
            alt=""
            width={20}
            height={20}
            aria-hidden="true"
            className="size-5 shrink-0"
          />
          <div className="min-w-0 leading-tight">
            <p className="font-manrope text-[10px] font-medium text-[#586c80]">Time</p>
            <p className="truncate font-poppins text-xs font-bold text-black">{draft.time}</p>
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 px-2">
          <img
            src={guestsSvg}
            alt=""
            width={20}
            height={20}
            aria-hidden="true"
            className="size-5 shrink-0"
          />
          <div className="min-w-0 leading-tight">
            <p className="font-manrope text-[10px] font-medium text-[#586c80]">Guests</p>
            <p className="truncate font-poppins text-xs font-bold text-black">
              {draft.guests} {draft.guests === 1 ? 'Person' : 'People'}
            </p>
          </div>
        </div>
      </div>
    </div>
  )

  const paymentButton = (
    <button
      type="button"
      disabled={!termsAccepted}
      onClick={handleProceedToPayment}
      className={`flex h-13 w-full items-center justify-center gap-2 rounded-full bg-brand-gradient px-6 font-poppins text-base font-bold text-white shadow-[0_8px_20px_rgba(24,170,170,0.3)] transition hover:brightness-105 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-45 ${FOCUS_RING_DARK}`}
    >
      <span>Proceed to Payment</span>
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

        <header className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Back to book a table"
            onClick={() => navigate(`/place/${restaurant.id}/book`)}
            className={`flex size-10 shrink-0 items-center justify-center rounded-full bg-white/80 text-black shadow-xs transition hover:bg-white ${FOCUS_RING_LIGHT}`}
          >
            <img src={backSvg} alt="" width={18} height={18} aria-hidden="true" className="size-[18px]" />
          </button>
          <h1 className="font-poppins text-xl font-bold text-black lg:text-2xl">Final View</h1>
        </header>

        <div className="mt-5 lg:mt-8 lg:grid lg:grid-cols-12 lg:items-start lg:gap-8">
          <div className="lg:col-span-6">{bookingSummary}</div>

          <div className="mt-6 space-y-3 rounded-[22px] border border-black/6 bg-white/85 p-4 shadow-xs lg:col-span-6 lg:mt-0 lg:p-6">
            <CheckboxRow id="chk-reminders" checked={reminders} onChange={setReminders}>
              <span className="block font-poppins text-sm font-semibold text-black">
                Keep me reminders
              </span>
              <span className="block font-manrope text-xs font-medium text-[#586c80]">
                Get booking details and updates.
              </span>
            </CheckboxRow>

            <CheckboxRow id="chk-redirect" checked={redirectAck} onChange={setRedirectAck}>
              <span className="block font-poppins text-sm font-semibold text-black">
                For payment you will get redirected to original app
              </span>
              <span className="block font-manrope text-xs font-medium text-[#586c80]">
                You&apos;ll complete the payment on {platform.name}.
              </span>
            </CheckboxRow>

            <CheckboxRow id="chk-terms" checked={termsAccepted} onChange={setTermsAccepted}>
              <span className="block font-poppins text-sm font-semibold text-black">
                Agree to NoCapDeals{' '}
                <span className="text-teal underline underline-offset-2">Terms &amp; Conditions</span>{' '}
                and <span className="text-teal underline underline-offset-2">Privacy Policy</span>
              </span>
            </CheckboxRow>

            <div className="hidden pt-3 lg:block">{paymentButton}</div>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Payment CTA */}
      <div className="fixed right-4 bottom-4 left-4 z-30 lg:hidden">{paymentButton}</div>
    </div>
  )
}

export default ReviewScreen
