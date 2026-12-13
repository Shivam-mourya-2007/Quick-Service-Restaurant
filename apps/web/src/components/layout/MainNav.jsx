import { useNavigate } from 'react-router-dom'
import chevronDownSvg from '@/assets/home/chevron-down.svg'
import locationPinSvg from '@/assets/home/location-pin.svg'
import navDealsSvg from '@/assets/home/nav-deals.svg'
import navHomeSvg from '@/assets/home/nav-home.svg'
import navProfileSvg from '@/assets/home/nav-profile.svg'
import notificationBellSvg from '@/assets/home/notification-bell.svg'
import notificationDotSvg from '@/assets/home/notification-dot.svg'

export const FOCUS_RING_LIGHT =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2'
export const FOCUS_RING_DARK =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f3f88f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#074d3a]'

const NAV_TABS = [
  {
    id: 'home',
    label: 'HOME',
    path: '/home',
    icon: navHomeSvg,
    iconBaseDark: true,
    desktopIconClass: 'h-4 w-3.5',
    mobileIconClass: 'h-5 w-[18px]',
  },
  {
    id: 'deals',
    label: 'DEALS',
    path: '/deals',
    icon: navDealsSvg,
    iconBaseDark: false,
    desktopIconClass: 'size-4 rotate-[89.72deg]',
    mobileIconClass: 'h-[19px] w-[21px] rotate-[89.72deg]',
  },
  {
    id: 'profile',
    label: 'PROFILE',
    path: '/profile',
    icon: navProfileSvg,
    iconBaseDark: false,
    desktopIconClass: 'size-4',
    mobileIconClass: 'size-5',
  },
]

function getIconFilterClass(isActive, iconBaseDark) {
  if (isActive) {
    return iconBaseDark ? '' : 'brightness-0 opacity-85'
  }
  return iconBaseDark ? 'brightness-0 invert' : ''
}

export function LocationPill({ className = '' }) {
  return (
    <div
      className={`inline-flex items-center gap-3 rounded-[25px] border border-white bg-white/45 px-3.5 py-1.5 shadow-[0_2px_7px_rgba(0,0,0,0.1)] backdrop-blur-xs ${className}`}
    >
      <img
        src={locationPinSvg}
        alt=""
        width={20}
        height={20}
        aria-hidden="true"
        className="size-5 shrink-0"
      />
      <div className="min-w-0 text-left leading-tight">
        <p className="truncate font-poppins text-[14px] font-semibold tracking-[-0.3px] text-black sm:text-[15px]">
          Virar East
        </p>
        <p className="truncate font-poppins text-[10px] font-medium tracking-[-0.1px] text-[#586c80]">
          Maharashtra, India
        </p>
      </div>
      <img
        src={chevronDownSvg}
        alt=""
        width={14}
        height={8}
        aria-hidden="true"
        className="h-2 w-3.5 shrink-0"
      />
    </div>
  )
}

export function NotificationButton() {
  return (
    <button
      type="button"
      aria-label="Notifications"
      className={`relative flex size-[42px] shrink-0 items-center justify-center rounded-full border border-white/80 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.08)] transition hover:brightness-98 ${FOCUS_RING_LIGHT}`}
    >
      <img
        src={notificationBellSvg}
        alt=""
        width={18}
        height={20}
        aria-hidden="true"
        className="h-[19px] w-[17px]"
      />
      <img
        src={notificationDotSvg}
        alt=""
        width={7}
        height={7}
        aria-hidden="true"
        className="absolute top-0.5 right-1 size-[7px]"
      />
    </button>
  )
}

export function DesktopTopNav({ activeTab = 'home', rightSlot }) {
  const navigate = useNavigate()

  return (
    <header className="relative hidden items-center justify-between gap-4 lg:flex">
      <div className="flex items-center gap-5">
        <button
          type="button"
          onClick={() => navigate('/home')}
          className={`rounded-lg bg-brand-gradient bg-clip-text font-poppins text-2xl font-bold tracking-tight text-transparent ${FOCUS_RING_LIGHT}`}
        >
          NoCapDeals
        </button>
        <LocationPill />
      </div>

      <nav
        aria-label="Primary navigation"
        className="relative flex items-center gap-2 rounded-full border border-white bg-[#074d3a] p-1.5 shadow-[inset_0_0_12px_rgba(37,204,156,0.55)]"
      >
        {NAV_TABS.map((tab) => {
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              aria-current={isActive ? 'page' : undefined}
              onClick={() => navigate(tab.path)}
              className={`flex items-center gap-2 rounded-full px-5 py-2 font-manrope text-xs font-extrabold transition ${
                isActive
                  ? 'border border-white bg-linear-to-l from-[#b5f4b1] via-[#f5f78b] to-[#f5f78b] text-[#064129] shadow-[inset_0_-3px_15px_rgba(2,149,141,0.55)]'
                  : 'text-white hover:bg-white/10'
              } ${FOCUS_RING_DARK}`}
            >
              <img
                src={tab.icon}
                alt=""
                aria-hidden="true"
                className={`${tab.desktopIconClass} ${getIconFilterClass(isActive, tab.iconBaseDark)}`}
              />
              <span>{tab.label}</span>
            </button>
          )
        })}
      </nav>

      <div className="flex items-center gap-2.5">{rightSlot ?? <NotificationButton />}</div>
    </header>
  )
}

export function MobileBottomNav({ activeTab = 'home' }) {
  const navigate = useNavigate()

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-26px)] max-w-[386px] -translate-x-1/2 lg:hidden"
    >
      <div className="flex h-[77px] items-center justify-between rounded-[35.5px] border border-white bg-[#074d3a] px-3 shadow-[inset_0_0_12px_#25cc9c]">
        {NAV_TABS.map((tab) => {
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              aria-current={isActive ? 'page' : undefined}
              onClick={() => navigate(tab.path)}
              className={`flex h-[57px] flex-col items-center justify-center gap-0.5 rounded-[27.5px] transition ${
                isActive
                  ? 'w-[116px] shrink-0 border border-white bg-linear-to-l from-[#b5f4b1] via-[#f5f78b] to-[#f5f78b] text-[#064129] shadow-[inset_0_-3px_15px_rgba(2,149,141,0.6)]'
                  : 'flex-1 text-white hover:bg-white/10'
              } ${FOCUS_RING_DARK}`}
            >
              <img
                src={tab.icon}
                alt=""
                aria-hidden="true"
                className={`${tab.mobileIconClass} ${getIconFilterClass(isActive, tab.iconBaseDark)}`}
              />
              <span className="font-manrope text-[12px] leading-none font-extrabold">
                {tab.label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
