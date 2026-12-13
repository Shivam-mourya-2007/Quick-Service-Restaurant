import { useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import clockSvg from '@/assets/deals/clock.svg'
import starSvg from '@/assets/deals/star.svg'
import arrowRightSvg from '@/assets/home/arrow-right.svg'
import bgImg from '@/assets/home/bg.webp'
import locationPinSvg from '@/assets/home/location-pin.svg'
import backSvg from '@/assets/place/back.svg'
import bookmarkSvg from '@/assets/place/bookmark.svg'
import compareSvg from '@/assets/place/compare.svg'
import shareSvg from '@/assets/place/share.svg'
import { DesktopTopNav, FOCUS_RING_DARK, FOCUS_RING_LIGHT } from '@/components/layout/MainNav'
import { getRestaurantById } from '@/data/demo'

const TABS = [
  { id: 'menu', label: 'Menu' },
  { id: 'photos', label: 'Photos' },
  { id: 'about', label: 'About' },
]

function PlaceScreen() {
  const { id } = useParams()
  const navigate = useNavigate()
  const restaurant = getRestaurantById(id)

  const [activeTab, setActiveTab] = useState('menu')
  const [cardApplied, setCardApplied] = useState(false)

  if (!restaurant) {
    return <Navigate to="/deals" replace />
  }

  function scrollToSection(tabId) {
    setActiveTab(tabId)
    const el = document.getElementById(`place-section-${tabId}`)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const infoCard = (
    <div className="rounded-[22px] border border-black/6 bg-white p-4 shadow-[0_6px_24px_rgba(0,0,0,0.05)] lg:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-poppins text-base font-bold text-black">know {restaurant.name}</h2>
        <span className="rounded-full bg-[#e3fbf3] px-3 py-1 font-poppins text-[11px] font-semibold text-[#0b7e65]">
          Modern European
        </span>
      </div>
      <p className="mt-2 font-manrope text-xs leading-relaxed font-medium text-[#586c80] lg:text-sm">
        {restaurant.description}
      </p>

      <div className="mt-4 grid grid-cols-2 gap-2.5">
        <div className="rounded-xl border border-black/6 bg-[#fafafa] p-2.5">
          <p className="font-poppins text-[9px] font-bold tracking-wider text-black uppercase">
            OPENING HOURS
          </p>
          <p className="mt-1 font-manrope text-[11px] font-semibold text-[#586c80]">
            {restaurant.openingHours}
          </p>
        </div>
        <div className="rounded-xl border border-black/6 bg-[#fafafa] p-2.5">
          <p className="font-poppins text-[9px] font-bold tracking-wider text-black uppercase">
            ADDRESS
          </p>
          <p className="mt-1 font-manrope text-[11px] font-semibold text-[#586c80]">
            {restaurant.address}
          </p>
        </div>
        <div className="rounded-xl border border-black/6 bg-[#fafafa] p-2.5">
          <p className="font-poppins text-[9px] font-bold tracking-wider text-black uppercase">
            CONTACT
          </p>
          <p className="mt-1 font-manrope text-[11px] font-semibold text-[#586c80]">
            {restaurant.phone}
          </p>
        </div>
        <div className="rounded-xl border border-black/6 bg-[#fafafa] p-2.5">
          <p className="font-poppins text-[9px] font-bold tracking-wider text-black uppercase">
            AMENITIES
          </p>
          <p className="mt-1 font-manrope text-[11px] font-semibold text-[#586c80]">
            {restaurant.amenities}
          </p>
        </div>
      </div>
    </div>
  )

  const cardOfferBlock = (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-black/6 bg-white p-3.5 shadow-[0_4px_16px_rgba(0,0,0,0.05)]">
      <div className="flex min-w-0 items-center gap-3">
        <img
          src={restaurant.cardOffer.logo}
          alt={restaurant.cardOffer.bank}
          width={36}
          height={36}
          className="size-9 shrink-0 rounded-lg object-contain"
        />
        <div className="min-w-0">
          <p className="truncate font-poppins text-sm font-bold text-black">
            {restaurant.cardOffer.text}
          </p>
          <p className="truncate font-manrope text-[11px] font-medium text-[#586c80]">
            {restaurant.cardOffer.subtext}
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setCardApplied((prev) => !prev)}
        className={`shrink-0 rounded-full px-4 py-1.5 font-poppins text-xs font-semibold transition ${
          cardApplied
            ? 'bg-teal text-white'
            : 'bg-[#074d3a] text-white hover:bg-[#096149]'
        } ${FOCUS_RING_LIGHT}`}
      >
        {cardApplied ? 'Applied' : 'Apply'}
      </button>
    </div>
  )

  const compareCtaButton = (
    <button
      type="button"
      onClick={() => navigate(`/place/${restaurant.id}/compare`)}
      className={`flex h-13 w-full items-center justify-center gap-2.5 rounded-full bg-brand-gradient px-6 font-poppins text-base font-bold text-white shadow-[0_8px_20px_rgba(24,170,170,0.3)] transition hover:brightness-105 active:scale-[0.99] ${FOCUS_RING_DARK}`}
    >
      <span className="flex size-7 items-center justify-center rounded-full bg-white">
        <img src={compareSvg} alt="" width={16} height={16} aria-hidden="true" className="size-4" />
      </span>
      <span>Compare Deal</span>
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

      <div className="relative z-10 mx-auto w-full max-w-[1200px] pb-24 lg:px-8 lg:pt-7 lg:pb-16">
        <div className="mb-6 hidden lg:block">
          <DesktopTopNav activeTab="deals" />
        </div>

        {/* Full-Width Banner */}
        <div className="relative h-[220px] w-full overflow-hidden lg:h-[340px] lg:rounded-3xl lg:shadow-[0_12px_32px_rgba(0,0,0,0.12)]">
          <img
            src={restaurant.heroImage}
            alt={restaurant.name}
            className="h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/35 via-transparent to-black/25" />

          {/* Top Action Overlay */}
          <div className="absolute top-4 right-4 left-4 flex items-center justify-between lg:top-6 lg:right-6 lg:left-6">
            <button
              type="button"
              aria-label="Back to deals"
              onClick={() => navigate('/deals')}
              className={`flex size-10 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-xs transition hover:bg-black/65 ${FOCUS_RING_DARK}`}
            >
              <img
                src={backSvg}
                alt=""
                width={18}
                height={18}
                aria-hidden="true"
                className="size-[18px] brightness-0 invert"
              />
            </button>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                aria-label="Save restaurant"
                className={`flex size-10 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-xs transition hover:bg-black/65 ${FOCUS_RING_DARK}`}
              >
                <img
                  src={bookmarkSvg}
                  alt=""
                  width={16}
                  height={16}
                  aria-hidden="true"
                  className="size-4"
                />
              </button>
              <button
                type="button"
                aria-label="Share restaurant"
                className={`flex size-10 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-xs transition hover:bg-black/65 ${FOCUS_RING_DARK}`}
              >
                <img
                  src={shareSvg}
                  alt=""
                  width={16}
                  height={16}
                  aria-hidden="true"
                  className="size-4"
                />
              </button>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="px-4 pt-4 sm:px-6 lg:mt-8 lg:grid lg:grid-cols-12 lg:gap-8 lg:px-0 lg:pt-0">
          {/* Left Column (Details & Tabs) */}
          <div className="lg:col-span-7">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h1 className="font-poppins text-[28px] leading-tight font-bold text-black lg:text-[36px]">
                  {restaurant.name}
                </h1>
                <p className="font-poppins text-sm font-semibold text-teal">
                  {restaurant.cuisineSubtitle}
                </p>
                <p className="mt-1 font-manrope text-xs font-medium text-[#586c80] lg:text-sm">
                  {restaurant.tagline}
                </p>
              </div>

              <div className="shrink-0 rounded-2xl border border-black/8 bg-white px-3.5 py-2 text-center shadow-xs">
                <div className="inline-flex items-center gap-1 font-poppins text-base font-bold text-black">
                  <img
                    src={starSvg}
                    alt=""
                    width={16}
                    height={16}
                    aria-hidden="true"
                    className="size-4"
                  />
                  <span>{restaurant.rating}</span>
                </div>
                <p className="font-manrope text-[11px] font-semibold text-teal">
                  {restaurant.reviewsLabel}
                </p>
              </div>
            </div>

            <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e6faf3] px-3 py-1 font-poppins text-xs font-semibold text-black">
                <img src={clockSvg} alt="" width={14} height={14} aria-hidden="true" className="size-3.5" />
                {restaurant.hours}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e6faf3] px-3 py-1 font-poppins text-xs font-semibold text-black">
                <img
                  src={locationPinSvg}
                  alt=""
                  width={14}
                  height={14}
                  aria-hidden="true"
                  className="size-3.5"
                />
                {restaurant.distance}
              </span>
            </div>

            {/* Menu | Photos | About Tabs */}
            <div
              role="tablist"
              aria-label="Restaurant sections"
              className="mt-5 grid grid-cols-3 border-b border-black/10"
            >
              {TABS.map((tab) => {
                const isSelected = activeTab === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => scrollToSection(tab.id)}
                    className={`border-b-2 pb-2.5 font-poppins text-sm font-semibold transition ${
                      isSelected
                        ? 'border-teal text-black'
                        : 'border-transparent text-[#586c80] hover:text-black'
                    } ${FOCUS_RING_LIGHT}`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>

            {/* Menu Section */}
            <section id="place-section-menu" aria-label="Menu" className="mt-4">
              <div className="grid grid-cols-2 gap-3">
                {restaurant.menuImages.map((imgSrc, index) => (
                  <div
                    key={index}
                    className="overflow-hidden rounded-2xl border border-white bg-white shadow-sm"
                  >
                    <img
                      src={imgSrc}
                      alt={`${restaurant.name} menu page ${index + 1}`}
                      className="h-36 w-full object-cover sm:h-44"
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* Photos Section */}
            <section id="place-section-photos" aria-label="Photos" className="mt-6">
              <h2 className="font-poppins text-base font-bold text-black">Photos</h2>
              <div className="mt-2.5 grid grid-cols-4 gap-2.5">
                {restaurant.galleryImages.map((imgSrc, index) => (
                  <div
                    key={index}
                    className="overflow-hidden rounded-xl border border-white bg-white shadow-xs"
                  >
                    <img
                      src={imgSrc}
                      alt={`${restaurant.name} photo ${index + 1}`}
                      className="h-20 w-full object-cover sm:h-24"
                    />
                  </div>
                ))}
                <div className="relative overflow-hidden rounded-xl border border-white bg-black/75 shadow-xs">
                  <img
                    src={restaurant.galleryImages[0]}
                    alt=""
                    aria-hidden="true"
                    className="h-20 w-full object-cover opacity-45 sm:h-24"
                  />
                  <span className="absolute inset-0 flex items-center justify-center text-center font-poppins text-xs font-bold text-white">
                    +5
                    <br />
                    more
                  </span>
                </div>
              </div>
            </section>

            {/* Mobile About + Card Offer */}
            <section id="place-section-about" aria-label="About" className="mt-6 lg:hidden">
              <h2 className="mb-2.5 font-poppins text-base font-bold text-black">About</h2>
              {infoCard}
              <div className="mt-4">{cardOfferBlock}</div>
            </section>
          </div>

          {/* Right Column (Desktop Info, Card Offer, Compare Deal) */}
          <aside className="mt-6 hidden space-y-5 lg:col-span-5 lg:mt-0 lg:block">
            <div id="place-section-about-desktop">{infoCard}</div>
            {cardOfferBlock}
            {compareCtaButton}
          </aside>
        </div>
      </div>

      {/* Mobile Sticky Bottom Compare CTA */}
      <div className="fixed right-4 bottom-4 left-4 z-30 lg:hidden">{compareCtaButton}</div>
    </div>
  )
}

export default PlaceScreen
