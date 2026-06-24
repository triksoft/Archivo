import type { RouteObject } from 'react-router-dom'
import { Navigate } from 'react-router-dom'
import { AppLayout, DashboardLayout } from '../components/layout'
import {
  Appliances,
  Dashboard,
  Home,
  Login,
  Register,
} from '../pages'
import { ProtectedRoute } from '../components/auth/ProtectedRoute'
import Landing from '../pages/Landing'

import { ApplianceDetails } from '../pages/ApplianceDetails'
import Settings from '../pages/Settings'

export const routes: RouteObject[] = [
  {
  path: '/',
  element: <Landing />,
},

  { path: '/login', element: <Login /> },
  { path: '/register', element: <Register /> },

  {
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      { path: '/dashboard', element: <Dashboard /> },
      { path: '/appliances', element: <Appliances /> },
      { path: '/appliances/:id', element: <ApplianceDetails /> },
      { path: '/settings', element: <Settings /> },
    ],
  },
]