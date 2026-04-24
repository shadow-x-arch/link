import { Button } from '@/components/ui/button'
import {
  SidebarGroup, SidebarGroupContent, SidebarGroupLabel,
  SidebarMenu, SidebarMenuButton, SidebarMenuItem,
} from '@/components/ui/sidebar'
import { CirclePlusIcon, BellIcon } from 'lucide-react'

export function NavMain({
  items,
  label,
  accent,
}: {
  items: { title: string; url: string; icon?: React.ReactNode }[]
  label?: string
  accent?: string
}) {
  return (
    <SidebarGroup>
      {label && (
        <SidebarGroupLabel className="text-[10px] font-semibold tracking-widest text-sidebar-foreground/35 uppercase px-2 mb-1">
          {label}
        </SidebarGroupLabel>
      )}
      <SidebarGroupContent className="flex flex-col gap-1.5">
        <SidebarMenu>
          <SidebarMenuItem className="flex items-center gap-2">
            <SidebarMenuButton
              tooltip="Quick Create"
              className="min-w-8 text-white duration-200 ease-linear hover:opacity-90"
              style={accent ? { background: accent } : undefined}
            >
              <CirclePlusIcon />
              <span>Quick Create</span>
            </SidebarMenuButton>
            <Button
              size="icon"
              className="size-8 group-data-[collapsible=icon]:opacity-0"
              variant="outline"
            >
              <BellIcon />
              <span className="sr-only">Notifications</span>
            </Button>
          </SidebarMenuItem>
        </SidebarMenu>
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton tooltip={item.title} className="hover:text-sidebar-foreground">
                {item.icon}
                <span>{item.title}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}
