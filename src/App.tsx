import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AuthProvider } from './contexts/AuthContext'
import { I18nProvider } from './contexts/I18nContext'
import { NotificationProvider } from './contexts/NotificationContext'
import { ProtectedRoute } from './components/ProtectedRoute'
import Navbar from './components/Navbar'
import ConnectivityBanner from './components/ConnectivityBanner'
import ErrorBoundary from './components/ErrorBoundary'
import AIChatbot from './components/AIChatbot'
import StarField from './components/StarField'

// Lazy-loaded page components
const HomePage = lazy(() => import('./pages/HomePage'))
const CarDetailPage = lazy(() => import('./pages/CarDetailPage'))
const LoginPage = lazy(() => import('./pages/LoginPage'))
const RegisterPage = lazy(() => import('./pages/RegisterPage'))
const BookingConfirmationPage = lazy(() => import('./pages/BookingConfirmationPage'))
const PaymentPage = lazy(() => import('./pages/PaymentPage'))
const UserDashboardPage = lazy(() => import('./pages/UserDashboardPage'))
const ProfilePage = lazy(() => import('./pages/ProfilePage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

// Admin pages
const AdminLayout = lazy(() => import('./components/AdminLayout'))
const AdminDashboardPage = lazy(() => import('./pages/admin/AdminDashboardPage'))
const AdminCarsPage = lazy(() => import('./pages/admin/AdminCarsPage'))
const AdminCarFormPage = lazy(() => import('./pages/admin/AdminCarFormPage'))
const AdminUsersPage = lazy(() => import('./pages/admin/AdminUsersPage'))
const AdminReservationsPage = lazy(() => import('./pages/admin/AdminReservationsPage'))
const AddLuxuryCarsPage = lazy(() => import('./pages/admin/AddLuxuryCarsPage'))

const queryClient = new QueryClient()

export default function App() {
  return (
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <I18nProvider>
            <NotificationProvider>
              <Suspense fallback={null}>
                <div className="min-h-screen bg-[#020818] text-white overflow-x-hidden">
                  {/* Animated Star Field Background */}
                  <StarField />
                  
                  {/* Enhanced Background Orbs */}
                  <div className="bg-orb orb-1"></div>
                  <div className="bg-orb orb-2"></div>
                  <div className="bg-orb orb-3"></div>
                  
                  {/* Page Content */}
                  <div className="page-content">
                    <ConnectivityBanner />
                    <Navbar />
                    <ErrorBoundary>
                      <Routes>
                      {/* Public routes */}
                      <Route path="/" element={<HomePage />} />
                      <Route path="/cars/:id" element={<CarDetailPage />} />
                      <Route path="/login" element={<LoginPage />} />
                      <Route path="/register" element={<RegisterPage />} />

                      {/* Protected user routes */}
                      <Route
                        path="/booking-confirmation/:id"
                        element={
                          <ProtectedRoute role="user">
                            <BookingConfirmationPage />
                          </ProtectedRoute>
                        }
                      />
                      <Route
                        path="/payment/:id"
                        element={
                          <ProtectedRoute role="user">
                            <PaymentPage />
                          </ProtectedRoute>
                        }
                      />
                      <Route
                        path="/dashboard"
                        element={
                          <ProtectedRoute role="user">
                            <UserDashboardPage />
                          </ProtectedRoute>
                        }
                      />
                      <Route
                        path="/profile"
                        element={
                          <ProtectedRoute role="user">
                            <ProfilePage />
                          </ProtectedRoute>
                        }
                      />

                      {/* Protected admin routes */}
                      <Route
                        path="/admin"
                        element={
                          <ProtectedRoute role="admin">
                            <AdminLayout />
                          </ProtectedRoute>
                        }
                      >
                        <Route index element={<Navigate to="/admin/dashboard" replace />} />
                        <Route path="dashboard" element={<AdminDashboardPage />} />
                        <Route path="cars" element={<AdminCarsPage />} />
                        <Route path="cars/new" element={<AdminCarFormPage />} />
                        <Route path="cars/:id/edit" element={<AdminCarFormPage />} />
                        <Route path="add-luxury-cars" element={<AddLuxuryCarsPage />} />
                        <Route path="users" element={<AdminUsersPage />} />
                        <Route path="reservations" element={<AdminReservationsPage />} />
                      </Route>

                      {/* Catch-all */}
                      <Route path="*" element={<NotFoundPage />} />
                    </Routes>
                    </ErrorBoundary>
                    <AIChatbot />
                  </div>
                </div>
              </Suspense>
            </NotificationProvider>
          </I18nProvider>
        </AuthProvider>
      </QueryClientProvider>
    </BrowserRouter>
  )
}
