import { useState } from 'react'
import { cn } from '@/lib/utils'
import { Checkbox } from '@/components/ui/checkbox'
import type { Role } from '@/lib/data'
import { authenticate } from '@/lib/mockAuth'
import type { AuthUser } from '@/lib/mockAuth'
import { roleColors } from '@/lib/roleColors'
import { UserIcon, LockIcon, InfoIcon, EyeIcon, EyeOffIcon } from 'lucide-react'

const roleMeta: Record<string, { heading: string; description: string; hint: string; roleLabel: string }> = {
  'admin-setup': { heading: 'System Initializer', description: 'Administrator access only',           hint: 'admin / 123',         roleLabel: 'Admin'        },
  admin:         { heading: 'Admin Portal',        description: 'Full system access',                 hint: 'admin / 123',         roleLabel: 'Admin'        },
  housekeeping:  { heading: 'Housekeeping Portal', description: 'Room tasks and assignments',         hint: 'housekeeping / 123',  roleLabel: 'Housekeeping' },
  frontdesk:     { heading: 'Front Desk Portal',   description: 'Check-ins, check-outs and guests',  hint: 'frontdesk / 123',     roleLabel: 'Front Desk'   },
  management:    { heading: 'Management Portal',   description: 'Reports and analytics',              hint: 'management / 123',    roleLabel: 'Management'   },
}

interface LoginFormProps {
  mode?: 'admin-setup' | Role
  onSuccess?: (user: AuthUser) => void
}

/* ─── Image-2 style: Admin dark form ─────────────────────────── */
function AdminLoginForm({ onSuccess }: { onSuccess?: (u: AuthUser) => void }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw]     = useState(false)
  const [remember, setRemember] = useState(false)
  const [error, setError]       = useState('')
  const [loading, setLoading]   = useState(false)

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    await new Promise(r => setTimeout(r, 350))
    const user = authenticate(username, password, 'admin')
    if (!user) { setError('Invalid credentials. Use admin / 123'); setLoading(false); return }
    setLoading(false)
    onSuccess?.(user)
  }

  return (
    <div className="w-full max-w-md mx-auto flex flex-col items-center gap-5">
      {/* Title above card */}
      <div className="text-center">
        <p className="text-white/35 text-[11px] tracking-[0.35em] uppercase mb-2">LINK Hotel Management</p>
        <h1 className="text-2xl font-light tracking-[0.18em] uppercase text-white">System Initializer</h1>
      </div>

      {/* Dark card */}
      <form onSubmit={handleSubmit} className="w-full rounded-2xl p-8 space-y-4"
        style={{ background: 'rgba(8,20,35,0.92)', border: '1px solid rgba(255,255,255,0.08)', boxShadow: '0 25px 60px rgba(0,0,0,0.6)' }}>

        {/* Instruction banner */}
        <div className="rounded-xl p-4 flex gap-3" style={{ background: 'rgba(30,95,122,0.18)', border: '1px solid rgba(30,95,122,0.35)' }}>
          <InfoIcon className="size-4 shrink-0 mt-0.5" style={{ color: '#1e5f7a' }} />
          <p className="text-xs text-white/65 leading-relaxed">
            <strong className="text-white">First-time setup.</strong> This initializes the hotel management system on this device. Sign in as administrator, then select the hotel you want to manage.
          </p>
        </div>

        {/* Username */}
        <div className="flex rounded-xl overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.07)' }}>
          <div className="flex items-center justify-center w-12 shrink-0" style={{ background: 'rgba(255,255,255,0.05)' }}>
            <UserIcon className="size-4 text-white/35" />
          </div>
          <div className="w-px bg-white/8" />
          <input className="flex-1 px-4 py-3 bg-gray-100 text-sm text-gray-800 outline-none placeholder:text-gray-400"
            placeholder="Username" autoComplete="username"
            value={username} onChange={e => setUsername(e.target.value)} required />
        </div>

        {/* Password */}
        <div className="flex rounded-xl overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.07)' }}>
          <div className="flex items-center justify-center w-12 shrink-0" style={{ background: 'rgba(255,255,255,0.05)' }}>
            <LockIcon className="size-4 text-white/35" />
          </div>
          <div className="w-px bg-white/8" />
          <input className="flex-1 px-4 py-3 bg-gray-100 text-sm text-gray-800 outline-none placeholder:text-gray-400"
            type={showPw ? 'text' : 'password'} placeholder="Password" autoComplete="current-password"
            value={password} onChange={e => setPassword(e.target.value)} required />
          <button type="button" onClick={() => setShowPw(s => !s)}
            className="px-4 bg-gray-100 border-l border-gray-200 text-gray-400 hover:text-gray-600 transition-colors">
            {showPw ? <EyeOffIcon className="size-4" /> : <EyeIcon className="size-4" />}
          </button>
        </div>

        {/* Remember + forgot */}
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 cursor-pointer">
            <Checkbox checked={remember} onCheckedChange={v => setRemember(!!v)} />
            <span className="text-xs text-white/45">Remember me</span>
          </label>
          <button type="button" className="text-xs italic text-white/35 hover:text-white/55 transition-colors">
            Forgot Password?
          </button>
        </div>

        {error && <p className="text-red-400 text-xs text-center">{error}</p>}

        {/* LOGIN button */}
        <button type="submit" disabled={loading}
          className="w-full py-3.5 rounded-xl font-bold tracking-[0.15em] uppercase text-sm text-white transition-all hover:opacity-90 disabled:opacity-60"
          style={{ background: 'linear-gradient(135deg, #143a52 0%, #1e5f7a 60%, #267a94 100%)' }}>
          {loading ? 'Signing in…' : 'LOGIN'}
        </button>
      </form>

      <p className="text-[11px] text-white/20 text-center">Demo credentials: admin / 123</p>
    </div>
  )
}

