import { Separator } from '@/components/ui/separator'
import { SidebarTrigger } from '@/components/ui/sidebar'
import { useAuthStore } from '@/store/authStore'
import { useChatStore } from '@/store/chatStore'
import { roleColors } from '@/lib/roleColors'
import { roleLabels } from '@/lib/data'
import { hotels } from '@/lib/hotels'
import type { Role } from '@/lib/data'
import { BuildingIcon, MessageSquareIcon } from 'lucide-react'
import { ChatPanel } from '@/components/chat/ChatPanel'

export function SiteHeader() {
  const { currentUser, selectedHotel } = useAuthStore()
  const { open: openChat, messages }   = useChatStore()
  const role  = (currentUser?.role ?? 'admin') as Role
  const label = roleLabels[role]
  const color = roleColors[role]
  const hotel = hotels.find(h => h.id === selectedHotel)

  const unread = messages.filter(m => m.to === 'all' || m.to === currentUser?.username).length

  return (
    <>
      <header
        className="flex h-(--header-height) shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)"
        style={{ background: color.accent }}
      >
        <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
          <SidebarTrigger className="-ml-1 text-white/80 hover:text-white hover:bg-white/10" />
          <Separator orientation="vertical" className="mx-2 h-4 data-vertical:self-auto bg-white/20" />

          <div className="flex flex-col min-w-0">
            <h1 className="text-sm font-semibold leading-none text-white">{label}</h1>
            {hotel && (
              <div className="flex items-center gap-1 mt-0.5">
                <BuildingIcon className="size-2.5 text-white/50 shrink-0" />
                <p className="text-xs text-white/60 truncate">{hotel.shortName}</p>
              </div>
            )}
          </div>

          <div className="ml-auto flex items-center gap-3">
            {hotel && (
              <div className="hidden md:flex flex-col items-end">
                <span className="text-xs font-semibold text-white">{hotel.name}</span>
                <span className="text-[10px] text-white/45">{hotel.location}</span>
              </div>
            )}

            {/* Role badge */}
            <div
              className="hidden sm:flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
              style={{ background: 'rgba(255,255,255,0.15)', color: '#fff', border: '1px solid rgba(255,255,255,0.2)' }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-white/80" />
              {currentUser?.role?.toUpperCase()}
            </div>

            {/* Chat button */}
            <button
              onClick={openChat}
              className="relative flex items-center justify-center w-8 h-8 rounded-full transition-colors hover:bg-white/15"
              title="Staff Chat"
            >
              <MessageSquareIcon className="size-4 text-white/80" />
              {unread > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 rounded-full bg-red-500 text-[9px] font-bold text-white flex items-center justify-center px-1">
                  {unread > 9 ? '9+' : unread}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>
      <ChatPanel />
    </>
  )
}
