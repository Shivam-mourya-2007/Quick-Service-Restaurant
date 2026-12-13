import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import mapIconSvg from '@/assets/deals/map-icon.svg'
import micSvg from '@/assets/deals/mic.svg'
import searchSvg from '@/assets/deals/search.svg'
import settingsSvg from '@/assets/deals/settings.svg'
import sparklesSvg from '@/assets/deals/sparkles.svg'
import arrowRightSvg from '@/assets/home/arrow-right.svg'
import bgImg from '@/assets/home/bg.webp'
import {
  DesktopTopNav,
  FOCUS_RING_LIGHT,
  LocationPill,
  MobileBottomNav,
  NotificationButton,
} from '@/components/layout/MainNav'
import RestaurantDealCard from '@/components/ui/RestaurantDealCard'
import { DEAL_FILTERS, RESTAURANTS } from '@/data/demo'

function DealsScreen() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('all')

  const filteredRestaurants = useMemo(() => {
    const q = query.trim().toLowerCase()
    return RESTAURANTS.filter((restaurant) => {
      const matchesFilter = activeFilter === 'all' || restaurant.tags.includes(activeFilter)
      if (!matchesFilter) return false
      if (!q) return true
      return (
        restaurant.name.toLowerCase().includes(q) ||
        restaurant.cuisine.toLowerCase().includes(q) ||
        restaurant.tagline.toLowerCase().includes(q)
      )
    })
  }, [query, activeFilter])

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
        {/* Mobile Header */}
        <header className="flex items-center justify-between gap-2 lg:hidden">
          <LocationPill className="min-w-0" />
          <div className="flex items-center gap-2">
            <NotificationButton />
            <button
              type="button"
              aria-label="Settings"
              className={`flex size-[42px] shrink-0 items-center justify-center rounded-full border border-white/80 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.08)] transition hover:brightness-98 ${FOCUS_RING_LIGHT}`}
            >
              <img
                src={settingsSvg}
                alt=""
                width={20}
                height={20}
                aria-hidden="true"
                className="size-5"
              />
            </button>
          </div>
        </header>

        {/* Desktop Header */}
        <DesktopTopNav activeTab="deals" />

        {/* Search + Map View Row */}
        <div className="mt-5 flex flex-col gap-3 lg:mt-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 lg:max-w-[620px]">
            <img
              src={searchSvg}
              alt=""
              width={18}
              height={18}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-4 size-[18px] -translate-y-1/2 opacity-65"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for restaurants ..."
              aria-label="Search for restaurants"
              className="h-12 w-full rounded-full border border-white bg-white/90 pr-12 pl-11 font-poppins text-sm font-medium text-[#1a1a1a] shadow-[0_4px_14px_rgba(0,0,0,0.05)] placeholder:text-[#7a8694] focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/25"
            />
            <button
              type="button"
              aria-label="Voice search"
              className={`absolute top-1/2 right-3 flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-muted transition hover:bg-black/5 ${FOCUS_RING_LIGHT}`}
            >
              <img src={micSvg} alt="" width={16} height={16} aria-hidden="true" className="size-4" />
            </button>
          </div>

          <div className="hidden lg:block">
            <button
              type="button"
              onClick={() => navigate('/map')}
              className={`inline-flex h-11 items-center gap-2 rounded-full border border-white bg-white px-5 font-poppins text-sm font-semibold text-black shadow-[0_4px_14px_rgba(0,0,0,0.08)] transition hover:bg-[#effcf7] ${FOCUS_RING_LIGHT}`}
            >
              <img
                src={mapIconSvg}
                alt=""
                width={18}
                height={18}
                aria-hidden="true"
                className="size-[18px]"
              />
              <span>Map View</span>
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

        {/* Heading & Mobile Map View button */}
        <div className="mt-5 flex items-center justify-between gap-3 lg:mt-8">
          <div>
            <p className="font-poppins text-[10px] leading-tight font-bold tracking-[2px] text-[#586c80] uppercase lg:text-xs">
              EXPLORE &amp; SAVE
            </p>
            <div className="relative inline-flex items-center">
              <h1 className="font-poppins text-[26px] leading-tight font-bold tracking-[-0.5px] text-black lg:text-[34px]">
                Best Deals
              </h1>
              <img
                src={sparklesSvg}
                alt=""
                width={18}
                height={18}
                aria-hidden="true"
                className="ml-1 size-4 -translate-y-2"
              />
            </div>
            <p className="font-manrope text-xs font-semibold text-[#586c80] lg:text-sm">
              Same taste. Better prices.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate('/map')}
            className={`inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-white bg-white/90 px-4 font-poppins text-xs font-semibold text-black shadow-[0_4px_12px_rgba(0,0,0,0.08)] transition hover:bg-[#effcf7] lg:hidden ${FOCUS_RING_LIGHT}`}
          >
            <img
              src={mapIconSvg}
              alt=""
              width={16}
              height={16}
              aria-hidden="true"
              className="size-4"
            />
            <span>Map View</span>
            <img
              src={arrowRightSvg}
              alt=""
              width={12}
              height={12}
              aria-hidden="true"
              className="size-3 rotate-180"
            />
          </button>
        </div>

        {/* Filter Chips */}
        <div
          role="group"
          aria-label="Filter deals"
          className="mt-4 flex flex-wrap items-center gap-2 lg:mt-6 lg:gap-2.5"
        >
          {DEAL_FILTERS.map((chip) => {
            const isSelected = activeFilter === chip.id
            return (
              <button
                key={chip.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveFilter(chip.id)}
                className={`rounded-full px-4 py-1.5 font-poppins text-xs font-semibold transition sm:text-sm ${
                  isSelected
                    ? 'border border-teal bg-white text-[#0b7e65] shadow-[0_2px_8px_rgba(24,170,170,0.16)]'
                    : 'bg-[#107c67] text-white hover:bg-[#0d6957]'
                } ${FOCUS_RING_LIGHT}`}
              >
                {chip.label}
              </button>
            )
          })}
        </div>

        {/* Deals Grid: 1 column on mobile, 2 columns on 1024px+ */}
        {filteredRestaurants.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-black/6 bg-white/85 p-8 text-center">
            <p className="font-poppins text-base font-semibold text-[#1a1a1a]">
              No matching restaurants found
            </p>
            <p className="mt-1 font-manrope text-xs font-medium text-muted">
              Try clearing your search or switching filters.
            </p>
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-1 gap-3.5 lg:mt-6 lg:grid-cols-2 lg:gap-5">
            {filteredRestaurants.map((restaurant) => (
              <RestaurantDealCard
                key={restaurant.id}
                restaurant={restaurant}
                onSelect={(id) => navigate(`/place/${id}`)}
              />
            ))}
          </div>
        )}
      </div>

      <MobileBottomNav activeTab="deals" />
    </div>
  )
}

export default DealsScreen
