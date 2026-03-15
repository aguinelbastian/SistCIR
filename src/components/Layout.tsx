import { Outlet, Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '@/hooks/use-auth'
import { AppSidebar } from './layout/AppSidebar'
import { AppHeader } from './layout/AppHeader'
import { SidebarProvider } from '@/components/ui/sidebar'
import { Toaster } from '@/components/ui/sonner'
import { Loader2 } from 'lucide-react'

export default function Layout() {
  const { user, loading, role, isActive } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  const isPublicRoute = location.pathname === '/login' || location.pathname === '/register'

  // Handle unauthenticated
  if (!user && !isPublicRoute) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  // Redirect away from login/register if already authenticated
  if (user && isPublicRoute) {
    const destination = (location.state as any)?.from?.pathname || '/schedule'
    return <Navigate to={destination} replace />
  }

  // Handle pending approval (Inactive users)
  // Admins and Superusers bypass this block
  if (user && isActive === false && role !== 'admin' && role !== 'superusuario') {
    if (location.pathname !== '/waiting-approval') {
      return <Navigate to="/waiting-approval" replace />
    }
  } else if (user && isActive === true && location.pathname === '/waiting-approval') {
    return <Navigate to="/schedule" replace />
  }

  if (!user && isPublicRoute) {
    return (
      <>
        <Outlet />
        <Toaster position="top-right" />
      </>
    )
  }

  // Clean layout for waiting approval page
  if (location.pathname === '/waiting-approval') {
    return (
      <div className="min-h-screen w-full bg-slate-50">
        <Outlet />
        <Toaster position="top-right" />
      </div>
    )
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background text-foreground">
        <AppSidebar />
        <div className="flex flex-1 flex-col overflow-hidden bg-muted/10">
          <AppHeader />
          <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
            <div className="mx-auto w-full max-w-7xl animate-fade-in-up duration-500">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
      <Toaster position="top-right" />
    </SidebarProvider>
  )
}
