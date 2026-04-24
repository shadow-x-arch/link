import { AppSidebar } from '@/components/app-sidebar'
import { SidebarProvider } from '@/components/ui/sidebar'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

export function SidebarPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1">
        <SidebarProvider>
          <AppSidebar />
        </SidebarProvider>
      </div>
      <div className="p-6 flex justify-center gap-4 border-t">
        <Link to="/login">
          <Button>View Login Page</Button>
        </Link>
      </div>
    </div>
  )
}
