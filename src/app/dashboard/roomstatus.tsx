import { useState } from 'react'
import { AppSidebar } from '@/components/app-sidebar'
import { SiteHeader } from '@/components/site-header'
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar'
import { Calendar } from '@/components/ui/calendar'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { rooms, statusMeta, type Room, type RoomStatus } from '@/lib/data'
import {
  SparklesIcon, AlertTriangleIcon, BedDoubleIcon,
  BanIcon, BellOffIcon, CalendarDaysIcon, WrenchIcon,
  CheckIcon, XIcon, SearchIcon, UserCircleIcon,
} from 'lucide-react'

/* ── Status icon map ───────────────────────────── */
const statusIcon: Record<RoomStatus, React.ElementType> = {
  VC: SparklesIcon, VD: AlertTriangleIcon, OC: BedDoubleIcon, OOO: BanIcon, DND: BellOffIcon,
}

/* ── Room card (image reference design, dark header) ── */
function RoomCard({ room }: { room: Room }) {
  const m    = statusMeta[room.status]
  const Icon = statusIcon[room.status]
  const isAvailable = room.status === 'VC'

  return (
    <div className="rounded-xl overflow-hidden border border-border shadow-sm min-w-[200px] flex-shrink-0 w-52">
      {/* Dark header */}
      <div className="flex items-center justify-between px-3 py-2.5" style={{ background: '#0d1428' }}>
        <span className="text-white text-xs font-bold">Room {room.number}</span>
        <div className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: m.color }} />
          <span className="text-[10px] font-medium" style={{ color: m.color }}>{m.statusText}</span>
        </div>
      </div>

      {/* White body */}
      <div className="bg-white px-3 py-4 flex items-center gap-3">
        <div
          className="w-11 h-11 rounded-full flex items-center justify-center shrink-0 shadow-sm"
          style={{ background: m.color }}
        >
          {isAvailable
            ? <CheckIcon className="size-5 text-white" />
            : <Icon className="size-5 text-white" />
          }
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-gray-900 truncate">
            {room.guest ?? 'Free Room'}
          </p>
          <p className="text-[11px] text-gray-400">{room.type}</p>
        </div>
      </div>

      {/* Light footer */}
      <div className="bg-gray-50 border-t border-gray-100 px-3 py-2 flex items-center gap-3 text-[11px] text-gray-500">
        <span className="flex items-center gap-1">
          <CalendarDaysIcon className="size-3 shrink-0" />
          {room.daysStaying}d
        </span>
        <span className="flex items-center gap-1">
          {room.isClean
            ? <CheckIcon className="size-3 text-green-500" />
            : <XIcon    className="size-3 text-red-400"   />}
          {room.isClean ? 'clean' : 'not clean'}
        </span>
        {room.needsRepair && (
          <span className="flex items-center gap-1 text-orange-500">
            <WrenchIcon className="size-3" /> repair
          </span>
        )}
      </div>
    </div>
  )
}

/* ── Filter checkbox row ───────────────────────── */
function FilterRow({ label, count, checked, onToggle, color }: {
  label: string; count: number; checked: boolean; onToggle: () => void; color?: string
}) {
  return (
    <label className="flex items-center justify-between gap-2 cursor-pointer group py-0.5">
      <div className="flex items-center gap-2">
        <Checkbox checked={checked} onCheckedChange={onToggle}
          className="data-checked:bg-primary data-checked:border-primary" />
        <span className="text-xs text-foreground group-hover:text-primary transition-colors">{label}</span>
      </div>
      <span className="text-xs font-medium tabular-nums" style={{ color: color ?? 'inherit' }}>{count}</span>
    </label>
  )
}

/* ── Main page ─────────────────────────────────── */
const allStatuses: RoomStatus[] = ['VC', 'VD', 'OC', 'OOO', 'DND']
const allTypes = ['Single', 'Double', 'Suite'] as const
const hkFilters = ['Clean', 'Not Clean', 'Repair'] as const