/* ─── Image-1 style: Role split-card form ─────────────────────── */
function RoleLoginForm({ mode, onSuccess }: { mode: Role; onSuccess?: (u: AuthUser) => void }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw]     = useState(false)
  const [remember, setRemember] = useState(false)
  const [error, setError]       = useState('')
  const [loading, setLoading]   = useState(false)

  const meta  = roleMeta[mode] ?? roleMeta.admin
  const color = roleColors[mode] ?? roleColors.admin

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    await new Promise(r => setTimeout(r, 350))
    const user = authenticate(username, password, mode)
    if (!user) { setError(`Invalid credentials. Try: ${meta.hint}`); setLoading(false); return }
    setLoading(false)
    onSuccess?.(user)
  }

  return (
    <div className="w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl flex min-h-[420px]">

      {/* ── Left: colored panel with decorative circles ── */}
      <div className="hidden md:flex flex-col justify-center w-5/12 relative overflow-hidden p-10"
        style={{ background: color.accent }}>

        {/* Large 3D sphere - bottom center */}
        <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full pointer-events-none"
          style={{ background: `radial-gradient(circle at 32% 32%, rgba(255,255,255,0.28) 0%, ${color.accent} 55%, rgba(0,0,0,0.35) 100%)` }} />

        {/* Medium sphere - bottom left */}
        <div className="absolute -bottom-12 -left-24 w-56 h-56 rounded-full pointer-events-none opacity-75"
          style={{ background: `radial-gradient(circle at 38% 38%, rgba(255,255,255,0.18) 0%, ${color.accent} 58%, rgba(0,0,0,0.28) 100%)` }} />

        {/* Small glow - top right */}
        <div className="absolute top-10 right-6 w-20 h-20 rounded-full pointer-events-none"
          style={{ background: `radial-gradient(circle, rgba(255,255,255,0.18) 0%, transparent 70%)` }} />

        {/* Text content */}
        <div className="relative z-10 flex flex-col">
          <div className="flex items-center gap-2 mb-6">
            <span className="w-6 h-6 rounded-md flex items-center justify-center text-xs font-black"
              style={{ background: 'rgba(255,255,255,0.2)', color: '#fff' }}>L</span>
            <span className="text-white/60 text-xs font-semibold tracking-wider">LINK HOTEL</span>
          </div>
          <h1 className="text-4xl font-black text-white uppercase tracking-wide leading-tight">WELCOME</h1>
          <p className="text-white/65 font-semibold uppercase tracking-[0.2em] text-[11px] mt-2">
            {meta.roleLabel} Portal
          </p>
          <p className="text-white/45 text-sm mt-5 leading-relaxed max-w-[200px]">
            Sign in to access your {meta.roleLabel.toLowerCase()} portal and manage daily hotel operations.
          </p>
        </div>
      </div>

      {/* ── Right: white form panel ── */}
      <div className="flex-1 bg-white flex flex-col justify-center px-8 py-10 md:px-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-1">Sign in</h2>
        <p className="text-sm text-gray-400 mb-7">{meta.description}</p>

        <form onSubmit={handleSubmit} className="space-y-3">
          {/* Username */}
          <div className="flex rounded-lg overflow-hidden" style={{ border: '1.5px solid #e5e7eb' }}>
            <div className="flex items-center justify-center w-11 shrink-0 bg-gray-100 border-r border-gray-200">
              <UserIcon className="size-4 text-gray-400" />
            </div>
            <input className="flex-1 px-3 py-2.5 bg-gray-50 text-sm text-gray-800 outline-none placeholder:text-gray-400"
              placeholder="User Name" autoComplete="username"
              value={username} onChange={e => setUsername(e.target.value)} required />
          </div>

          {/* Password */}
          <div className="flex rounded-lg overflow-hidden" style={{ border: '1.5px solid #e5e7eb' }}>
            <div className="flex items-center justify-center w-11 shrink-0 bg-gray-100 border-r border-gray-200">
              <LockIcon className="size-4 text-gray-400" />
            </div>
            <input className="flex-1 px-3 py-2.5 bg-gray-50 text-sm text-gray-800 outline-none placeholder:text-gray-400"
              type={showPw ? 'text' : 'password'} placeholder="Password" autoComplete="current-password"
              value={password} onChange={e => setPassword(e.target.value)} required />
            <button type="button" onClick={() => setShowPw(s => !s)}
              className={cn('px-3 bg-gray-50 border-l border-gray-200 text-xs font-bold tracking-wide transition-colors')}
              style={{ color: color.accent }}>
              {showPw ? 'HIDE' : 'SHOW'}
            </button>
          </div>

          {/* Remember + forgot */}
          <div className="flex items-center justify-between pt-1">
            <label className="flex items-center gap-2 cursor-pointer">
              <Checkbox checked={remember} onCheckedChange={v => setRemember(!!v)} />
              <span className="text-sm text-gray-500">Remember me</span>
            </label>
            <button type="button" className="text-sm text-gray-400 hover:text-gray-600 italic transition-colors">
              Forgot Password?
            </button>
          </div>

          {error && <p className="text-red-500 text-xs text-center pt-1">{error}</p>}

          {/* Sign In button */}
          <button type="submit" disabled={loading}
            className="w-full py-3 rounded-lg font-semibold text-white tracking-wide transition-all hover:opacity-90 disabled:opacity-60 mt-2"
            style={{ background: color.accent }}>
            {loading ? 'Signing in…' : 'Sign In'}
          </button>

          {/* Divider + alternative */}
          <div className="flex items-center gap-3 py-1">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-xs text-gray-400">Or</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>
          <button type="button"
            className="w-full py-3 rounded-lg text-sm font-medium text-gray-600 border border-gray-200 hover:bg-gray-50 transition-colors">
            Sign in with other
          </button>
        </form>

        <p className="text-center text-xs text-gray-300 mt-5">
          Demo: {meta.hint}
        </p>
      </div>
    </div>
  )
}

/* ─── Public export ───────────────────────────────────────────── */
export function LoginForm({ mode = 'admin-setup', onSuccess }: LoginFormProps) {
  if (mode === 'admin-setup') {
    return <AdminLoginForm onSuccess={onSuccess} />
  }
  return <RoleLoginForm mode={mode} onSuccess={onSuccess} />
}
