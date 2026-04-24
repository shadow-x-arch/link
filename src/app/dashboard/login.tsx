import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { LoginForm } from '@/components/login-form'
import HotelSelect from '@/pages/HotelSelect'
import { useAuthStore } from '@/store/authStore'
import { roleColors } from '@/lib/roleColors'
import type { AuthUser } from '@/lib/mockAuth'
import type { Role } from '@/lib/data'

export default function LoginPage() {
  const navigate = useNavigate()
  const { role } = useParams<{ role: string }>()
  const { setSystemInitialized, setCurrentUser, setSelectedHotel } = useAuthStore()
  const isAdminSetup = !role

  const [step, setStep] = useState<'auth' | 'hotel'>('auth')

  const handleAuthSuccess = (user: AuthUser) => {
    setCurrentUser(user)
    if (isAdminSetup) {
      setStep('hotel')
    } else {
      navigate(`/dashboard/${role}`, { replace: true })
    }
  }

  const handleHotelSelect = (hotelId: string) => {
    setSelectedHotel(hotelId)
    setSystemInitialized(true)
    navigate('/portal', { replace: true })
  }

  // Step 2 for admin: luxury hotel selection (full page)
  if (isAdminSetup && step === 'hotel') {
    return <HotelSelect onSelect={handleHotelSelect} />
  }

  // Role login: role-color background (Image 1 style)
  if (!isAdminSetup) {
    const color = roleColors[(role as Role)] ?? roleColors.admin
    return (
      <div
        className="min-h-svh flex flex-col items-center justify-center p-6 md:p-10"
        style={{ background: color.accent }}
      >
        <div className="w-full max-w-4xl">
          <LoginForm mode={role as Role} onSuccess={handleAuthSuccess} />
        </div>
      </div>
    )
  }

  // Admin setup: dark blurred background (Image 2 style)
  return (
    <div className="admin-bg min-h-svh flex flex-col items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-md">
        <LoginForm mode="admin-setup" onSuccess={handleAuthSuccess} />
      </div>
    </div>
  )
}
