import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import arrowRightSvg from '@/assets/home/arrow-right.svg'
import bgImg from '@/assets/home/bg.webp'
import chevronDownSvg from '@/assets/home/chevron-down.svg'
import districtImg from '@/assets/home/district.webp'
import easydinerImg from '@/assets/home/easydiner.webp'
import foodHeroImg from '@/assets/home/food-hero.webp'
import forkKnifeBadgeSvg from '@/assets/home/fork-knife-badge.svg'
import locationPinSvg from '@/assets/home/location-pin.svg'
import menuIconSvg from '@/assets/home/menu-icon.svg'
import navDealsSvg from '@/assets/home/nav-deals.svg'
import navHomeSvg from '@/assets/home/nav-home.svg'
import navProfileSvg from '@/assets/home/nav-profile.svg'
import notificationBellSvg from '@/assets/home/notification-bell.svg'
import notificationDotSvg from '@/assets/home/notification-dot.svg'
import step1Img from '@/assets/home/step-1.webp'
import step2Img from '@/assets/home/step-2.webp'
import step3Img from '@/assets/home/step-3.webp'
import step4Img from '@/assets/home/step-4.webp'
import stepLineTealSvg from '@/assets/home/step-line-teal.svg'
import stepLineYellowSvg from '@/assets/home/step-line-yellow.svg'
import swiggyImg from '@/assets/home/swiggy.webp'
import zomatoImg from '@/assets/home/zomato.webp'
import { useAuth } from '@/features/auth/AuthContext'

const PLATFORMS = [
  { id: 'swiggy', name: 'Swiggy Dineout', logo: swiggyImg },
  { id: 'district', name: 'District', logo: districtImg },
  { id: 'easydiner', name: 'Easydiner', logo: easydinerImg },
  { id: 'zomato', name: 'Zomato Dineout', logo: zomatoImg },
]

const STEPS = [
  {
    number: '01',
    title: 'Open deals page & select place',
    description: 'Search places by your chose.',
    image: step1Img,
    imageAlt: 'Phone map showing nearby restaurant deal pins',
    borderClass: 'border-[#c2e74a]',
    numberColorClass: 'text-[#01c0b2]',
    lineSvg: stepLineTealSvg,
    textWidthClass: 'max-w-[116px] lg:max-w-none',
  },
  {
    number: '02',
    title: 'Compare deal prices across apps',
    description: 'We check platforms for the best deal.',
    image: step2Img,
    imageAlt: 'Multiple dining deal app icons and discount tag',
    borderClass: 'border-[#46e5c0]',
    numberColorClass: 'text-[#edb204]',
    lineSvg: stepLineYellowSvg,
    textWidthClass: 'max-w-[116px] lg:max-w-none',
  },
  {
    number: '03',
    title: 'Choose time, people and book',
    description: 'Select guests, dates, time.',
    image: step3Img,
    imageAlt: 'Calendar and guest selector illustration',
    borderClass: 'border-[#46e5c0]',
    numberColorClass: 'text-[#01c0b2]',
    lineSvg: stepLineTealSvg,
    textWidthClass: 'max-w-[116px] lg:max-w-none',
  },
  {
    number: '04',
    title: 'Payment Redirected',
    description: 'Pay securely on Official platform.',
    image: step4Img,
    imageAlt: 'Protected payment card and security shield',
    borderClass: 'border-[#c2e74a]',
    numberColorClass: 'text-[#edb204]',
    lineSvg: stepLineYellowSvg,
    textWidthClass: 'max-w-[116px] lg:max-w-none',
  },
]

const FOCUS_RING_LIGHT =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2'
const FOCUS_RING_DARK =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f3f88f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#074d3a]'

