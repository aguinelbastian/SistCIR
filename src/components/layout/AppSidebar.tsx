import { Link, useLocation } from 'react-router-dom'
import { LayoutDashboard, Activity, Calendar, Settings, HeartPulse } from 'lucide-react'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar'
import { cn } from '@/lib/utils'

export function AppSidebar() {
  const location = useLocation()

  const navItems = [
    { title: 'Painel', icon: LayoutDashboard, path: '#' },
    { title: 'Procedimentos', icon: Activity, path: '/' },
    { title: 'Agendamento', icon: Calendar, path: '#' },
    { title: 'Configurações', icon: Settings, path: '#' },
  ]

  return (
    <Sidebar className="border-r shadow-sm bg-white/80 backdrop-blur-md">
      <SidebarHeader className="h-16 px-4 flex items-center justify-start border-b border-sidebar-border/50">
        <Link to="/" className="flex items-center gap-2 font-semibold text-primary">
          <HeartPulse className="h-6 w-6" />
          <span className="text-lg">SurgiManage</span>
        </Link>
      </SidebarHeader>
      <SidebarContent className="py-4">
        <SidebarMenu>
          {navItems.map((item) => {
            const isActive = location.pathname === item.path
            return (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton
                  asChild
                  isActive={isActive}
                  className={cn(
                    'mx-2 rounded-md transition-all',
                    isActive
                      ? 'bg-primary/10 text-primary font-medium'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
                  )}
                >
                  <Link to={item.path}>
                    <item.icon className="h-4 w-4" />
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )
          })}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4 border-t border-sidebar-border/50">
        <div className="flex items-center gap-3">
          <img
            src="https://img.usecurling.com/ppl/thumbnail?gender=female&seed=1"
            alt="User"
            className="w-8 h-8 rounded-full bg-slate-200"
          />
          <div className="flex flex-col">
            <span className="text-sm font-medium text-slate-700">Dra. Silva</span>
            <span className="text-xs text-slate-500">Administração</span>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
