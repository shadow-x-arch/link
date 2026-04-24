import { BrowserRouter, Routes, Route, Navigate, useParams } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import LoginPage from './app/dashboard/login'
import DashboardPage from './app/dashboard/dashboard'
import RoomStatusPage from './app/dashboard/roomstatus'
import PortalSelect from './pages/PortalSelect'

function RequireInit({ children }: { children: React.ReactNode }) {
  const { isSystemInitialized } = useAuthStore()
  if (!isSystemInitialized) return <Navigate to="/" replace />
  return <>{children}</>
}

function RequireAuth() {
  const { role } = useParams<{ role: string }>()
  const { currentUser } = useAuthStore()
  if (!currentUser) return <Navigate to={`/login/${role}`} replace />
  // Housekeeping & Front Desk see the room status board first
  if (role === 'housekeeping' || role === 'frontdesk') return <RoomStatusPage />
  return <DashboardPage />
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"               element={<LoginPage />} />
        <Route path="/portal"         element={<RequireInit><PortalSelect /></RequireInit>} />
        <Route path="/login/:role"    element={<RequireInit><LoginPage /></RequireInit>} />
        <Route path="/dashboard/:role" element={<RequireInit><RequireAuth /></RequireInit>} />
        <Route path="*"               element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
