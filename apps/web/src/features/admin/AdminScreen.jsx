import { Link } from 'react-router-dom'
import { useAuth } from '@/features/auth/AuthContext'

function AdminScreen() {
  const { profile, signOut } = useAuth()

  return (
    <section
      className="flex min-h-dvh w-full flex-1 flex-col items-center justify-center bg-[#f8f8f4] px-6 text-center md:bg-desktop-glow"
      aria-label="Admin"
    >
      <p className="font-manrope text-xs font-bold tracking-[0.3em] text-teal uppercase">
        Admin Console
      </p>
      <h1 className="mt-2 font-poppins text-3xl font-bold text-[#1a1a1a]">
        Admin Dashboard Placeholder
      </h1>
      <p className="mt-2 font-manrope text-sm font-bold text-muted">
        Signed in as {profile?.email} (role: {profile?.role})
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/home"
          className="rounded-full border border-black/15 bg-white px-5 py-2.5 font-manrope text-sm font-bold text-[#1a1a1a] transition hover:bg-black/5"
        >
          Back to Home
        </Link>
        <button
          type="button"
          onClick={signOut}
          className="rounded-full bg-brand-gradient px-5 py-2.5 font-poppins text-sm font-bold text-white shadow-sm transition hover:brightness-105"
        >
          Sign out
        </button>
      </div>
    </section>
  )
}

export default AdminScreen
