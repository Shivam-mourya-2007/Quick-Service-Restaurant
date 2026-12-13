import { useCallback, useEffect, useRef, useState } from 'react'
import { SPLASH_HOLD_MS, SPLASH_SAFETY_TIMEOUT_MS } from '@/lib/constants'

function preloadAndDecode(src) {
  return new Promise((resolve) => {
    const img = new Image()
    img.src = src
    if (typeof img.decode === 'function') {
      img.decode().then(resolve).catch(resolve)
    } else {
      img.onload = resolve
      img.onerror = resolve
    }
  })
}

export function useSplashReady(imageSources, onComplete, canComplete = true) {
  const [imagesReady, setImagesReady] = useState(false)
  const [animationDone, setAnimationDone] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  const onCompleteRef = useRef(onComplete)

  useEffect(() => {
    onCompleteRef.current = onComplete
  }, [onComplete])

  const hasNavigatedRef = useRef(false)

  const triggerNavigation = useCallback(() => {
    if (hasNavigatedRef.current) return
    hasNavigatedRef.current = true
    onCompleteRef.current()
  }, [])

  // Preload & decode all critical splash images
  useEffect(() => {
    let cancelled = false

    Promise.all(imageSources.map(preloadAndDecode)).then(() => {
      if (!cancelled) {
        setImagesReady(true)
      }
    })

    return () => {
      cancelled = true
    }
  }, [imageSources])

  // Wait SPLASH_HOLD_MS after images are decoded, fade-in animation finishes, and canComplete is true
  useEffect(() => {
    if (!imagesReady || !animationDone || !canComplete) return undefined

    const holdTimer = setTimeout(triggerNavigation, SPLASH_HOLD_MS)
    return () => clearTimeout(holdTimer)
  }, [imagesReady, animationDone, canComplete, triggerNavigation])

  // Safety net so the user is never stuck if images or animation fail
  useEffect(() => {
    const safetyTimer = setTimeout(triggerNavigation, SPLASH_SAFETY_TIMEOUT_MS)
    return () => clearTimeout(safetyTimer)
  }, [triggerNavigation])

  const handleAnimationEnd = useCallback((event) => {
    if (event.target === event.currentTarget) {
      setAnimationDone(true)
    }
  }, [])

  return { handleAnimationEnd }
}
