import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import listIconSvg from '@/assets/deals/map-icon.svg'
import starSvg from '@/assets/deals/star.svg'
import mapBgImg from '@/assets/map/map-bg.webp'
import backSvg from '@/assets/place/back.svg'
import {
  DesktopTopNav,
  FOCUS_RING_LIGHT,
  LocationPill,
  MobileBottomNav,
} from '@/components/layout/MainNav'
import RestaurantDealCard from '@/components/ui/RestaurantDealCard'
import { calculateSaving, RESTAURANTS } from '@/data/demo'

function MapPinMarker({ restaurant, selected, onClick }) {
  const { discountPercent } = calculateSaving(restaurant.originalPrice, restaurant.dealPrice)
  const isTeal = restaurant.mapPin.dotColor === 'teal'

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Select ${restaurant.name}, ${discountPercent}% off`}
      aria-pressed={selected}
      style={{ left: `${restaurant.mapPin.x}%`, top: `${restaurant.mapPin.y}%` }}
      className={`group absolute -translate-x-1/2 -translate-y-1/2 transition-transform ${
        selected ? 'z-20 scale-110' : 'z-10 hover:scale-105'
      } ${FOCUS_RING_LIGHT} rounded-xl`}
    >
      <div className="flex items-center gap-1.5">
        <div
          className={`size-11 overflow-hidden rounded-full border-2 bg-white shadow-[0_4px_12px_rgba(0,0,0,0.2)] sm:size-12 ${
            selected ? 'border-teal ring-2 ring-teal/35' : 'border-white'
          }`}
        >
          <img
            src={restaurant.mapPin.pinImage}
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
        <div className="flex flex-col items-start gap-0.5 text-left">
          <span className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 font-poppins text-[10px] font-bold text-black shadow-xs">
            <img src={starSvg} alt="" width={10} height={10} aria-hidden="true" className="size-2.5" />
            {restaurant.rating}
          </span>
          <span
            className={`rounded-full px-2 py-0.5 font-poppins text-[9px] font-bold shadow-xs ${
              isTeal ? 'bg-[#dcfbf0] text-[#055744]' : 'bg-[#fef2c7] text-[#7c5300]'
            }`}
          >
            {discountPercent}% OFF
          </span>
        </div>
      </div>
      <span
        aria-hidden="true"
        className={`mx-auto mt-1 block size-2.5 rounded-full border border-white shadow-xs ${
          isTeal ? 'bg-[#10b981]' : 'bg-[#f97316]'
        }`}
      />
    </button>
  )
}

function MapCanvas({ selectedId, onSelect }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#eaf6f0]">
      <img
        src={mapBgImg}
        alt="Map of Virar East restaurants"
        className="h-full w-full object-cover select-none"
      />

      {/* You are here indicator */}
      <div
        style={{ left: '84%', top: '47%' }}
        className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2 text-center"
      >
        <span className="mb-1 inline-block rounded-full bg-white px-2.5 py-0.5 font-poppins text-[10px] font-semibold whitespace-nowrap text-[#2563eb] shadow-sm">
          You are here
        </span>
        <div className="mx-auto flex size-10 items-center justify-center rounded-full bg-[#3b82f6]/20">
          <div className="size-4 rounded-full border-2 border-white bg-[#2563eb] shadow-sm" />
        </div>
      </div>

      {/* Restaurant Pins */}
      {RESTAURANTS.map((restaurant) => (
        <MapPinMarker
          key={restaurant.id}
          restaurant={restaurant}
          selected={restaurant.id === selectedId}
          onClick={() => onSelect(restaurant.id)}
        />
      ))}
    </div>
  )
}

function MapScreen() {
  const navigate = useNavigate()
  const [selectedId, setSelectedId] = useState(RESTAURANTS[0].id)

  const selectedRestaurant = RESTAURANTS.find((r) => r.id === selectedId) || RESTAURANTS[0]

  return (
    <div className="relative min-h-dvh w-full overflow-x-hidden bg-[#f4fbf8] lg:bg-[linear-gradient(125deg,#e5faf3_0%,#ffffff_50%,#fdfae2_100%)]">
      {/* Mobile Map View (<1024px) */}
      <div className="relative h-dvh w-full overflow-hidden lg:hidden">
        <MapCanvas selectedId={selectedId} onSelect={setSelectedId} />

        {/* Mobile Floating Top Header */}
        <header className="absolute top-4 right-4 left-4 z-30 flex items-center gap-3">
          <button
            type="button"
            aria-label="Back to deals"
            onClick={() => navigate('/deals')}
            className={`flex size-11 shrink-0 items-center justify-center rounded-full border border-white bg-white/90 shadow-[0_4px_12px_rgba(0,0,0,0.12)] backdrop-blur-xs transition hover:bg-white ${FOCUS_RING_LIGHT}`}
          >
            <img src={backSvg} alt="" width={18} height={18} aria-hidden="true" className="size-[18px]" />
          </button>
          <LocationPill className="min-w-0 bg-white/85" />
        </header>

        {/* Mobile Floating Bottom Selected Restaurant Card */}
        <div className="absolute right-4 bottom-26 left-4 z-30">
          <RestaurantDealCard
            restaurant={selectedRestaurant}
            onSelect={(id) => navigate(`/place/${id}`)}
          />
        </div>

        <MobileBottomNav activeTab="deals" />
      </div>

      {/* Desktop Map View (>=1024px) */}
      <div className="hidden lg:block">
        <div className="mx-auto w-full max-w-[1200px] px-8 pt-7 pb-14">
          <DesktopTopNav
            activeTab="deals"
            rightSlot={
              <button
                type="button"
                onClick={() => navigate('/deals')}
                className={`inline-flex h-10 items-center gap-2 rounded-full border border-white bg-white px-4 font-poppins text-xs font-semibold text-black shadow-[0_4px_12px_rgba(0,0,0,0.08)] transition hover:bg-[#effcf7] ${FOCUS_RING_LIGHT}`}
              >
                <img
                  src={listIconSvg}
                  alt=""
                  width={16}
                  height={16}
                  aria-hidden="true"
                  className="size-4"
                />
                <span>List View</span>
              </button>
            }
          />

          <div className="mt-8 grid grid-cols-12 gap-6">
            {/* Left: Restaurant List */}
            <section aria-label="Restaurants on map" className="col-span-5 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-poppins text-xs font-bold tracking-[2px] text-[#586c80] uppercase">
                    NEARBY DEALS
                  </p>
                  <h1 className="font-poppins text-2xl font-bold text-black">Map View</h1>
                </div>
                <span className="rounded-full bg-[#e3fbf3] px-3 py-1 font-poppins text-xs font-semibold text-[#0b7e65]">
                  {RESTAURANTS.length} Places
                </span>
              </div>

              <div className="flex max-h-[620px] flex-col gap-3 overflow-y-auto pr-1">
                {RESTAURANTS.map((restaurant) => {
                  const isSelected = restaurant.id === selectedId
                  return (
                    <div
                      key={restaurant.id}
                      onClick={() => setSelectedId(restaurant.id)}
                      className={`cursor-pointer rounded-[22px] transition ${
                        isSelected ? 'ring-2 ring-teal' : 'opacity-90 hover:opacity-100'
                      }`}
                    >
                      <RestaurantDealCard
                        restaurant={restaurant}
                        onSelect={(id) => navigate(`/place/${id}`)}
                      />
                    </div>
                  )
                })}
              </div>
            </section>

            {/* Right: Large Map */}
            <section
              aria-label="Interactive restaurant map"
              className="col-span-7 h-[680px] overflow-hidden rounded-3xl border border-white bg-white shadow-[0_12px_32px_rgba(0,0,0,0.08)]"
            >
              <MapCanvas selectedId={selectedId} onSelect={setSelectedId} />
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MapScreen
