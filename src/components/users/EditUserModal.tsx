import { useState, useEffect } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { supabase } from '@/lib/supabase/client'
import { toast } from 'sonner'
import { Loader2 } from 'lucide-react'
import { CombinedUser } from '@/pages/Users'

interface EditUserModalProps {
  user: CombinedUser | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess: () => void
}

export function EditUserModal({ user, open, onOpenChange, onSuccess }: EditUserModalProps) {
  const [newEmail, setNewEmail] = useState('')
  const [newRole, setNewRole] = useState<string | undefined>(undefined)
  const [newPassword, setNewPassword] = useState('')
  const [isActive, setIsActive] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (user) {
      setNewEmail(user.email)
      setNewRole(user.role || undefined)
      setIsActive(user.isActive)
      setNewPassword('')
    }
  }, [user])

  const handleSave = async () => {
    if (!user) return
    if (!newEmail || newEmail.trim() === '') {
      toast.error('O e-mail não pode ficar vazio.')
      return
    }

    setIsLoading(true)
    try {
      const { data: sessionData } = await supabase.auth.getSession()
      const token = sessionData.session?.access_token

      if (!token) throw new Error('Sessão de usuário inválida ou expirada.')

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
            newEmail: newEmail.trim(),
            newRole: newRole,
            newPassword: newPassword.trim() !== '' ? newPassword.trim() : undefined,
            isActive: isActive,
          }),
        },
      )

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Erro ao processar a atualização do usuário.')
      }

      toast.success('Usuário atualizado com sucesso!')
      onSuccess()
      onOpenChange(false)
    } catch (error: any) {
      toast.error('Falha na atualização', { description: error.message })
    } finally {
      setIsLoading(false)
    }
  }

  const hasChanges =
    newEmail !== user?.email ||
    newRole !== (user?.role || undefined) ||
    newPassword.trim() !== '' ||
    isActive !== user?.isActive

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Editar Usuário</DialogTitle>
          <DialogDescription>
            Atualize as informações de acesso do usuário {user?.name || 'selecionado'}.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="email">E-mail de Acesso</Label>
            <Input
              id="email"
              type="email"
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              placeholder="exemplo@cirurgiaflow.com"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Nova Senha</Label>
            <Input
              id="password"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Deixe em branco para não alterar"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="role">Função (Role)</Label>
            <Select value={newRole} onValueChange={setNewRole}>
              <SelectTrigger id="role">
                <SelectValue placeholder="Selecione uma função" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="surgeon">Cirurgião (surgeon)</SelectItem>
                <SelectItem value="finance">Financeiro (finance)</SelectItem>
                <SelectItem value="opme">OPME (opme)</SelectItem>
                <SelectItem value="nursing">Enfermagem (nursing)</SelectItem>
                <SelectItem value="admin">Administrador (admin)</SelectItem>
                <SelectItem value="superusuario">Superusuário (superusuario)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center justify-between mt-2 pt-4 border-t border-slate-100">
            <Label htmlFor="status" className="flex flex-col gap-1.5 cursor-pointer">
              <span className="text-sm font-semibold">Ativar Usuário</span>
              <span className="font-normal text-xs text-muted-foreground max-w-[260px] leading-relaxed">
                Permite o acesso. Se inativo, o usuário será direcionado para a página de aprovação.
              </span>
            </Label>
            <Switch id="status" checked={isActive} onCheckedChange={setIsActive} />
          </div>
        </div>
        <DialogFooter>
          <Button onClick={handleSave} disabled={isLoading || !hasChanges}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Salvar Alterações
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
