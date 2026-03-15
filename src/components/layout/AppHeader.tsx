import { Bell, Search, Database, RefreshCw } from 'lucide-react'
import { SidebarTrigger } from '@/components/ui/sidebar'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { useSupabaseConnection } from '@/hooks/useSupabaseConnection'
import { cn } from '@/lib/utils'

export function AppHeader() {
  const { status, testConnection } = useSupabaseConnection()

  return (
    <header className="sticky top-0 z-10 flex h-16 w-full items-center gap-4 border-b bg-white/80 px-4 backdrop-blur-md shadow-subtle sm:px-6">
      <SidebarTrigger className="text-slate-500 hover:text-slate-900" />

      <Breadcrumb className="hidden sm:block">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#">Dashboard</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage className="font-medium text-slate-900">Procedimentos</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="flex flex-1 items-center justify-end gap-4">
        <div className="relative w-full max-w-sm hidden md:block">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
          <Input
            type="search"
            placeholder="Busca global..."
            className="w-full bg-slate-50 pl-9 rounded-full border-transparent focus-visible:bg-white focus-visible:border-primary/50"
          />
        </div>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => testConnection(true)}
              className={cn(
                'gap-2 px-2 hidden sm:flex transition-colors',
                status === 'connected'
                  ? 'text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50'
                  : status === 'error'
                    ? 'text-rose-600 hover:text-rose-700 hover:bg-rose-50'
                    : 'text-slate-500',
              )}
            >
              <Database className="h-4 w-4" />
              <span className="text-xs font-medium">SistCIR_DB</span>
              <div
                className={cn(
                  'h-2 w-2 rounded-full ml-1',
                  status === 'connected'
                    ? 'bg-emerald-500'
                    : status === 'error'
                      ? 'bg-rose-500'
                      : 'bg-slate-300 animate-pulse',
                )}
              />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom" align="end" className="w-64 p-3">
            <div className="flex flex-col gap-2">
              <p className="font-semibold text-sm">Status da Conexão</p>
              <p className="text-xs text-slate-500">
                {status === 'connected'
                  ? 'Conectado com sucesso ao Supabase (SistCIR_DB).'
                  : status === 'error'
                    ? 'Falha ao conectar. Verifique as credenciais ou sua rede.'
                    : 'Testando conexão...'}
              </p>
              <Button
                variant="outline"
                size="sm"
                className="mt-1 h-7 text-xs w-full justify-center"
                onClick={() => testConnection(true)}
                disabled={status === 'testing'}
              >
                <RefreshCw className={cn('h-3 w-3 mr-2', status === 'testing' && 'animate-spin')} />
                Testar Novamente
              </Button>
            </div>
          </TooltipContent>
        </Tooltip>

        <Button
          variant="ghost"
          size="icon"
          className="text-slate-500 rounded-full hover:bg-slate-100"
        >
          <Bell className="h-5 w-5" />
          <span className="sr-only">Notificações</span>
        </Button>
      </div>
    </header>
  )
}
