import { Activity, Calendar, FileText, Home, LogOut, Settings, Users } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '@/hooks/use-auth'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import avatarAguinel from '@/assets/avatar_aguinel-ea538.jpg'

const navigation = [
  { name: 'Dashboard', href: '/', icon: Home },
  { name: 'Solicitações', href: '/requests', icon: FileText },
  { name: 'Agendamentos', href: '/schedule', icon: Calendar },
  { name: 'Equipe', href: '/team', icon: Users },
  { name: 'Relatórios', href: '/reports', icon: Activity },
]

export function AppSidebar() {
  const location = useLocation()
  const { user, role, signOut } = useAuth()

  const handleSignOut = async () => {
    await signOut()
  }

  const isAguinel = user?.email === 'aguinel@admin.com'
  const displayName = isAguinel ? 'Aguinel' : user?.user_metadata?.full_name || user?.email
  const displayAvatar = isAguinel ? avatarAguinel : user?.user_metadata?.avatar_url

  return (
    <Sidebar>
      <SidebarHeader className="border-b px-4 py-4 h-16 flex items-center">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl text-primary">
          <Activity className="h-6 w-6" />
          <span>CirurgiaFlow</span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs uppercase tracking-wider text-muted-foreground">
            Menu Principal
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigation.map((item) => {
                const isActive =
                  location.pathname === item.href ||
                  (location.pathname === '/' && item.href === '/requests')
                return (
                  <SidebarMenuItem key={item.name}>
                    <SidebarMenuButton asChild isActive={isActive} tooltip={item.name}>
                      <Link to={item.href}>
                        <item.icon className="h-4 w-4" />
                        <span>{item.name}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t p-4 bg-muted/20">
        {user ? (
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10 border shadow-sm">
                {displayAvatar && (
                  <AvatarImage src={displayAvatar} alt={displayName} className="object-cover" />
                )}
                <AvatarFallback>{displayName?.charAt(0)?.toUpperCase() || 'U'}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col overflow-hidden">
                <span className="truncate text-sm font-semibold">{displayName}</span>
                <span className="truncate text-xs text-muted-foreground capitalize">
                  {role || 'User'}
                </span>
              </div>
            </div>
            <SidebarMenuButton
              onClick={handleSignOut}
              className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50 font-medium"
            >
              <LogOut className="h-4 w-4 mr-2" />
              <span>Sair do sistema</span>
            </SidebarMenuButton>
          </div>
        ) : (
          <div className="flex items-center gap-2 text-muted-foreground p-2">
            <Settings className="h-4 w-4" />
            <span className="text-sm">Acessando...</span>
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  )
}
