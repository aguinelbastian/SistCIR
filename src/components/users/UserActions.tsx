import { MoreHorizontal, Pencil, KeyRound, ShieldCheck, Ban } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { CombinedUser } from '@/pages/Users'
import { supabase } from '@/lib/supabase/client'
import { toast } from 'sonner'

interface UserActionsProps {
  user: CombinedUser
  onEdit: (user: CombinedUser) => void
  onResetPassword: (user: CombinedUser) => void
  onStatusChange: () => void
}

export function UserActions({ user, onEdit, onResetPassword, onStatusChange }: UserActionsProps) {
  const handleActivateUser = async () => {
    try {
      const { data: sessionData } = await supabase.auth.getSession()
      const token = sessionData.session?.access_token
      if (!token) throw new Error('Sessão de usuário inválida ou expirada.')

      const { error: dbError } = await supabase
        .from('profiles')
        .update({ is_active: true })
        .eq('id', user.id)

      if (dbError) throw new Error('Erro ao atualizar banco de dados: ' + dbError.message)

      const res = await fetch(
        'https://iumxxwtcohabjgynxciv.supabase.co/functions/v1/admin-manage-users',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            targetUserId: user.id,
            isActive: true,
          }),
        },
      )

      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Erro ao processar ativação.')

      toast.success('Usuário ativado com sucesso!')
      onStatusChange()
    } catch (error: any) {
      toast.error('Erro na ativação', { description: error.message })
    }
  }

  const handleDeactivateUser = async () => {
    try {
      const { error: dbError } = await supabase
        .from('profiles')
        .update({ is_active: false })
        .eq('id', user.id)

      if (dbError) throw new Error('Erro ao desativar usuário: ' + dbError.message)

      toast.success('Usuário desativado com sucesso!')
      onStatusChange()
    } catch (error: any) {
      toast.error('Erro na desativação', { description: error.message })
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-8 w-8 p-0">
          <span className="sr-only">Abrir menu</span>
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Ações</DropdownMenuLabel>
        <DropdownMenuItem onClick={() => onEdit(user)}>
          <Pencil className="mr-2 h-4 w-4" />
          Editar Perfil
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onResetPassword(user)}>
          <KeyRound className="mr-2 h-4 w-4" />
          Alterar Senha
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        {!user.isActive ? (
          <DropdownMenuItem onClick={handleActivateUser}>
            <ShieldCheck className="mr-2 h-4 w-4 text-emerald-600" />
            <span className="text-emerald-600 font-medium">Ativar Usuário</span>
          </DropdownMenuItem>
        ) : (
          <DropdownMenuItem onClick={handleDeactivateUser}>
            <Ban className="mr-2 h-4 w-4 text-red-600" />
            <span className="text-red-600 font-medium">Desativar Usuário</span>
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
