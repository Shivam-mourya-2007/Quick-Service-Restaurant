import { useEffect, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import calendarSvg from '@/assets/booking/calendar.svg'
import dineCheersImg from '@/assets/booking/dine-cheers.webp'
import guestsSvg from '@/assets/booking/guests.svg'
import timeSvg from '@/assets/booking/time.svg'
import starSvg from '@/assets/deals/star.svg'
import arrowRightSvg from '@/assets/home/arrow-right.svg'
import bgImg from '@/assets/home/bg.webp'
import locationPinSvg from '@/assets/home/location-pin.svg'
import backSvg from '@/assets/place/back.svg'
import { DesktopTopNav, FOCUS_RING_DARK, FOCUS_RING_LIGHT } from '@/components/layout/MainNav'
import { getRestaurantById, TIME_SLOTS } from '@/data/demo'
import {
  getAvailableTimeSlots,
  getBookingDraft,
  getNextFiveDays,
  isDateAvailable,
  isTimeSlotPassed,
  saveBookingDraft,
} from '@/lib/bookingStorage'

function BookScreen() {
  const { id } = useParams()
  const navigate = useNavigate()
  const restaurant = getRestaurantById(id)
  const draft = restaurant ? getBookingDraft(restaurant.id) : null
  const days = getNextFiveDays()

  const selectedPlatform =
    restaurant?.platforms.find((p) => p.id === draft?.platformId) || null

  const [guests, setGuests] = useState(() => {
    const g = Number(draft?.guests)
    return g >= 1 && g <= 20 ? g : 2
  })
  const [selectedDateIso, setSelectedDateIso] = useState(() => {
    const draftDate = days.find((d) => d.iso === draft?.dateIso && isDateAvailable(d.iso, TIME_SLOTS))
    if (draftDate) return draftDate.iso
    const firstAvailable = days.find((d) => isDateAvailable(d.iso, TIME_SLOTS))
    return firstAvailable ? firstAvailable.iso : days[0].iso
  })
  const [selectedTime, setSelectedTime] = useState(() => {
    const initialDate =
      days.find((d) => d.iso === draft?.dateIso && isDateAvailable(d.iso, TIME_SLOTS))?.iso ||
      days.find((d) => isDateAvailable(d.iso, TIME_SLOTS))?.iso ||
      days[0].iso
    const available = getAvailableTimeSlots(initialDate, TIME_SLOTS)
    if (draft?.time && available.includes(draft.time)) {
      return draft.time
    }
    return available[0] || TIME_SLOTS[0]
  })

  function handleSelectDate(dateIso) {
    setSelectedDateIso(dateIso)
    const available = getAvailableTimeSlots(dateIso, TIME_SLOTS)
    if (!available.includes(selectedTime)) {
      setSelectedTime(available[0] || TIME_SLOTS[0])
    }
  }

  useEffect(() => {
    if (!restaurant || !selectedPlatform) return
    saveBookingDraft({
      restaurantId: restaurant.id,
      platformId: selectedPlatform.id,
      guests,
      dateIso: selectedDateIso,
      time: selectedTime,
    })
  }, [restaurant, selectedPlatform, guests, selectedDateIso, selectedTime])

  if (!restaurant || !selectedPlatform) {
    return <Navigate to="/deals" replace />
  }

  function handleNext() {
    saveBookingDraft({
      restaurantId: restaurant.id,
      platformId: selectedPlatform.id,
      guests,
      dateIso: selectedDateIso,
      time: selectedTime,
    })
    navigate(`/place/${restaurant.id}/review`)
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

  const guestsCard = (
    <div className="flex items-center justify-between gap-3 rounded-[20px] border border-black/6 bg-white p-3.5 shadow-xs">
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#dffaf0]">
          <img src={guestsSvg} alt="" width={20} height={20} aria-hidden="true" className="size-5" />
        </div>
        <div className="min-w-0">
          <p className="font-poppins text-sm font-bold text-black">Number of Guests</p>
          <p className="font-manrope text-xs font-medium text-[#586c80]">
            Tell us how many are dining? (1–20)
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          aria-label="Decrease guests"
          disabled={guests <= 1}
          onClick={() => setGuests((g) => Math.max(1, g - 1))}
          className={`flex size-9 items-center justify-center rounded-full bg-[#eaf8f1] font-poppins text-lg font-bold text-black transition hover:bg-[#d5f2e4] disabled:cursor-not-allowed disabled:opacity-40 ${FOCUS_RING_LIGHT}`}
        >
          −
        </button>
        <span
          aria-live="polite"
          className="min-w-7 text-center font-poppins text-base font-bold text-black"
        >
          {guests}
        </span>
        <button
          type="button"
          aria-label="Increase guests"
          disabled={guests >= 20}
          onClick={() => setGuests((g) => Math.min(20, g + 1))}
          className={`flex size-9 items-center justify-center rounded-full bg-[#eaf8f1] font-poppins text-lg font-bold text-black transition hover:bg-[#d5f2e4] disabled:cursor-not-allowed disabled:opacity-40 ${FOCUS_RING_LIGHT}`}
        >
          +
        </button>
      </div>
    </div>
  )

  const nextButton = (
    <button
      type="button"
      onClick={handleNext}
      className={`flex h-13 w-full items-center justify-center gap-2 rounded-full bg-brand-gradient px-6 font-poppins text-base font-bold text-white shadow-[0_8px_20px_rgba(24,170,170,0.3)] transition hover:brightness-105 active:scale-[0.99] ${FOCUS_RING_DARK}`}
    >
      <span>Next</span>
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
            aria-label="Back to compare deals"
            onClick={() => navigate(`/place/${restaurant.id}/compare`)}
            className={`flex size-10 shrink-0 items-center justify-center rounded-full bg-white/80 text-black shadow-xs transition hover:bg-white ${FOCUS_RING_LIGHT}`}
          >
            <img src={backSvg} alt="" width={18} height={18} aria-hidden="true" className="size-[18px]" />
          </button>
          <h1 className="font-poppins text-xl font-bold text-black lg:text-2xl">Book a Table</h1>
        </header>

        <div className="mt-5 lg:mt-8 lg:grid lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* Left column: Restaurant + Guests */}
          <div className="space-y-4 lg:col-span-5">
            {restaurantCard}
            {guestsCard}
          </div>

          {/* Right column: Date + Time + Free & instant + Next */}
          <div className="mt-4 space-y-4 lg:col-span-7 lg:mt-0">
            {/* Select a Date */}
            <section
              aria-label="Select a date"
              className="rounded-[20px] border border-black/6 bg-white p-4 shadow-xs"
            >
              <div className="flex items-center gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#dffaf0]">
                  <img
                    src={calendarSvg}
                    alt=""
                    width={20}
                    height={20}
                    aria-hidden="true"
                    className="size-5"
                  />
                </div>
                <div>
                  <h2 className="font-poppins text-sm font-bold text-black">Select a Date</h2>
                  <p className="font-manrope text-xs font-medium text-[#586c80]">
                    Choose your preferred date.
                  </p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-5 gap-2">
                {days.map((day) => {
                  const isSelected = day.iso === selectedDateIso
                  const dateAvailable = isDateAvailable(day.iso, TIME_SLOTS)
                  return (
                    <button
                      key={day.iso}
                      type="button"
                      disabled={!dateAvailable}
                      aria-pressed={isSelected}
                      onClick={() => handleSelectDate(day.iso)}
                      className={`flex flex-col items-center justify-center rounded-2xl border py-2.5 text-center transition disabled:cursor-not-allowed disabled:opacity-40 ${
                        isSelected
                          ? 'border-teal bg-[#059482] text-white shadow-[0_4px_12px_rgba(5,148,130,0.3)]'
                          : 'border-black/8 bg-white text-black hover:border-teal/50'
                      } ${FOCUS_RING_LIGHT}`}
                    >
                      <span className="font-poppins text-base leading-tight font-bold">
                        {day.dayNum}
                      </span>
                      <span
                        className={`font-manrope text-[11px] font-semibold ${
                          isSelected ? 'text-white/90' : 'text-[#586c80]'
                        }`}
                      >
                        {day.month}
                      </span>
                      <span
                        className={`mt-0.5 font-poppins text-[11px] font-semibold ${
                          isSelected ? 'text-white' : 'text-[#1a1a1a]'
                        }`}
                      >
                        {day.weekday}
                      </span>
                    </button>
                  )
                })}
              </div>
            </section>

            {/* Select a Time */}
            <section
              aria-label="Select a time"
              className="rounded-[20px] border border-black/6 bg-white p-4 shadow-xs"
            >
              <div className="flex items-center gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#dffaf0]">
                  <img
                    src={timeSvg}
                    alt=""
                    width={20}
                    height={20}
                    aria-hidden="true"
                    className="size-5"
                  />
                </div>
                <div>
                  <h2 className="font-poppins text-sm font-bold text-black">Select a Time</h2>
                  <p className="font-manrope text-xs font-medium text-[#586c80]">
                    Choose a time slot that works for you.
                  </p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2.5">
                {TIME_SLOTS.map((slot) => {
                  const isPassed = isTimeSlotPassed(selectedDateIso, slot)
                  const isSelected = !isPassed && slot === selectedTime
                  return (
                    <button
                      key={slot}
                      type="button"
                      disabled={isPassed}
                      aria-pressed={isSelected}
                      onClick={() => setSelectedTime(slot)}
                      className={`flex items-center justify-center gap-1.5 rounded-xl border py-2.5 font-poppins text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm ${
                        isSelected
                          ? 'border-teal bg-[#059482] text-white shadow-[0_4px_12px_rgba(5,148,130,0.28)]'
                          : 'border-black/8 bg-white text-black hover:border-teal/50'
                      } ${FOCUS_RING_LIGHT}`}
                    >
                      <span
                        aria-hidden="true"
                        className={`size-3.5 rounded-full border ${
                          isSelected ? 'border-white' : 'border-[#586c80]'
                        } flex items-center justify-center text-[8px]`}
                      >
                        ◷
                      </span>
                      <span>{slot}</span>
                    </button>
                  )
                })}
              </div>
            </section>

            {/* Free & instant booking */}
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#c6f3e4] bg-[#eefbf5] px-4 py-3">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#d8f6e8]">
                  <img
                    src={calendarSvg}
                    alt=""
                    width={18}
                    height={18}
                    aria-hidden="true"
                    className="size-[18px]"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-poppins text-xs font-bold text-black sm:text-sm">
                    Free &amp; instant booking
                  </p>
                  <p className="font-manrope text-[11px] font-medium text-[#586c80]">
                    Your table will be reserved instantly.
                  </p>
                </div>
              </div>
              <img
                src={dineCheersImg}
                alt="Dine Hassle-Free"
                className="h-9 w-auto shrink-0 object-contain"
              />
            </div>

            <div className="hidden lg:block">{nextButton}</div>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Next */}
      <div className="fixed right-4 bottom-4 left-4 z-30 lg:hidden">{nextButton}</div>
    </div>
  )
}

export default BookScreen
