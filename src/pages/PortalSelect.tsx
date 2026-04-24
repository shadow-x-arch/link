import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import {
  BedDoubleIcon, ConciergeBellIcon, BarChart3Icon,
  LayoutDashboardIcon, LogOutIcon,
} from 'lucide-react'
import type { Role } from '@/lib/data'

const portals: {
  role: Role
  title: string
  description: string
  icon: React.ElementType
  gradient: string
  accent: string
}[] = [
  {
    role: 'housekeeping',
    title: 'Housekeeping',
    description: 'Manage room cleaning tasks, assignments and daily room status.',
    icon: BedDoubleIcon,
    gradient: 'linear-gradient(135deg, #0060d0 0%, #38a1ff 100%)',
    accent: '#0078ff',
  },
  {
    role: 'frontdesk',
    title: 'Front Desk',
    description: 'Handle check-ins, check-outs and all guest-facing services.',
    icon: ConciergeBellIcon,
    gradient: 'linear-gradient(135deg, #1a7840 0%, #34c274 100%)',
    accent: '#269458',
  },
  {
    role: 'management',
    title: 'Management',
    description: 'Revenue reports, occupancy analytics and team performance.',
    icon: BarChart3Icon,
    gradient: 'linear-gradient(135deg, #052e23 0%, #0d5c47 100%)',
    accent: '#052e23',
  },
  {
    role: 'admin',
    title: 'Admin Dashboard',
    description: 'System-wide administration, users and full configuration.',
    icon: LayoutDashboardIcon,
    gradient: 'linear-gradient(135deg, #0f3d52 0%, #1e7a9a 100%)',
    accent: '#1e5f7a',
  },
]

function PortalCard({
  title, description, icon: Icon, gradient, accent, onClick,
}: {
  title: string; description: string; icon: React.ElementType
  gradient: string; accent: string; onClick: () => void
}) {
  return (
    <div
      onClick={onClick}
      className="relative bg-white rounded-2xl overflow-hidden cursor-pointer select-none"
      style={{
        minHeight: '300px',
        boxShadow: '0 6px 24px rgba(0,0,0,0.12)',
        transition: 'transform 0.18s ease, box-shadow 0.18s ease',
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLDivElement
        el.style.transform = 'translateY(-5px)'
        el.style.boxShadow = '0 20px 50px rgba(0,0,0,0.2)'
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLDivElement
        el.style.transform = ''
        el.style.boxShadow = '0 6px 24px rgba(0,0,0,0.12)'
      }}
    >
      {/* White content — pb keeps text well above the diagonal */}
      <div className="relative z-10 flex flex-col items-center text-center px-7 pt-9 pb-28">
        <div className="mb-4 p-3 rounded-xl bg-gray-50 border border-gray-100">
          <Icon className="size-8 text-gray-600" />
        </div>
        <h3 className="text-base font-bold text-gray-900 mb-2.5">{title}</h3>
        <p className="text-sm text-gray-400 leading-relaxed">{description}</p>
      </div>

      {/* Diagonal corner — height reduced to 30% so it stays below text */}
      <div className="absolute bottom-0 right-0" style={{ width: '76%', height: '30%', zIndex: 1 }}>
        <div
          className="absolute inset-0"
          style={{
            background: gradient,
            clipPath: 'polygon(22% 0%, 100% 0%, 100% 100%, 0% 100%)',
          }}
        />
      </div>

      {/* Badge circle at the diagonal start */}
      <div className="absolute z-20" style={{ bottom: '12px', left: 'calc(24% - 22px)' }}>
        <div
          className="w-11 h-11 rounded-full flex items-center justify-center shadow-lg"
          style={{ background: accent, border: '3px solid rgba(255,255,255,0.4)' }}
        >
          <Icon className="size-5 text-white" />
        </div>
      </div>
    </div>
  )
}

export default function PortalSelect() {
  const navigate   = useNavigate()
  const { fullReset } = useAuthStore()

  return (
    <div className="admin-bg min-h-svh flex flex-col">
      {/* Top bar */}
      <header
        className="flex items-center justify-between px-6 py-5 border-b"
        style={{ borderColor: 'rgba(255,255,255,0.07)' }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-black shadow-lg"
            style={{ background: 'linear-gradient(135deg,#1e5f7a,#267a94)', color: '#fff' }}
          >
            L
          </div>
          <div>
            <p className="text-white font-semibold text-sm leading-none">LINK Hotel</p>
            <p className="text-white/35 text-[10px] mt-0.5">Management System</p>
          </div>
        </div>
        <button
          onClick={() => { fullReset(); navigate('/', { replace: true }) }}
          className="flex items-center gap-2 text-white/40 hover:text-white/80 transition-colors text-sm"
        >
          <LogOutIcon className="size-4" />
          Sign Out
        </button>
      </header>

      {/* Main */}
      <main className="flex flex-1 flex-col items-center justify-center gap-10 px-6 py-12">
        <div className="text-center">
          <p className="text-white/30 text-[10px] tracking-[0.4em] uppercase mb-3">Access Portal</p>
          <h1 className="text-3xl md:text-4xl font-light tracking-[0.1em] uppercase text-white">
            Select Your Portal
          </h1>
          <p className="mt-3 text-white/50 text-sm max-w-md mx-auto">
            Choose your department portal to access your role-specific dashboard and tools.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 w-full max-w-5xl">
          {portals.map(p => (
            <PortalCard
              key={p.role}
              title={p.title}
              description={p.description}
              icon={p.icon}
              gradient={p.gradient}
              accent={p.accent}
              onClick={() => navigate(`/login/${p.role}`)}
            />
          ))}
        </div>
      </main>
    </div>
  )
}
