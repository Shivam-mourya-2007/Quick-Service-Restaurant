import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section
      className="flex min-h-dvh w-full flex-1 flex-col items-center justify-center bg-[#f8f8f4] px-6 text-center"
      aria-label="Page not found"
    >
      <p className="font-manrope text-xs font-bold tracking-[0.3em] text-muted uppercase">
        NoCapDeals
      </p>
      <h1 className="mt-2 bg-brand-gradient bg-clip-text font-poppins text-6xl font-bold text-transparent">
        404
      </h1>
      <p className="mt-3 max-w-xs font-manrope text-[15px] font-bold text-muted">
        We couldn&apos;t find that page.
      </p>
      <Link
        to="/onboarding"
        className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-brand-gradient px-7 font-poppins text-base font-bold text-white shadow-[0_4px_9.5px_rgba(0,0,0,0.22)] transition hover:brightness-105"
      >
        Back to Onboarding
      </Link>
    </section>
  )
}

export default NotFound
