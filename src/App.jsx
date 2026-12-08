import React, { Suspense, lazy } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Box } from '@mui/material'
import Layout from './components/Layout'
import LoadingSpinner from './components/LoadingSpinner'
import { AuthContextProvider } from './context/AuthContext'
import { EventContextProvider } from './context/EventContext'
import { useAuth } from './context/AuthContext'

// Lazy load page components for code splitting
const Home = lazy(() => import('./pages/Home'))
const AllEvents = lazy(() => import('./pages/AllEvents'))
const EventDetails = lazy(() => import('./pages/EventDetails'))
const StudentDashboard = lazy(() => import('./pages/StudentDashboard'))
const MyRegistrations = lazy(() => import('./pages/MyRegistrations'))
const StudentRegistration = lazy(() => import('./pages/StudentRegistration'))
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'))
const AddEditEvent = lazy(() => import('./pages/AddEditEvent'))
const Login = lazy(() => import('./pages/Login'))
const Register = lazy(() => import('./pages/Register'))
const NotFound = lazy(() => import('./pages/NotFound'))

// Protected route wrapper
function RequireAuth({ children, allowedRoles = [] }) {
  const { user, loading, isAuthenticated } = useAuth()

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh' }}>
        <LoadingSpinner size={40} message="Checking authentication..." />
      </Box>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: window.location.pathname }} />
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(user?.role)) {
    return <Navigate to="/" replace />
  }

  return children
}

function App() {
  return (
    <AuthContextProvider>
      <EventContextProvider>
        <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Suspense fallback={<LoadingSpinner fullScreen />}>
            <Routes>
              {/* Public routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Protected layout routes */}
              <Route element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="events" element={<AllEvents />} />
                <Route path="events/:id" element={<EventDetails />} />
                <Route path="register/:eventId" element={<StudentRegistration />} />

                {/* Protected student routes */}
                <Route
                  path="dashboard"
                  element={
                    <RequireAuth allowedRoles={['student']}>
                      <StudentDashboard />
                    </RequireAuth>
                  }
                />
                <Route
                  path="my-registrations"
                  element={
                    <RequireAuth allowedRoles={['student']}>
                      <MyRegistrations />
                    </RequireAuth>
                  }
                />

                {/* Protected admin routes */}
                <Route
                  path="admin"
                  element={
                    <RequireAuth allowedRoles={['admin']}>
                      <AdminDashboard />
                    </RequireAuth>
                  }
                />
                <Route
                  path="admin/events/new"
                  element={
                    <RequireAuth allowedRoles={['admin']}>
                      <AddEditEvent />
                    </RequireAuth>
                  }
                />
                <Route
                  path="admin/events/edit/:id"
                  element={
                    <RequireAuth allowedRoles={['admin']}>
                      <AddEditEvent />
                    </RequireAuth>
                  }
                />
              </Route>

              {/* 404 */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </Box>
      </EventContextProvider>
    </AuthContextProvider>
  )
}

export default App