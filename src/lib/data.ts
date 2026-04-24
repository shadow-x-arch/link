export type Role = 'admin' | 'housekeeping' | 'frontdesk' | 'management'

export const users = [
  { username: 'admin',        role: 'admin'        as Role, password: '123', displayName: 'Admin',        email: 'admin@linkhotel.com' },
  { username: 'housekeeping', role: 'housekeeping' as Role, password: '123', displayName: 'Housekeeping', email: 'hk@linkhotel.com'    },
  { username: 'frontdesk',    role: 'frontdesk'    as Role, password: '123', displayName: 'Front Desk',   email: 'fd@linkhotel.com'    },
  { username: 'management',   role: 'management'   as Role, password: '123', displayName: 'Management',   email: 'mgmt@linkhotel.com'  },
]

export const roleLabels: Record<Role, string> = {
  admin:        'Admin Dashboard',
  housekeeping: 'Housekeeping',
  frontdesk:    'Front Desk',
  management:   'Management',
}

export type RoomStatus = 'VC' | 'VD' | 'OC' | 'OOO' | 'DND'

export interface Room {
  id: string
  number: string
  type: 'Single' | 'Double' | 'Suite'
  status: RoomStatus
  guest: string | null
  floor: number
  daysStaying: number
  isClean: boolean
  needsRepair: boolean
}

export const rooms: Room[] = [
  /* Floor 1 */
  { id: 'r1',  number: '101', type: 'Single', status: 'OC',  guest: 'James Miller',   floor: 1, daysStaying: 2, isClean: true,  needsRepair: false },
  { id: 'r2',  number: '102', type: 'Single', status: 'VC',  guest: null,             floor: 1, daysStaying: 0, isClean: true,  needsRepair: false },
  { id: 'r3',  number: '103', type: 'Double', status: 'VD',  guest: null,             floor: 1, daysStaying: 0, isClean: false, needsRepair: false },
  { id: 'r4',  number: '104', type: 'Double', status: 'DND', guest: 'Sarah Chen',     floor: 1, daysStaying: 3, isClean: true,  needsRepair: false },
  { id: 'r5',  number: '105', type: 'Single', status: 'VC',  guest: null,             floor: 1, daysStaying: 0, isClean: true,  needsRepair: false },
  { id: 'r6',  number: '106', type: 'Suite',  status: 'OOO', guest: null,             floor: 1, daysStaying: 0, isClean: false, needsRepair: true  },
  /* Floor 2 */
  { id: 'r7',  number: '201', type: 'Suite',  status: 'OC',  guest: 'Robert Dupont',  floor: 2, daysStaying: 4, isClean: true,  needsRepair: false },
  { id: 'r8',  number: '202', type: 'Single', status: 'VC',  guest: null,             floor: 2, daysStaying: 0, isClean: true,  needsRepair: false },
  { id: 'r9',  number: '203', type: 'Double', status: 'OOO', guest: null,             floor: 2, daysStaying: 0, isClean: false, needsRepair: true  },
  { id: 'r10', number: '204', type: 'Double', status: 'VD',  guest: null,             floor: 2, daysStaying: 0, isClean: false, needsRepair: false },
  { id: 'r11', number: '205', type: 'Single', status: 'DND', guest: 'Emma Johnson',   floor: 2, daysStaying: 1, isClean: true,  needsRepair: false },
  { id: 'r12', number: '206', type: 'Double', status: 'VC',  guest: null,             floor: 2, daysStaying: 0, isClean: true,  needsRepair: false },
  /* Floor 3 */
  { id: 'r13', number: '301', type: 'Suite',  status: 'VC',  guest: null,             floor: 3, daysStaying: 0, isClean: true,  needsRepair: false },
  { id: 'r14', number: '302', type: 'Single', status: 'DND', guest: 'Amina Torres',   floor: 3, daysStaying: 2, isClean: true,  needsRepair: false },
  { id: 'r15', number: '303', type: 'Double', status: 'VD',  guest: null,             floor: 3, daysStaying: 0, isClean: false, needsRepair: false },
  { id: 'r16', number: '304', type: 'Double', status: 'OC',  guest: 'Luca Rossi',     floor: 3, daysStaying: 1, isClean: true,  needsRepair: false },
  { id: 'r17', number: '305', type: 'Single', status: 'VC',  guest: null,             floor: 3, daysStaying: 0, isClean: true,  needsRepair: false },
  { id: 'r18', number: '306', type: 'Suite',  status: 'OC',  guest: 'Sophie Laurent', floor: 3, daysStaying: 3, isClean: false, needsRepair: false },
]

export const statusMeta: Record<RoomStatus, { label: string; color: string; bg: string; border: string; statusText: string }> = {
  VC:  { label: 'Vacant Clean',   color: '#22c55e', bg: 'rgba(34,197,94,0.1)',   border: 'rgba(34,197,94,0.3)',   statusText: 'available'      },
  VD:  { label: 'Vacant Dirty',   color: '#f59e0b', bg: 'rgba(245,158,11,0.1)',  border: 'rgba(245,158,11,0.3)',  statusText: 'dirty'          },
  OC:  { label: 'Occupied Clean', color: '#3b82f6', bg: 'rgba(59,130,246,0.1)',  border: 'rgba(59,130,246,0.3)',  statusText: 'occupied'       },
  OOO: { label: 'Out of Order',   color: '#ef4444', bg: 'rgba(239,68,68,0.1)',   border: 'rgba(239,68,68,0.3)',   statusText: 'out of order'   },
  DND: { label: 'Do Not Disturb', color: '#a855f7', bg: 'rgba(168,85,247,0.1)',  border: 'rgba(168,85,247,0.3)',  statusText: 'do not disturb' },
}
