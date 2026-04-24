import { create } from 'zustand'

export interface ChatMessage {
  id: string
  fromUsername: string
  fromName: string
  to: 'all' | string
  text: string
  ts: number
}

interface ChatState {
  isOpen: boolean
  messages: ChatMessage[]
  open: () => void
  close: () => void
  send: (fromUsername: string, fromName: string, to: string, text: string) => void
}

const seed: ChatMessage[] = [
  { id: '1', fromUsername: 'housekeeping', fromName: 'Housekeeping', to: 'all',        text: 'Room 103 checkout clean is done! ✓',                  ts: Date.now() - 3600_000 },
  { id: '2', fromUsername: 'frontdesk',    fromName: 'Front Desk',   to: 'all',        text: 'VIP guest arriving at 14:00 for Room 201 — please prepare.',ts: Date.now() - 1800_000 },
  { id: '3', fromUsername: 'management',   fromName: 'Management',   to: 'all',        text: 'Daily briefing at 9:00 AM in the lobby.',             ts: Date.now() -  900_000 },
  { id: '4', fromUsername: 'housekeeping', fromName: 'Housekeeping', to: 'frontdesk',  text: 'Room 104 needs extra towels ASAP!',                   ts: Date.now() -  600_000 },
  { id: '5', fromUsername: 'frontdesk',    fromName: 'Front Desk',   to: 'housekeeping',text: 'On it — sending someone right now.',                  ts: Date.now() -  540_000 },
  { id: '6', fromUsername: 'admin',        fromName: 'Admin',        to: 'all',        text: 'System maintenance scheduled for midnight. Plan accordingly.',ts: Date.now() - 300_000 },
]

export const useChatStore = create<ChatState>()((set) => ({
  isOpen: false,
  messages: seed,
  open:  () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
  send: (fromUsername, fromName, to, text) =>
    set(s => ({
      messages: [...s.messages, { id: Date.now().toString(), fromUsername, fromName, to, text, ts: Date.now() }],
    })),
}))
