import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from './AuthContext'

function AdminRoute() {
  const { session, profile, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <div className="flex min-h-dvh w-full flex-1 items-center justify-center bg-[#f8f8f4] md:bg-desktop-glow">
        <p className="font-manrope text-sm font-bold text-muted">Loading...</p>
      </div>
    )
  }

  if (!session) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  if (profile?.role !== 'admin') {
    return <Navigate to="/home" replace />
  }

  return <Outlet />
}

export default AdminRoute
