import { Navigate, useNavigate } from 'react-router-dom'
import calendarSvg from '@/assets/booking/calendar.svg'
import checkBadgeSvg from '@/assets/booking/check-badge.svg'
import confirmBgImg from '@/assets/booking/confirm-bg.webp'
import guestsSvg from '@/assets/booking/guests.svg'
import moneyBagSvg from '@/assets/booking/money-bag.svg'
import timeSvg from '@/assets/booking/time.svg'
import arrowRightSvg from '@/assets/home/arrow-right.svg'
import bgImg from '@/assets/home/bg.webp'
import { DesktopTopNav, FOCUS_RING_DARK } from '@/components/layout/MainNav'
import { getConfirmedBooking } from '@/lib/bookingStorage'

function ConfirmedScreen() {
  const navigate = useNavigate()
  const booking = getConfirmedBooking()

  if (!booking) {
    return <Navigate to="/deals" replace />
  }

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
      <img
        src={confirmBgImg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover opacity-35"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-4 pt-6 pb-24 sm:px-6 lg:px-8 lg:pt-7 lg:pb-14">
        <div className="mb-8 hidden lg:block">
          <DesktopTopNav activeTab="deals" />
        </div>

        <div className="mx-auto flex max-w-[520px] flex-col items-center text-center">
          <div className="w-full text-left lg:text-center">
            <p className="bg-brand-gradient bg-clip-text font-poppins text-2xl font-bold text-transparent lg:hidden">
              NoCapDeals
            </p>
            <p className="mt-1 font-poppins text-[10px] font-bold tracking-[2px] text-[#586c80] uppercase">
              EXPLORE &amp; SAVE
            </p>
          </div>

          <div className="mt-8 flex size-32 items-center justify-center rounded-full bg-[#dffaf0] shadow-[0_12px_32px_rgba(24,170,170,0.18)]">
            <img
              src={checkBadgeSvg}
              alt="Booking confirmed"
              width={96}
              height={96}
              className="size-24"
            />
          </div>

          <h1 className="mt-6 font-poppins text-3xl font-bold text-black lg:text-4xl">
            Booking <span className="text-[#099e86]">Confirmed!</span>
          </h1>

          {/* Savings Highlight */}
          <div className="mt-5 flex w-full max-w-[340px] items-center justify-center gap-4 rounded-2xl border border-[#c6f3e4] bg-[#ebfbf4]/90 px-5 py-4 shadow-xs">
            <img
              src={moneyBagSvg}
              alt=""
              width={56}
              height={56}
              aria-hidden="true"
              className="size-14 shrink-0"
            />
            <div className="text-left">
              <p className="font-poppins text-xs font-semibold text-[#586c80]">You saved</p>
              <p className="font-poppins text-3xl leading-tight font-bold text-[#099e86]">
                ₹{booking.saving.toLocaleString('en-IN')}!
              </p>
            </div>
          </div>

          <div className="mt-6 w-full text-left">
            <h2 className="font-poppins text-lg font-bold text-black">
              At {booking.restaurantName}
            </h2>

            <div className="mt-2.5 grid grid-cols-3 divide-x divide-teal/25 rounded-2xl border border-black/8 bg-white px-2 py-3.5 shadow-[0_6px_20px_rgba(0,0,0,0.06)]">
              <div className="flex items-center justify-center gap-2 px-2">
                <img
                  src={calendarSvg}
                  alt=""
                  width={20}
                  height={20}
                  aria-hidden="true"
                  className="size-5 shrink-0"
                />
                <div className="min-w-0 text-left leading-tight">
                  <p className="font-manrope text-[10px] font-medium text-[#586c80]">Date</p>
                  <p className="truncate font-poppins text-xs font-bold text-black">
                    {booking.shortDate || booking.dateLabel}
                  </p>
                  {booking.weekdayLabel && (
                    <p className="font-poppins text-[10px] font-semibold text-teal">
                      {booking.weekdayLabel}
                    </p>
                  )}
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
                <div className="min-w-0 text-left leading-tight">
                  <p className="font-manrope text-[10px] font-medium text-[#586c80]">Time</p>
                  <p className="truncate font-poppins text-xs font-bold text-black">
                    {booking.time}
                  </p>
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
                <div className="min-w-0 text-left leading-tight">
                  <p className="font-manrope text-[10px] font-medium text-[#586c80]">Guests</p>
                  <p className="truncate font-poppins text-xs font-bold text-black">
                    {booking.guests} {booking.guests === 1 ? 'Person' : 'People'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-4 font-manrope text-xs font-semibold text-[#586c80]">
            Demo booking, no payment made
          </p>

          <button
            type="button"
            onClick={() => navigate('/home')}
            className={`mt-6 flex h-13 w-full items-center justify-center gap-2 rounded-full bg-brand-gradient px-6 font-poppins text-base font-bold text-white shadow-[0_8px_20px_rgba(24,170,170,0.3)] transition hover:brightness-105 active:scale-[0.99] ${FOCUS_RING_DARK}`}
          >
            <span>Back to Home</span>
            <img
              src={arrowRightSvg}
              alt=""
              width={16}
              height={16}
              aria-hidden="true"
              className="size-4 rotate-180 brightness-0 invert"
            />
          </button>
        </div>
      </div>
    </div>
  )
}

export default ConfirmedScreen
