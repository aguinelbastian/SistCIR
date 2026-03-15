import { useAuth } from '@/hooks/use-auth'
import { Button } from '@/components/ui/button'
import { LogOut } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import avatarAguinel from '@/assets/avatar_aguinel-ea538.jpg'
import { SidebarTrigger } from '@/components/ui/sidebar'

export function AppHeader() {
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
    <header className="flex h-16 shrink-0 items-center justify-between border-b bg-card px-4 md:px-6 z-10 sticky top-0">
      <div className="flex items-center gap-2">
        <SidebarTrigger className="md:hidden" />
        <h1 className="text-lg font-semibold tracking-tight text-primary">Painel de Cirurgias</h1>
      </div>

      <div className="flex items-center gap-4">
        {user && (
          <>
            <div className="flex items-center gap-3 bg-muted/30 py-1.5 px-3 rounded-full border border-border/50">
              <div className="hidden flex-col items-end sm:flex mr-1">
                <span
                  className="text-sm font-semibold leading-none truncate max-w-[150px]"
                  title={displayName || ''}
                >
                  {displayName}
                </span>
                <span
                  className="text-xs text-muted-foreground mt-1 capitalize truncate max-w-[150px]"
                  title={role || 'User'}
                >
                  {role || 'User'}
                </span>
              </div>
              <Avatar className="h-9 w-9 border-2 border-background shadow-sm">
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
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleSignOut}
              title="Sair"
              className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
            >
              <LogOut className="h-5 w-5" />
              <span className="sr-only">Sair</span>
            </Button>
          </>
        )}
      </div>
    </header>
  )
}
