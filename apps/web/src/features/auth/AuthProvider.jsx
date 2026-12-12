import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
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

  useEffect(() => {
    let active = true

    async function syncSessionAndProfile(nextSession) {
      const requestId = ++requestIdRef.current
      if (!active) return

      setSession(nextSession)

      if (!nextSession?.user?.id) {
        setProfile(null)
        setLoading(false)
        return
      }

      setLoading(true)
      const prof = await fetchProfileRow(nextSession.user.id)
      if (!active || requestId !== requestIdRef.current) return

      setProfile(prof)
      setLoading(false)
    }

    supabase.auth.getSession().then(({ data: { session: initialSession } }) => {
      syncSessionAndProfile(initialSession)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      syncSessionAndProfile(nextSession)
    })

    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [])

  const signOut = useCallback(async () => {
    requestIdRef.current += 1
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
