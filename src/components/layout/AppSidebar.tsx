import { Activity, Calendar, FileText, LogOut, Settings, Users } from 'lucide-react'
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
  { name: 'Painel de Cirurgias', href: '/schedule', icon: Calendar },
  { name: 'Procedimentos', href: '/procedures', icon: Activity },
  { name: 'Equipe', href: '/team', icon: Users },
  { name: 'Relatórios', href: '/reports', icon: FileText },
]

export function AppSidebar() {
  const location = useLocation()
  const { user, role, name, photoUrl, signOut } = useAuth()

  const handleSignOut = async () => {
    await signOut()
  }

  const isAguinel = user?.email === 'aguinel@admin.com'
  const displayName =
    name || (isAguinel ? 'Aguinel' : user?.user_metadata?.full_name || user?.email)
  const displayAvatar = photoUrl || (isAguinel ? avatarAguinel : user?.user_metadata?.avatar_url)

  const nameParts = typeof displayName === 'string' ? displayName.trim().split(/\s+/) : []
  const initials =
    nameParts.length > 1
      ? `${nameParts[0][0]}${nameParts[nameParts.length - 1][0]}`.toUpperCase()
      : nameParts[0]?.substring(0, 2).toUpperCase() || 'U'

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
                const isActive = location.pathname === item.href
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
      <SidebarFooter className="border-t p-4 bg-muted/5">
        {user ? (
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10 border-2 border-background shadow-sm">
                {displayAvatar && (
                  <AvatarImage
                    src={displayAvatar}
                    alt={displayName || 'User'}
                    className="object-cover"
                  />
                )}
                <AvatarFallback className="bg-primary/10 text-primary font-bold">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col overflow-hidden">
                <span className="truncate text-sm font-semibold" title={displayName || ''}>
                  {displayName}
                </span>
                <span
                  className="truncate text-xs text-muted-foreground capitalize"
                  title={role || 'User'}
                >
                  {role || 'User'}
                </span>
              </div>
            </div>
            <SidebarMenuButton
              onClick={handleSignOut}
              className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50 font-medium transition-colors"
            >
              <LogOut className="h-4 w-4 mr-2" />
              <span>Sair do sistema</span>
            </SidebarMenuButton>
          </div>
        ) : (
          <div className="flex items-center gap-2 text-muted-foreground p-2">
            <Settings className="h-4 w-4 animate-spin" />
            <span className="text-sm">Acessando...</span>
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  )
}
