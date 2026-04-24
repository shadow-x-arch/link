import { useParams } from 'react-router-dom'
import { AppSidebar } from '@/components/app-sidebar'
import { ChartAreaInteractive } from '@/components/chart-area-interactive'
import { DataTable } from '@/components/data-table'
import { SectionCards } from '@/components/section-cards'
import { SiteHeader } from '@/components/site-header'
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar'
import type { Role } from '@/lib/data'

import adminData        from './data-admin.json'
import frontdeskData    from './data-frontdesk.json'
import housekeepingData from './data-housekeeping.json'
import managementData   from './data-management.json'

const tableDataByRole: Record<Role, typeof adminData> = {
  admin:        adminData,
  frontdesk:    frontdeskData,
  housekeeping: housekeepingData,
  management:   managementData,
}

const showChartForRole: Record<Role, boolean> = {
  admin:        true,
  management:   true,
  frontdesk:    true,
  housekeeping: false,
}

export default function DashboardPage() {
  const { role } = useParams<{ role: string }>()
  const safeRole = (role as Role) ?? 'admin'
  const tableData = tableDataByRole[safeRole] ?? adminData
  const showChart = showChartForRole[safeRole] ?? true

  return (
    <SidebarProvider
      style={{
        '--sidebar-width': 'calc(var(--spacing) * 72)',
        '--header-height': 'calc(var(--spacing) * 12)',
      } as React.CSSProperties}
    >
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2">
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
              <SectionCards />
              {showChart && (
                <div className="px-4 lg:px-6">
                  <ChartAreaInteractive />
                </div>
              )}
              <DataTable data={tableData} />
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
