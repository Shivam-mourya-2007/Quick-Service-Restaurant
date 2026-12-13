import { Link, useNavigate } from 'react-router-dom'
import bgImg from '@/assets/home/bg.webp'
import notificationBellSvg from '@/assets/home/notification-bell.svg'
import backSvg from '@/assets/place/back.svg'
import avatarImg from '@/assets/profile/avatar.webp'
import editSvg from '@/assets/profile/edit.svg'
import helpSvg from '@/assets/profile/help.svg'
import logoutSvg from '@/assets/profile/logout.svg'
import personSvg from '@/assets/profile/person.svg'
import shieldSvg from '@/assets/profile/shield.svg'
import {
  DesktopTopNav,
  FOCUS_RING_LIGHT,
  MobileBottomNav,
} from '@/components/layout/MainNav'
import { useAuth } from '@/features/auth/AuthContext'
import { getBookingsList } from '@/lib/bookingStorage'

function SettingsRow({ icon, label }) {
  return (
    <button
      type="button"
      className={`flex w-full items-center justify-between px-4 py-3.5 text-left transition hover:bg-black/2 ${FOCUS_RING_LIGHT}`}
    >
      <span className="flex items-center gap-3">
        <img src={icon} alt="" width={18} height={18} aria-hidden="true" className="size-[18px]" />
        <span className="font-poppins text-sm font-medium text-[#1a1a1a]">{label}</span>
      </span>
      <span aria-hidden="true" className="font-poppins text-sm text-[#586c80]">
        ›
      </span>
    </button>
  )
}

