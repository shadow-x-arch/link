import { useRef, useEffect, useState } from 'react'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { MessageSquareIcon, SendIcon, RadioIcon, UserIcon } from 'lucide-react'
import { useChatStore } from '@/store/chatStore'
import { useAuthStore } from '@/store/authStore'

import { roleColors } from '@/lib/roleColors'
import type { Role } from '@/lib/data'
import { cn } from '@/lib/utils'

const contacts = [
  { id: 'all',         name: 'All Staff',    sub: 'Broadcast',     icon: RadioIcon },
  { id: 'admin',       name: 'Admin',        sub: 'Administrator', icon: UserIcon  },
  { id: 'housekeeping',name: 'Housekeeping', sub: 'HK Team',       icon: UserIcon  },
  { id: 'frontdesk',   name: 'Front Desk',   sub: 'Reception',     icon: UserIcon  },
  { id: 'management',  name: 'Management',   sub: 'Management',    icon: UserIcon  },
]

function formatTime(ts: number) {
  return new Date(ts).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })
}

export function ChatPanel() {
  const { isOpen, close, messages, send } = useChatStore()
  const { currentUser } = useAuthStore()
  const [activeChat, setActiveChat] = useState<string>('all')
  const [text, setText] = useState('')
  const bottomRef = useRef<HTMLDivElement>(null)

  const role  = (currentUser?.role ?? 'admin') as Role
  const color = roleColors[role]

  const visibleContacts = contacts.filter(c => c.id !== currentUser?.username)

  const filteredMessages = messages.filter(m => {
    if (activeChat === 'all') return m.to === 'all'
    return (
      (m.fromUsername === currentUser?.username && m.to === activeChat) ||
      (m.fromUsername === activeChat && m.to === currentUser?.username)
    )
  })

  const unreadAll = messages.filter(m => m.to === 'all').length

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [filteredMessages.length])

  const handleSend = () => {
    const trimmed = text.trim()
    if (!trimmed || !currentUser) return
    send(currentUser.username, currentUser.displayName, activeChat, trimmed)
    setText('')
  }

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend() }
  }

  const activeContact = contacts.find(c => c.id === activeChat)

  return (
    <Sheet open={isOpen} onOpenChange={(_, o) => (o ? undefined : close())}>
      <SheetContent side="right" showCloseButton={false} className="p-0 flex flex-col w-[520px]! max-w-[520px]! gap-0">
        <SheetHeader className="p-0 space-y-0">
          <SheetTitle className="sr-only">Staff Chat</SheetTitle>
        </SheetHeader>

        <div className="flex flex-1 overflow-hidden">
          {/* ── Contacts list ─────────────────────────────── */}
          <aside className="w-44 shrink-0 flex flex-col border-r border-border" style={{ background: '#0f172a' }}>
            <div className="px-3 py-4 border-b border-white/8">
              <div className="flex items-center gap-2">
                <MessageSquareIcon className="size-4 text-white/60" />
                <p className="text-white text-sm font-semibold">Staff Chat</p>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto py-2">
              {visibleContacts.map(c => {
                const isActive = activeChat === c.id
                const roleColor = c.id === 'all' ? '#0078ff' : (roleColors[c.id as Role]?.accent ?? '#6b7280')
                return (
                  <button
                    key={c.id}
                    onClick={() => setActiveChat(c.id)}
                    className={cn(
                      'w-full flex items-center gap-2.5 px-3 py-2.5 text-left transition-colors',
                      isActive ? 'bg-white/10' : 'hover:bg-white/5'
                    )}
                  >
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
                      style={{ background: `${roleColor}30` }}
                    >
                      {c.id === 'all'
                        ? <RadioIcon className="size-3.5" style={{ color: roleColor }} />
                        : <span className="text-[10px] font-bold" style={{ color: roleColor }}>
                            {c.name.slice(0, 2).toUpperCase()}
                          </span>
                      }
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-white truncate">{c.name}</p>
                      <p className="text-[10px] text-white/35 truncate">{c.sub}</p>
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Current user footer */}
            <div className="border-t border-white/8 px-3 py-3">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-bold"
                  style={{ background: color.accent, color: color.text }}>
                  {currentUser?.displayName.slice(0,2).toUpperCase()}
                </div>
                <p className="text-[11px] text-white/50 truncate">{currentUser?.displayName}</p>
              </div>
            </div>
          </aside>

          {/* ── Message thread ──────────────────────────────── */}
          <div className="flex-1 flex flex-col overflow-hidden bg-background">
            {/* Thread header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-muted/30">
              <div>
                <p className="text-sm font-semibold">{activeContact?.name}</p>
                <p className="text-xs text-muted-foreground">{activeChat === 'all' ? `${unreadAll} messages` : 'Direct message'}</p>
              </div>
              <button onClick={close} className="text-muted-foreground hover:text-foreground transition-colors text-xs">✕</button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {filteredMessages.length === 0 && (
                <div className="text-center text-muted-foreground text-sm py-10">
                  No messages yet. Start the conversation!
                </div>
              )}
              {filteredMessages.map(msg => {
                const isOwn = msg.fromUsername === currentUser?.username
                const msgColor = roleColors[msg.fromUsername as Role]?.accent ?? '#6b7280'
                return (
                  <div key={msg.id} className={cn('flex gap-2.5', isOwn ? 'flex-row-reverse' : 'flex-row')}>
                    <Avatar className="size-7 shrink-0 mt-0.5">
                      <AvatarFallback className="text-[10px] font-bold text-white"
                        style={{ background: msgColor }}>
                        {msg.fromName.slice(0,2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className={cn('flex flex-col gap-0.5 max-w-[70%]', isOwn ? 'items-end' : 'items-start')}>
                      {!isOwn && <p className="text-[10px] text-muted-foreground px-1">{msg.fromName}</p>}
                      <div
                        className={cn('px-3 py-2 rounded-2xl text-sm', isOwn ? 'rounded-tr-sm' : 'rounded-tl-sm')}
                        style={isOwn
                          ? { background: color.accent, color: color.text }
                          : { background: 'var(--muted)', color: 'var(--foreground)' }}
                      >
                        {msg.text}
                      </div>
                      <p className="text-[10px] text-muted-foreground/60 px-1">{formatTime(msg.ts)}</p>
                    </div>
                  </div>
                )
              })}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="border-t border-border p-3 flex gap-2">
              <Input
                value={text}
                onChange={e => setText(e.target.value)}
                onKeyDown={handleKey}
                placeholder={activeChat === 'all' ? 'Broadcast to all staff…' : `Message ${activeContact?.name}…`}
                className="flex-1 text-sm"
              />
              <Button
                size="icon"
                onClick={handleSend}
                disabled={!text.trim()}
                style={{ background: color.accent, color: color.text }}
              >
                <SendIcon className="size-4" />
              </Button>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