function LocationPill({ className = '' }) {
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

function NotificationButton() {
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

function FoodHeroCard({ className = '' }) {
  return (
    <div className={`relative ${className}`}>
      <img
        src={foodHeroImg}
        alt="Plated grilled dish with roasted vegetables"
        width={1024}
        height={624}
        fetchPriority="high"
        className="block h-auto w-full rounded-2xl object-cover drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] lg:rounded-3xl"
      />
      <div className="pointer-events-none absolute -top-3 left-1 flex rotate-[9.2deg] items-center gap-1.5 rounded-[24px] bg-white px-2.5 py-1.5 shadow-[0_4px_12px_rgba(0,0,0,0.12)] lg:top-3 lg:-left-4 lg:gap-2.5 lg:px-4 lg:py-2.5">
        <img
          src={forkKnifeBadgeSvg}
          alt=""
          width={30}
          height={31}
          aria-hidden="true"
          className="h-[26px] w-[25px] shrink-0 lg:h-9 lg:w-[34px]"
        />
        <div className="font-poppins text-[10px] leading-[12px] font-semibold tracking-[-0.1px] text-black lg:text-[13px] lg:leading-[16px]">
          <p>Good Food</p>
          <p>Better Deals</p>
        </div>
      </div>
    </div>
  )
}

function ProfileMenu({ open, onClose, email, isAdmin, onSignOut, placementClass }) {
  if (!open) return null

  return (
    <div
      role="menu"
      aria-label="Account menu"
      className={`z-50 w-64 rounded-2xl border border-black/10 bg-white p-3.5 text-left shadow-[0_12px_32px_rgba(0,0,0,0.16)] ${placementClass}`}
    >
      <div className="border-b border-black/8 pb-2.5">
        <p className="font-manrope text-[11px] font-bold tracking-wider text-muted uppercase">
          Signed in as
        </p>
        <p className="mt-0.5 truncate font-manrope text-xs font-bold text-[#1a1a1a]">{email}</p>
      </div>

      <div className="mt-2.5 flex flex-col gap-1.5">
        {isAdmin && (
          <Link
            to="/admin"
            role="menuitem"
            onClick={onClose}
            className={`flex w-full items-center justify-between rounded-xl bg-brand-gradient px-3.5 py-2 font-poppins text-xs font-bold text-white transition hover:brightness-105 ${FOCUS_RING_LIGHT}`}
          >
            <span>Admin Dashboard</span>
            <span aria-hidden="true">→</span>
          </Link>
        )}
        <button
          type="button"
          role="menuitem"
          onClick={() => {
            onClose()
            onSignOut()
          }}
          className={`w-full rounded-xl border border-black/10 bg-[#f8f8f4] px-3.5 py-2 text-left font-manrope text-xs font-bold text-[#1a1a1a] transition hover:bg-black/5 ${FOCUS_RING_LIGHT}`}
        >
          Sign out
        </button>
      </div>
    </div>
  )
}

function HomeScreen() {
  const { user, profile, signOut } = useAuth()
  const [menuAnchor, setMenuAnchor] = useState(null)
  const menuContainerRef = useRef(null)

  const displayEmail = profile?.email || user?.email || 'User'
  const isAdmin = profile?.role === 'admin'

  useEffect(() => {
    if (!menuAnchor) return undefined

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuAnchor(null)
      }
    }

    function handlePointerDown(event) {
      if (menuContainerRef.current && !menuContainerRef.current.contains(event.target)) {
        setMenuAnchor(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [menuAnchor])

  function toggleMenu(anchor) {
    setMenuAnchor((prev) => (prev === anchor ? null : anchor))
  }

  return (
    <div
      ref={menuContainerRef}
      className="relative min-h-dvh w-full overflow-x-hidden bg-[#f4fbf8] lg:bg-[linear-gradient(125deg,#e5faf3_0%,#ffffff_50%,#fdfae2_100%)]"
    >
      {/* Mobile subtle mint-to-yellow background matching Figma */}
      <img
        src={bgImg}
        alt=""
        width={412}
        height={1003}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-top lg:hidden"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-4 pt-5 pb-32 sm:px-6 lg:px-8 lg:pt-7 lg:pb-14">
        {/* Mobile Header (<1024px) */}
        <header className="relative flex items-center justify-between gap-2 lg:hidden">
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              type="button"
              aria-label="Open account menu"
              aria-expanded={menuAnchor === 'mobile-top'}
              aria-haspopup="menu"
              onClick={() => toggleMenu('mobile-top')}
              className={`flex size-[42px] shrink-0 items-center justify-center rounded-full transition hover:brightness-95 ${FOCUS_RING_LIGHT}`}
            >
              <img
                src={menuIconSvg}
                alt=""
                width={42}
                height={42}
                aria-hidden="true"
                className="size-[42px]"
              />
            </button>
            <LocationPill className="min-w-0" />
          </div>
          <NotificationButton />

          <ProfileMenu
            open={menuAnchor === 'mobile-top'}
            onClose={() => setMenuAnchor(null)}
            email={displayEmail}
            isAdmin={isAdmin}
            onSignOut={signOut}
            placementClass="absolute top-13 left-0"
          />
        </header>

        {/* Desktop Header (>=1024px) */}
        <header className="relative hidden items-center justify-between gap-4 lg:flex">
          <div className="flex items-center gap-5">
            <span className="bg-brand-gradient bg-clip-text font-poppins text-2xl font-bold tracking-tight text-transparent">
              NoCapDeals
            </span>
            <LocationPill />
          </div>

          <nav
            aria-label="Primary navigation"
            className="relative flex items-center gap-2 rounded-full border border-white bg-[#074d3a] p-1.5 shadow-[inset_0_0_12px_rgba(37,204,156,0.55)]"
          >
            <button
              type="button"
              aria-current="page"
              className={`flex items-center gap-2 rounded-full border border-white bg-linear-to-l from-[#b5f4b1] via-[#f5f78b] to-[#f5f78b] px-5 py-2 font-manrope text-xs font-extrabold text-[#064129] shadow-[inset_0_-3px_15px_rgba(2,149,141,0.55)] ${FOCUS_RING_DARK}`}
            >
              <img
                src={navHomeSvg}
                alt=""
                width={16}
                height={18}
                aria-hidden="true"
                className="h-4 w-3.5"
              />
              <span>HOME</span>
            </button>

            <button
              type="button"
              className={`flex items-center gap-2 rounded-full px-5 py-2 font-manrope text-xs font-extrabold text-white transition hover:bg-white/10 ${FOCUS_RING_DARK}`}
            >
              <img
                src={navDealsSvg}
                alt=""
                width={18}
                height={16}
                aria-hidden="true"
                className="size-4 rotate-[89.72deg]"
              />
              <span>DEALS</span>
            </button>

            <button
              type="button"
              aria-expanded={menuAnchor === 'desktop-nav'}
              aria-haspopup="menu"
              onClick={() => toggleMenu('desktop-nav')}
              className={`flex items-center gap-2 rounded-full px-5 py-2 font-manrope text-xs font-extrabold text-white transition hover:bg-white/10 ${FOCUS_RING_DARK}`}
            >
              <img
                src={navProfileSvg}
                alt=""
                width={16}
                height={16}
                aria-hidden="true"
                className="size-4"
              />
              <span>PROFILE</span>
            </button>

            <ProfileMenu
              open={menuAnchor === 'desktop-nav'}
              onClose={() => setMenuAnchor(null)}
              email={displayEmail}
              isAdmin={isAdmin}
              onSignOut={signOut}
              placementClass="absolute top-14 right-0"
            />
          </nav>

          <NotificationButton />
        </header>

        {/* Main Content */}
        <div className="mt-6 lg:mt-12">
          {/* Hero Section */}
          <section
            aria-label="Compare dining deals"
            className="lg:grid lg:grid-cols-12 lg:items-center lg:gap-10"
          >
            {/* Left column on desktop; stacked on mobile */}
            <div className="lg:col-span-6">
              {/* Mobile Hero Row: Text Left + Food Photo Right */}
              <div className="grid grid-cols-12 items-center gap-2 lg:block">
                <div className="col-span-7">
                  <p className="font-poppins text-[10px] leading-[13px] font-bold tracking-[2px] text-[#586c80] uppercase lg:text-xs lg:tracking-[2.4px]">
                    SAME PLANS. BETTER DEALS.
                  </p>
                  <h1 className="mt-1.5 font-poppins text-[25px] leading-[29px] font-bold tracking-[-0.5px] text-black lg:mt-3 lg:text-[52px] lg:leading-[1.12] lg:tracking-[-1px]">
                    Comparing <span className="text-teal">across</span>
                    <br />
                    These Apps
                  </h1>
                </div>

                <div className="col-span-5 lg:hidden">
                  <FoodHeroCard className="mx-auto max-w-[185px]" />
                </div>
              </div>

              {/* 2x2 Platform Pills (Display Only) */}
              <ul
                aria-label="Supported dining platforms"
                className="mt-5 grid grid-cols-2 gap-2.5 lg:mt-7 lg:gap-3.5"
              >
                {PLATFORMS.map((platform) => (
                  <li
                    key={platform.id}
                    className="flex h-[49px] items-center gap-2.5 rounded-[24.5px] border border-white bg-[#fef5f3] px-3 shadow-[0_2px_6px_rgba(0,0,0,0.03)] lg:h-[54px] lg:px-4"
                  >
                    <img
                      src={platform.logo}
                      alt=""
                      width={31}
                      height={31}
                      aria-hidden="true"
                      className="size-[31px] shrink-0 rounded-full object-cover"
                    />
                    <span className="truncate font-poppins text-[13px] leading-tight font-medium tracking-[-0.4px] text-black sm:text-[15px]">
                      {platform.name}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Dark Green CTA Banner */}
              <div className="mt-4 flex min-h-[84px] items-center justify-between gap-3 rounded-[20px] bg-linear-to-r from-[#0d4231] to-[#104633] px-5 py-3.5 shadow-[0_4px_10px_rgba(0,0,0,0.26)] lg:mt-6 lg:px-6 lg:py-5">
                <div className="min-w-0">
                  <p className="font-poppins text-[10px] leading-[13px] font-bold tracking-[2px] text-white uppercase lg:text-[11px]">
                    READY TO FIND DEALS?
                  </p>
                  <p className="mt-0.5 bg-linear-to-r from-white via-[#a9eec2] to-[#9ae36f] bg-clip-text font-poppins text-[20px] leading-tight font-bold tracking-[-0.6px] text-transparent lg:text-[24px]">
                    Let&apos;s Get Started
                  </p>
                  <p className="mt-0.5 font-poppins text-[11px] leading-[14px] font-semibold tracking-[-0.2px] text-white lg:text-xs">
                    Best deals near you
                  </p>
                </div>

                <button
                  type="button"
                  className={`inline-flex h-[34px] shrink-0 items-center gap-2 rounded-[21.5px] bg-[#f3f88f] px-3.5 font-poppins text-[13px] font-bold tracking-[-0.28px] text-black transition hover:brightness-95 active:scale-[0.98] sm:px-4 sm:text-[14px] lg:h-10 lg:px-5 ${FOCUS_RING_DARK}`}
                >
                  <span>Explore Deals</span>
                  <img
                    src={arrowRightSvg}
                    alt=""
                    width={14}
                    height={15}
                    aria-hidden="true"
                    className="size-3.5 rotate-180"
                  />
                </button>
              </div>
            </div>

            {/* Right column on desktop */}
            <div className="hidden lg:col-span-6 lg:block">
              <FoodHeroCard className="mx-auto max-w-[540px]" />
            </div>
          </section>

          {/* Subtle Section Divider (Mobile) */}
          <div
            className="my-5 h-px w-full bg-linear-to-r from-transparent via-black/10 to-transparent lg:hidden"
            aria-hidden="true"
          />

          {/* How It Works Section */}
          <section aria-label="How it works" className="lg:mt-16">
            <p className="font-poppins text-[10px] leading-[13px] font-bold tracking-[2px] text-[#586c80] uppercase lg:text-xs lg:tracking-[2.4px]">
              HOW IT WORKS
            </p>
            <h2 className="mt-1 font-poppins text-[25px] leading-[29px] font-bold tracking-[-0.5px] text-black lg:mt-2 lg:text-[34px] lg:leading-tight">
              In just{' '}
              <span className="bg-linear-to-r from-[#0ecfc0] via-[#8bcc55] to-[#f7c400] bg-clip-text text-transparent">
                4 steps
              </span>{' '}
              get best deal
            </h2>

            <div className="mt-4 grid grid-cols-2 gap-2.5 lg:mt-7 lg:grid-cols-4 lg:gap-5">
              {STEPS.map((step) => (
                <article
                  key={step.number}
                  className={`relative flex min-h-[139px] flex-col justify-start overflow-hidden rounded-[20px] border bg-white p-3.5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] lg:min-h-0 lg:p-5 ${step.borderClass}`}
                >
                  {/* Mobile: background artwork matching Figma; Desktop: artwork on top */}
                  <img
                    src={step.image}
                    alt={step.imageAlt}
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover lg:static lg:mb-4 lg:h-36 lg:w-full lg:rounded-xl lg:object-cover"
                  />

                  <div className={`relative z-10 flex flex-col gap-1.5 ${step.textWidthClass}`}>
                    <div className="inline-flex flex-col items-start">
                      <span
                        className={`font-poppins text-[20px] leading-[26px] font-bold tracking-[-0.4px] lg:text-[22px] ${step.numberColorClass}`}
                      >
                        {step.number}
                      </span>
                      <img
                        src={step.lineSvg}
                        alt=""
                        width={16}
                        height={2}
                        aria-hidden="true"
                        className="mt-0.5 h-[2px] w-4"
                      />
                    </div>
                    <h3 className="font-poppins text-[14px] leading-[16px] font-semibold tracking-[-0.3px] text-black sm:text-[15px] lg:text-[16px] lg:leading-[20px]">
                      {step.title}
                    </h3>
                    <p className="font-poppins text-[10px] leading-[12px] font-semibold tracking-[-0.2px] text-[#586c80] lg:text-[12px] lg:leading-[16px]">
                      {step.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Mobile Fixed Bottom Navigation (<1024px) */}
      <nav
        aria-label="Mobile bottom navigation"
        className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-26px)] max-w-[386px] -translate-x-1/2 lg:hidden"
      >
        <ProfileMenu
          open={menuAnchor === 'mobile-bottom'}
          onClose={() => setMenuAnchor(null)}
          email={displayEmail}
          isAdmin={isAdmin}
          onSignOut={signOut}
          placementClass="absolute right-0 bottom-22"
        />

        <div className="flex h-[77px] items-center justify-between rounded-[35.5px] border border-white bg-[#074d3a] px-3 shadow-[inset_0_0_12px_#25cc9c]">
          <button
            type="button"
            aria-current="page"
            className={`flex h-[57px] w-[116px] flex-col items-center justify-center gap-0.5 rounded-[27.5px] border border-white bg-linear-to-l from-[#b5f4b1] via-[#f5f78b] to-[#f5f78b] text-[#064129] shadow-[inset_0_-3px_15px_rgba(2,149,141,0.6)] ${FOCUS_RING_DARK}`}
          >
            <img
              src={navHomeSvg}
              alt=""
              width={18}
              height={20}
              aria-hidden="true"
              className="h-5 w-[18px]"
            />
            <span className="font-manrope text-[12px] leading-none font-extrabold">HOME</span>
          </button>

          <button
            type="button"
            className={`flex h-[57px] flex-1 flex-col items-center justify-center gap-0.5 rounded-[27.5px] text-white transition hover:bg-white/10 ${FOCUS_RING_DARK}`}
          >
            <img
              src={navDealsSvg}
              alt=""
              width={21}
              height={19}
              aria-hidden="true"
              className="h-[19px] w-[21px] rotate-[89.72deg]"
            />
            <span className="font-manrope text-[12px] leading-none font-extrabold">DEALS</span>
          </button>

          <button
            type="button"
            aria-expanded={menuAnchor === 'mobile-bottom'}
            aria-haspopup="menu"
            onClick={() => toggleMenu('mobile-bottom')}
            className={`flex h-[57px] flex-1 flex-col items-center justify-center gap-0.5 rounded-[27.5px] text-white transition hover:bg-white/10 ${FOCUS_RING_DARK}`}
          >
            <img
              src={navProfileSvg}
              alt=""
              width={20}
              height={20}
              aria-hidden="true"
              className="size-5"
            />
            <span className="font-manrope text-[12px] leading-none font-extrabold">PROFILE</span>
          </button>
        </div>
      </nav>
    </div>
  )
}

export default HomeScreen
