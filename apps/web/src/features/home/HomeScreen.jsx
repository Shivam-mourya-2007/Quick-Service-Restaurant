import { Link } from 'react-router-dom'
import { useAuth } from '@/features/auth/AuthContext'

function HomeScreen() {
  const { user, profile, signOut } = useAuth()

  return (
    <section
      className="flex min-h-dvh w-full flex-1 flex-col items-center justify-center bg-[#f8f8f4] px-6 text-center md:bg-desktop-glow"
      aria-label="Home"
    >
      <p className="font-manrope text-xs font-bold tracking-[0.3em] text-muted uppercase">
        NoCapDeals
      </p>
      <h1 className="mt-2 font-poppins text-3xl font-bold text-[#1a1a1a]">
        Deals Home{' '}
        <span className="bg-brand-gradient bg-clip-text text-transparent">Placeholder</span>
      </h1>
      <p className="mt-2 font-manrope text-sm font-bold text-muted">
        Signed in as {profile?.email || user?.email || 'User'} ({profile?.role || 'user'})
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        {profile?.role === 'admin' && (
          <Link
            to="/admin"
            className="rounded-full bg-brand-gradient px-5 py-2.5 font-poppins text-sm font-bold text-white shadow-sm transition hover:brightness-105"
          >
            Admin Dashboard
          </Link>
        )}
        <button
          type="button"
          onClick={signOut}
          className="rounded-full border border-black/15 bg-white px-5 py-2.5 font-manrope text-sm font-bold text-[#1a1a1a] transition hover:bg-black/5"
        >
          Sign out
        </button>
      </div>
    </section>
  )
}

export default HomeScreen