export default function RoomStatusPage() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [search, setSearch]             = useState('')
  const [statusFilter, setStatusFilter] = useState<Set<RoomStatus>>(new Set(allStatuses))
  const [typeFilter, setTypeFilter]     = useState<Set<string>>(new Set(allTypes))
  const [hkFilter, setHkFilter]         = useState<Set<string>>(new Set(hkFilters))

  const toggleSet = <T,>(set: Set<T>, val: T): Set<T> => {
    const next = new Set(set)
    next.has(val) ? next.delete(val) : next.add(val)
    return next
  }

  const matchHK = (room: Room) => {
    if (hkFilter.has('Clean')     && room.isClean && !room.needsRepair)  return true
    if (hkFilter.has('Not Clean') && !room.isClean)                      return true
    if (hkFilter.has('Repair')    && room.needsRepair)                   return true
    return hkFilter.size === 0
  }

  const filtered = rooms.filter(r =>
    statusFilter.has(r.status) &&
    typeFilter.has(r.type)     &&
    matchHK(r)                 &&
    (!search || r.number.includes(search) || (r.guest?.toLowerCase() ?? '').includes(search.toLowerCase()))
  )

  const byType = (type: typeof allTypes[number]) => filtered.filter(r => r.type === type)

  const countByStatus  = (s: RoomStatus) => rooms.filter(r => r.status === s).length
  const countByType    = (t: string)     => rooms.filter(r => r.type === t).length
  const countClean     = rooms.filter(r => r.isClean && !r.needsRepair).length
  const countDirty     = rooms.filter(r => !r.isClean).length
  const countRepair    = rooms.filter(r => r.needsRepair).length

  return (
    <SidebarProvider
      style={{ '--sidebar-width': 'calc(var(--spacing) * 72)', '--header-height': 'calc(var(--spacing) * 12)' } as React.CSSProperties}
    >
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />

        <div className="flex flex-1 overflow-hidden h-[calc(100vh-var(--header-height))]">

          {/* ── Left panel ──────────────────────────────────── */}
          <aside className="hidden lg:flex flex-col w-60 shrink-0 border-r border-border bg-background overflow-y-auto">

            {/* Calendar */}
            <div className="p-3 border-b border-border">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                className="scale-90 origin-top-left -ml-3 -mt-2"
              />
            </div>

            <div className="flex flex-col gap-5 p-4">

              {/* STATUS */}
              <div>
                <p className="text-[10px] font-semibold tracking-widest text-muted-foreground uppercase mb-2">Status</p>
                <div className="space-y-1">
                  {allStatuses.map(s => (
                    <FilterRow key={s}
                      label={statusMeta[s].label}
                      count={countByStatus(s)}
                      checked={statusFilter.has(s)}
                      onToggle={() => setStatusFilter(toggleSet(statusFilter, s))}
                      color={statusMeta[s].color}
                    />
                  ))}
                </div>
              </div>

              {/* TYPE */}
              <div>
                <p className="text-[10px] font-semibold tracking-widest text-muted-foreground uppercase mb-2">Type</p>
                <div className="space-y-1">
                  {allTypes.map(t => (
                    <FilterRow key={t}
                      label={t}
                      count={countByType(t)}
                      checked={typeFilter.has(t)}
                      onToggle={() => setTypeFilter(toggleSet(typeFilter, t))}
                    />
                  ))}
                </div>
              </div>

              {/* HOUSE KEEPING */}
              <div>
                <p className="text-[10px] font-semibold tracking-widest text-muted-foreground uppercase mb-2">House Keeping</p>
                <div className="space-y-1">
                  <FilterRow label="Clean"     count={countClean}  checked={hkFilter.has('Clean')}     onToggle={() => setHkFilter(toggleSet(hkFilter, 'Clean'))}     color="#22c55e" />
                  <FilterRow label="Not Clean" count={countDirty}  checked={hkFilter.has('Not Clean')} onToggle={() => setHkFilter(toggleSet(hkFilter, 'Not Clean'))} color="#f59e0b" />
                  <FilterRow label="Repair"    count={countRepair} checked={hkFilter.has('Repair')}    onToggle={() => setHkFilter(toggleSet(hkFilter, 'Repair'))}    color="#ef4444" />
                </div>
              </div>
            </div>
          </aside>

          {/* ── Room grid grouped by type ────────────────────── */}
          <main className="flex-1 overflow-y-auto p-4 lg:p-6 bg-muted/20">

            {/* Search bar */}
            <div className="mb-5 flex items-center gap-3">
              <div className="relative max-w-xs w-full">
                <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <Input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search by room # or guest name…"
                  className="pl-9 bg-background"
                />
              </div>
              <p className="text-xs text-muted-foreground shrink-0">
                {filtered.length} / {rooms.length} rooms
              </p>
            </div>

            {/* Sections per type */}
            {allTypes.map(type => {
              const typeRooms = byType(type)
              if (typeRooms.length === 0) return null
              return (
                <div key={type} className="mb-8">
                  <div className="flex items-center gap-3 mb-4">
                    <UserCircleIcon className="size-4 text-muted-foreground" />
                    <h2 className="text-base font-semibold text-foreground">{type}</h2>
                    <span className="text-xs text-muted-foreground">({typeRooms.length} rooms)</span>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {typeRooms.map(r => <RoomCard key={r.id} room={r} />)}
                  </div>
                </div>
              )
            })}

            {filtered.length === 0 && (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <BedDoubleIcon className="size-12 text-muted-foreground/30 mb-3" />
                <p className="text-muted-foreground">No rooms match your filters.</p>
                <button onClick={() => { setStatusFilter(new Set(allStatuses)); setTypeFilter(new Set(allTypes)); setHkFilter(new Set(hkFilters)); setSearch('') }}
                  className="text-xs text-primary hover:underline mt-2">
                  Clear all filters
                </button>
              </div>
            )}
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
