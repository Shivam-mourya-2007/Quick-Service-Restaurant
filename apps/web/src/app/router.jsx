import { createBrowserRouter } from 'react-router-dom'
import NotFound from '@/app/NotFound'
import AppShell from '@/components/layout/AppShell'
import AdminScreen from '@/features/admin/AdminScreen'
import AdminRoute from '@/features/auth/AdminRoute'
import LoginScreen from '@/features/auth/LoginScreen'
import ProtectedRoute from '@/features/auth/ProtectedRoute'
import BookScreen from '@/features/booking/BookScreen'
import CompareScreen from '@/features/booking/CompareScreen'
import ConfirmedScreen from '@/features/booking/ConfirmedScreen'
import ReviewScreen from '@/features/booking/ReviewScreen'
import DealsScreen from '@/features/deals/DealsScreen'
import MapScreen from '@/features/deals/MapScreen'
import HomeScreen from '@/features/home/HomeScreen'
import LinkCardsScreen from '@/features/onboarding/LinkCardsScreen'
import LocationScreen from '@/features/onboarding/LocationScreen'
import OnboardingScreen from '@/features/onboarding/OnboardingScreen'
import SplashScreen from '@/features/onboarding/SplashScreen'
import PlaceScreen from '@/features/places/PlaceScreen'
import ProfileScreen from '@/features/profile/ProfileScreen'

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
        path: '/deals',
        element: (
          <AppShell>
            <DealsScreen />
          </AppShell>
        ),
      },
      {
        path: '/map',
        element: (
          <AppShell>
            <MapScreen />
          </AppShell>
        ),
      },
      {
        path: '/place/:id',
        element: (
          <AppShell>
            <PlaceScreen />
          </AppShell>
        ),
      },
      {
        path: '/place/:id/compare',
        element: (
          <AppShell>
            <CompareScreen />
          </AppShell>
        ),
      },
      {
        path: '/place/:id/book',
        element: (
          <AppShell>
            <BookScreen />
          </AppShell>
        ),
      },
      {
        path: '/place/:id/review',
        element: (
          <AppShell>
            <ReviewScreen />
          </AppShell>
        ),
      },
      {
        path: '/booking/confirmed',
        element: (
          <AppShell>
            <ConfirmedScreen />
          </AppShell>
        ),
      },
      {
        path: '/profile',
        element: (
          <AppShell>
            <ProfileScreen />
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
            <LocationScreen />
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
