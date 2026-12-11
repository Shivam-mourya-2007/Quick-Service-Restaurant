import { createBrowserRouter } from 'react-router-dom'
import NotFound from '@/app/NotFound'
import AppShell from '@/components/layout/AppShell'
import LoginScreen from '@/features/auth/LoginScreen'
import OnboardingScreen from '@/features/onboarding/OnboardingScreen'
import SplashScreen from '@/features/onboarding/SplashScreen'

export const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <AppShell>
        <SplashScreen />
      </AppShell>
    ),
  },
  {
    path: '/onboarding',
    element: (
      <AppShell>
        <OnboardingScreen />
      </AppShell>
    ),
  },
  {
    path: '/login',
    element: (
      <AppShell>
        <LoginScreen />
      </AppShell>
    ),
  },
  {
    path: '*',
    element: (
      <AppShell>
        <NotFound />
      </AppShell>
    ),
  },
])
