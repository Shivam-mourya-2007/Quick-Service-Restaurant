import { createBrowserRouter } from 'react-router-dom'
import NotFound from '@/app/NotFound'
import AppShell from '@/components/layout/AppShell'
import AdminScreen from '@/features/admin/AdminScreen'
import AdminRoute from '@/features/auth/AdminRoute'
import LoginScreen from '@/features/auth/LoginScreen'
import ProtectedRoute from '@/features/auth/ProtectedRoute'
import HomeScreen from '@/features/home/HomeScreen'
import LinkCardsScreen from '@/features/onboarding/LinkCardsScreen'
import LocationPlaceholderScreen from '@/features/onboarding/LocationPlaceholderScreen'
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
    element: <ProtectedRoute />,
    children: [
      {
        path: '/home',
        element: (
          <AppShell>
            <HomeScreen />
          </AppShell>
        ),
      },
      {
        path: '/onboarding/cards',
        element: (
          <AppShell>
            <LinkCardsScreen />
          </AppShell>
        ),
      },
      {
        path: '/onboarding/location',
        element: (
          <AppShell>
            <LocationPlaceholderScreen />
          </AppShell>
        ),
      },
    ],
  },
  {
    element: <AdminRoute />,
    children: [
      {
        path: '/admin',
        element: (
          <AppShell>
            <AdminScreen />
          </AppShell>
        ),
      },
    ],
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
