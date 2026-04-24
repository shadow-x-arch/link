import * as React from 'react'
import { useNavigate } from 'react-router-dom'
import { NavDocuments } from '@/components/nav-documents'
import { NavMain } from '@/components/nav-main'
import { NavSecondary } from '@/components/nav-secondary'
import { NavUser } from '@/components/nav-user'
import {
  Sidebar, SidebarContent, SidebarFooter, SidebarHeader,
  SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarSeparator,
} from '@/components/ui/sidebar'
import {
  LayoutDashboardIcon, BedDoubleIcon, UsersIcon, BarChart3Icon,
  ClipboardListIcon, CalendarIcon, ConciergeBellIcon,
  Settings2Icon, CircleHelpIcon, DatabaseIcon, FileChartColumnIcon, FileTextIcon,
} from 'lucide-react'
import { useAuthStore } from '@/store/authStore'
import { roleColors } from '@/lib/roleColors'
import { roleLabels } from '@/lib/data'
import { hotels } from '@/lib/hotels'
import type { Role } from '@/lib/data'

const navByRole: Record<Role, React.ComponentProps<typeof NavMain>['items']> = {
  admin:        [
    { title: 'Overview',    url: '#', icon: <LayoutDashboardIcon /> },
    { title: 'Rooms',       url: '#', icon: <BedDoubleIcon />       },
    { title: 'Staff',       url: '#', icon: <UsersIcon />           },
    { title: 'Reports',     url: '#', icon: <BarChart3Icon />       },
  ],
  housekeeping: [
    { title: 'Tasks',       url: '#', icon: <ClipboardListIcon />   },
    { title: 'Room Status', url: '#', icon: <BedDoubleIcon />       },
    { title: 'Schedule',    url: '#', icon: <CalendarIcon />        },
  ],
  frontdesk: [
    { title: 'Reservations', url: '#', icon: <ConciergeBellIcon />   },
    { title: 'Check In/Out', url: '#', icon: <LayoutDashboardIcon /> },
    { title: 'Rooms',        url: '#', icon: <BedDoubleIcon />       },
  ],
  management: [
    { title: 'Dashboard',   url: '#', icon: <LayoutDashboardIcon /> },
    { title: 'Reports',     url: '#', icon: <BarChart3Icon />       },
    { title: 'Analytics',   url: '#', icon: <FileChartColumnIcon /> },
    { title: 'Staff',       url: '#', icon: <UsersIcon />           },
  ],
}

const docsByRole: Record<Role, React.ComponentProps<typeof NavDocuments>['items']> = {
  admin:        [
    { name: 'Room List',   url: '#', icon: <BedDoubleIcon />       },
    { name: 'Staff List',  url: '#', icon: <DatabaseIcon />        },
    { name: 'Reports',     url: '#', icon: <FileChartColumnIcon /> },
  ],
  housekeeping: [
    { name: 'Task Sheet',  url: '#', icon: <ClipboardListIcon />   },
    { name: 'Room Map',    url: '#', icon: <BedDoubleIcon />       },
    { name: 'Checklist',   url: '#', icon: <FileTextIcon />        },
  ],
  frontdesk: [
    { name: 'Guest Register', url: '#', icon: <UsersIcon />           },
    { name: 'Room List',      url: '#', icon: <BedDoubleIcon />       },
    { name: 'Arrivals',       url: '#', icon: <FileChartColumnIcon /> },
  ],
  management: [
    { name: 'Monthly Report', url: '#', icon: <FileChartColumnIcon /> },
    { name: 'Revenue Report', url: '#', icon: <DatabaseIcon />        },
    { name: 'KPI Sheet',      url: '#', icon: <BarChart3Icon />       },
  ],
}

const secondary = [
  { title: 'Settings', url: '#', icon: <Settings2Icon /> },
  { title: 'Get Help', url: '#', icon: <CircleHelpIcon /> },
]

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const navigate    = useNavigate()
  const { currentUser } = useAuthStore()
  const role  = (currentUser?.role ?? 'admin') as Role
  const color = roleColors[role]
  const hotel = hotels.find(h => h.id === useAuthStore.getState().selectedHotel)

  const user = {
    name:   currentUser?.displayName ?? 'User',
    email:  currentUser?.email       ?? 'user@linkhotel.com',
    avatar: '',
  }

  return (
    <Sidebar collapsible="offcanvas" {...props}>
      {/* Header with role-color accent strip */}
      <SidebarHeader
        className="border-b border-sidebar-border"
        style={{ borderTop: `3px solid ${color.accent}` }}
      >
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              className="data-[slot=sidebar-menu-button]:p-1.5! cursor-pointer h-10"
              onClick={() => navigate('/portal')}
            >
              <span
                className="flex size-7 items-center justify-center rounded-md text-sm font-black shrink-0 shadow-sm"
                style={{ background: color.accent, color: color.text }}
              >
                L
              </span>
              <div className="flex flex-col leading-none">
                <span className="text-sm font-bold text-sidebar-foreground">
                  {hotel ? hotel.shortName : 'LINK Hotel'}
                </span>
                <span className="text-[11px] font-medium" style={{ color: color.accent }}>
                  {roleLabels[role]}
                </span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <NavMain
          items={navByRole[role]}
          label="Navigation"
          accent={color.accent}
        />
        <SidebarSeparator />
        <NavDocuments
          items={docsByRole[role]}
          label="Quick Access"
        />
        <NavSecondary items={secondary} className="mt-auto" />
      </SidebarContent>

      <SidebarFooter>
        <NavUser user={user} />
      </SidebarFooter>
    </Sidebar>
  )
}
