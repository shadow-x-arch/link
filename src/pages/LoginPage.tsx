import { LoginForm } from '@/components/login-form'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

export function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 flex items-center justify-center p-4">
        <LoginForm />
      </div>
      <div className="p-6 flex justify-center gap-4 border-t">
        <Link to="/sidebar">
          <Button>View Sidebar Page</Button>
        </Link>
      </div>
    </div>
  )
}
