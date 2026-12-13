import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { clearBookingStorage } from '@/lib/bookingStorage'
import { supabase } from '@/lib/supabase'
import { AuthContext } from './AuthContext'

async function fetchProfileRow(userId) {
  const { data, error } = await supabase
    .from('profiles')
    .select('id, email, full_name, role, created_at')
    .eq('id', userId)
    .single()

  if (error) {
    return null
  }
  return data
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const requestIdRef = useRef(0)
  const userIdRef = useRef(null)
  const profileLoadedRef = useRef(false)

  useEffect(() => {
    let active = true

    async function syncSessionAndProfile(nextSession) {
      if (!active) return

      setSession(nextSession)

      const nextUserId = nextSession?.user?.id ?? null
      if (!nextUserId) {
        userIdRef.current = null
        profileLoadedRef.current = false
        requestIdRef.current += 1
        setProfile(null)
        setLoading(false)
        return
      }

      if (nextUserId === userIdRef.current && profileLoadedRef.current) {
        return
      }

      const requestId = ++requestIdRef.current
      if (nextUserId !== userIdRef.current) {
        setLoading(true)
        setProfile(null)
        profileLoadedRef.current = false
      }
      userIdRef.current = nextUserId

      const prof = await fetchProfileRow(nextUserId)
      if (!active || requestId !== requestIdRef.current) return

      setProfile(prof)
      profileLoadedRef.current = Boolean(prof)
      setLoading(false)
    }

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, nextSession) => {
      if (event === 'SIGNED_OUT') {
        clearBookingStorage()
      }
      syncSessionAndProfile(nextSession)
    })

    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [])

  const signOut = useCallback(async () => {
    requestIdRef.current += 1
    userIdRef.current = null
    profileLoadedRef.current = false
    clearBookingStorage()
    await supabase.auth.signOut()
    setSession(null)
    setProfile(null)
    setLoading(false)
  }, [])

  const value = useMemo(
    () => ({
      session,
      user: session?.user ?? null,
      profile,
      loading,
      signOut,
    }),
    [session, profile, loading, signOut],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
