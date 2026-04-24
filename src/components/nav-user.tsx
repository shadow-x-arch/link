import { useNavigate } from 'react-router-dom'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuGroup,
  DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from '@/components/ui/sidebar'
import { EllipsisVerticalIcon, LayoutDashboardIcon, LogOutIcon } from 'lucide-react'
import { useAuthStore } from '@/store/authStore'
import { roleColors } from '@/lib/roleColors'
import type { Role } from '@/lib/data'

export function NavUser({ user }: { user: { name: string; email: string; avatar: string } }) {
  const { isMobile } = useSidebar()
  const navigate = useNavigate()
  const { logout, currentUser } = useAuthStore()

  const role    = (currentUser?.role ?? 'admin') as Role
  const color   = roleColors[role]
  const initials = user.name.slice(0, 2).toUpperCase()

  // Switch portal: keep system initialized, go pick a different role
  const handleSwitchPortal = () => { logout(); navigate('/portal') }

  // Log out: keep system initialized + hotel, just clear the user → go back to THIS role's login
  const handleLogout = () => { logout(); navigate(`/login/${role}`) }

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<SidebarMenuButton size="lg" className="aria-expanded:bg-white/5" />}
          >
            <Avatar className="size-8 rounded-lg">
              <AvatarFallback className="rounded-lg text-xs font-bold"
                style={{ background: `${color.accent}30`, color: color.accent }}>
                {initials}
              </AvatarFallback>
            </Avatar>
            <div className="grid flex-1 text-left text-sm leading-tight">
              <span className="truncate font-medium text-sidebar-foreground">{user.name}</span>
              <span className="truncate text-xs opacity-50 text-sidebar-foreground">{user.email}</span>
            </div>
            <EllipsisVerticalIcon className="ml-auto size-4 text-sidebar-foreground/40" />
          </DropdownMenuTrigger>

          <DropdownMenuContent className="min-w-56"
            side={isMobile ? 'bottom' : 'right'} align="end" sideOffset={4}>
            <DropdownMenuGroup>
              <DropdownMenuLabel className="p-0 font-normal">
                <div className="flex items-center gap-2 px-1 py-1.5 text-sm">
                  <Avatar className="size-8 rounded-lg">
                    <AvatarFallback className="rounded-lg text-xs font-bold"
                      style={{ background: `${color.accent}25`, color: color.accent }}>
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-medium">{user.name}</span>
                    <span className="truncate text-xs text-muted-foreground">{user.email}</span>
                  </div>
                </div>
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem onClick={handleSwitchPortal} className="cursor-pointer">
                <LayoutDashboardIcon />
                Switch Portal
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleLogout} variant="destructive" className="cursor-pointer">
              <LogOutIcon />
              Log Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