function ProfileScreen() {
  const navigate = useNavigate()
  const { user, profile, signOut } = useAuth()
  const bookings = getBookingsList()

  const displayEmail = profile?.email || user?.email || ''
  const displayName =
    profile?.full_name ||
    user?.user_metadata?.full_name ||
    displayEmail.split('@')[0] ||
    'Guest'
  const isAdmin = profile?.role === 'admin'
  const totalSavings = bookings.reduce((sum, item) => sum + (item.saving || 0), 0)

  const userDetailsCard = (
    <section
      aria-label="User details"
      className="rounded-3xl border border-white bg-white/85 p-4 shadow-[0_6px_24px_rgba(0,0,0,0.05)] backdrop-blur-xs lg:p-6"
    >
      <div className="flex items-center gap-4">
        <div className="relative shrink-0">
          <img
            src={avatarImg}
            alt={displayName}
            width={88}
            height={88}
            className="size-20 rounded-full border-4 border-[#e3fbf3] object-cover sm:size-24"
          />
        </div>

        <div className="min-w-0 flex-1">
          <h2 className="truncate font-poppins text-xl font-bold text-black lg:text-2xl">
            {displayName}
          </h2>
          {displayEmail && (
            <p className="truncate font-manrope text-xs font-semibold text-[#586c80]">
              {displayEmail}
            </p>
          )}
          <p className="mt-0.5 font-manrope text-xs font-medium text-[#586c80]">
            Deal explorer • Food lover
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-4 grid grid-cols-3 divide-x divide-black/8 rounded-2xl border border-black/6 bg-[#fafafa] py-2.5 text-center">
        <div className="px-2">
          <p className="font-poppins text-base font-bold text-black">{bookings.length}</p>
          <p className="font-poppins text-[11px] font-medium text-teal">Booking</p>
        </div>
        <div className="px-2">
          <p className="font-poppins text-base font-bold text-black">
            ₹{totalSavings.toLocaleString('en-IN')}
          </p>
          <p className="font-poppins text-[11px] font-medium text-teal">Total Savings</p>
        </div>
        <div className="px-2">
          <p className="font-poppins text-base font-bold text-black">0</p>
          <p className="font-poppins text-[11px] font-medium text-teal">Memberships</p>
        </div>
      </div>
    </section>
  )

  const settingsBlocks = (
    <div className="space-y-4">
      <div>
        <h3 className="mb-2 font-poppins text-base font-bold text-[#0b947f]">Account</h3>
        <div className="divide-y divide-black/6 overflow-hidden rounded-2xl border border-black/6 bg-white shadow-xs">
          <SettingsRow icon={personSvg} label="Personal Information" />
          <SettingsRow icon={notificationBellSvg} label="Notifications" />
        </div>
      </div>

      <div>
        <h3 className="mb-2 font-poppins text-base font-bold text-[#0b947f]">Support</h3>
        <div className="divide-y divide-black/6 overflow-hidden rounded-2xl border border-black/6 bg-white shadow-xs">
          <SettingsRow icon={helpSvg} label="Help & Support" />
          <SettingsRow icon={shieldSvg} label="Terms & Privacy" />
        </div>
      </div>

      <div className="flex flex-col gap-2.5 pt-1">
        {isAdmin && (
          <Link
            to="/admin"
            className={`flex h-12 w-full items-center justify-between rounded-2xl bg-brand-gradient px-4 font-poppins text-sm font-bold text-white shadow-sm transition hover:brightness-105 ${FOCUS_RING_LIGHT}`}
          >
            <span>Admin Dashboard</span>
            <span aria-hidden="true">→</span>
          </Link>
        )}

        <button
          type="button"
          onClick={signOut}
          className={`flex h-12 w-full items-center justify-center gap-2 rounded-2xl border border-red-200 bg-white px-4 font-poppins text-sm font-bold text-red-600 shadow-xs transition hover:bg-red-50 ${FOCUS_RING_LIGHT}`}
        >
          <img src={logoutSvg} alt="" width={18} height={18} aria-hidden="true" className="size-[18px]" />
          <span>Sign out</span>
        </button>
      </div>
    </div>
  )

  const recentBookingsCard = (
    <section aria-label="Recent bookings">
      <div className="mb-2.5 flex items-center justify-between">
        <h3 className="font-poppins text-base font-bold text-[#0b947f] lg:text-lg">
          Recent Bookings
        </h3>
        <button
          type="button"
          onClick={() => navigate('/deals')}
          className={`rounded-md font-poppins text-xs font-semibold text-black hover:underline ${FOCUS_RING_LIGHT}`}
        >
          View all ›
        </button>
      </div>

      <div className="divide-y divide-black/6 overflow-hidden rounded-3xl border border-black/6 bg-white shadow-[0_6px_24px_rgba(0,0,0,0.05)]">
        {bookings.map((item) => {
          const isConfirmed = item.status === 'Confirmed'
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(`/place/${item.restaurantId}`)}
              className={`flex w-full items-center justify-between gap-3 p-3.5 text-left transition hover:bg-black/2 ${FOCUS_RING_LIGHT}`}
            >
              <div className="flex min-w-0 items-center gap-3">
                <img
                  src={item.image}
                  alt={item.restaurantName}
                  className="h-12 w-20 shrink-0 rounded-xl object-cover sm:w-24"
                />
                <div className="min-w-0">
                  <p className="truncate font-poppins text-sm font-bold text-black sm:text-base">
                    {item.restaurantName}
                  </p>
                  <p className="truncate font-manrope text-xs font-medium text-[#586c80]">
                    {item.shortDate || item.dateLabel} • {item.time}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2.5">
                <span
                  className={`rounded-full px-3 py-1 font-poppins text-[10px] font-semibold ${
                    isConfirmed ? 'bg-[#dcfce7] text-[#15803d]' : 'bg-[#f1f5f9] text-[#475569]'
                  }`}
                >
                  {item.status}
                </span>
                <span aria-hidden="true" className="font-poppins text-sm text-[#586c80]">
                  ›
                </span>
              </div>
            </button>
          )
        })}
      </div>
    </section>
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

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-4 pt-5 pb-32 sm:px-6 lg:px-8 lg:pt-7 lg:pb-14">
        <div className="mb-6 hidden lg:block">
          <DesktopTopNav activeTab="profile" />
        </div>

        {/* Mobile Top Bar */}
        <header className="flex items-center justify-between lg:hidden">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Back to home"
              onClick={() => navigate('/home')}
              className={`flex size-10 shrink-0 items-center justify-center rounded-full bg-white/80 text-black shadow-xs transition hover:bg-white ${FOCUS_RING_LIGHT}`}
            >
              <img src={backSvg} alt="" width={18} height={18} aria-hidden="true" className="size-[18px]" />
            </button>
            <h1 className="font-poppins text-xl font-bold text-black">Profile</h1>
          </div>

          <button
            type="button"
            className={`inline-flex items-center gap-1.5 rounded-full bg-[#dffaf0] px-3.5 py-1.5 font-poppins text-xs font-semibold text-[#0b7e65] transition hover:bg-[#c8f5e5] ${FOCUS_RING_LIGHT}`}
          >
            <img src={editSvg} alt="" width={14} height={14} aria-hidden="true" className="size-3.5" />
            <span>Edit</span>
          </button>
        </header>

        {/* Desktop Heading */}
        <div className="hidden items-center justify-between lg:flex">
          <h1 className="font-poppins text-3xl font-bold text-black">Profile</h1>
          <button
            type="button"
            className={`inline-flex items-center gap-1.5 rounded-full bg-[#dffaf0] px-4 py-2 font-poppins text-xs font-semibold text-[#0b7e65] transition hover:bg-[#c8f5e5] ${FOCUS_RING_LIGHT}`}
          >
            <img src={editSvg} alt="" width={14} height={14} aria-hidden="true" className="size-3.5" />
            <span>Edit</span>
          </button>
        </div>

        {/* Responsive Layout: Stacked on Mobile (User -> Bookings -> Settings), 2 Columns on Desktop */}
        <div className="mt-5 lg:mt-8 lg:grid lg:grid-cols-12 lg:items-start lg:gap-8">
          <div className="space-y-6 lg:col-span-5">
            {userDetailsCard}
            <div className="lg:hidden">{recentBookingsCard}</div>
            {settingsBlocks}
          </div>

          <div className="hidden lg:col-span-7 lg:block">{recentBookingsCard}</div>
        </div>
      </div>

      <MobileBottomNav activeTab="profile" />
    </div>
  )
}

export default ProfileScreen
