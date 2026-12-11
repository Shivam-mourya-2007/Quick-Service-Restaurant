/*
 * Fluid, mobile-first layout wrapper for NoCapDeals screens.
 * - Default (fluid): full-bleed 100% width and 100dvh.
 * - variant="full": centers content inside a 1200px max-width container at >= 768px.
 */

function AppShell({ variant = 'fluid', children }) {
  const isFull = variant === 'full'

  return (
    <div className="flex min-h-dvh w-full flex-col pt-[env(safe-area-inset-top)] pr-[env(safe-area-inset-right)] pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)]">
      <main
        className={`flex w-full flex-1 flex-col ${
          isFull ? 'mx-auto max-w-[var(--spacing-content-max)] px-[clamp(16px,4vw,32px)]' : ''
        }`}
      >
        {children}
      </main>
    </div>
  )
}

export default AppShell
