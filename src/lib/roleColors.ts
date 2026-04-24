import type { Role } from './data'

export interface RoleColor {
  accent: string
  text: string
  light: string
}

export const roleColors: Record<Role, RoleColor> = {
  admin:        { accent: '#1e5f7a', text: '#ffffff', light: 'rgba(30,95,122,0.18)'   },
  housekeeping: { accent: '#0078ff', text: '#ffffff', light: 'rgba(0,120,255,0.14)'   },
  frontdesk:    { accent: '#269458', text: '#ffffff', light: 'rgba(38,148,88,0.14)'   },
  management:   { accent: '#052e23', text: '#ffffff', light: 'rgba(5,46,35,0.10)'    },
}

export const DARK_BASE = '#00060a'
