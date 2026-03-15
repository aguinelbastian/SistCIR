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
import { supabase } from '@/lib/supabase/client'
import { toast } from 'sonner'
import { Loader2, Upload } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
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
  const [photoFile, setPhotoFile] = useState<File | null>(null)
  const [photoPreview, setPhotoPreview] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (user) {
      setNewEmail(user.email)
      setNewRole(user.role || undefined)
      setPhotoPreview(user.photo_url || null)
      setPhotoFile(null)
    }
  }, [user])

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      setPhotoFile(file)
      setPhotoPreview(URL.createObjectURL(file))
    }
  }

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

      let photoUrl = user.photo_url

      if (photoFile) {
        const fileExt = photoFile.name.split('.').pop()
        const fileName = `${Math.random().toString(36).substring(2)}_${Date.now()}.${fileExt}`
        const { error: uploadError } = await supabase.storage
          .from('avatars')
          .upload(fileName, photoFile)

        if (uploadError)
          throw new Error('Erro ao fazer upload da nova foto. ' + uploadError.message)

        const { data: publicUrlData } = supabase.storage.from('avatars').getPublicUrl(fileName)
        photoUrl = publicUrlData.publicUrl
      }

      const payload: any = {
        targetUserId: user.id,
      }

      if (newEmail.trim() !== user.email) {
        payload.newEmail = newEmail.trim()
      }

      if (newRole !== user.role) {
        payload.role = newRole
      }

      if (photoUrl !== user.photo_url) {
        payload.photoUrl = photoUrl
      }

      if (Object.keys(payload).length === 1) {
        // Only targetUserId present, nothing changed
        onOpenChange(false)
        setIsLoading(false)
        return
      }

      const res = await fetch(
        'https://iumxxwtcohabjgynxciv.supabase.co/functions/v1/admin-manage-users',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        },
      )

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Erro ao processar a atualização do usuário.')
      }

      toast.success('Função e perfil atualizados com sucesso!')
      onSuccess()
      onOpenChange(false)
    } catch (error: any) {
      toast.error('Falha na atualização', { description: error.message })
    } finally {
      setIsLoading(false)
    }
  }

  const hasChanges =
    newEmail !== user?.email || newRole !== (user?.role || undefined) || photoFile !== null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Editar Perfil do Usuário</DialogTitle>
          <DialogDescription>
            Atualize os dados de identificação e acesso de {user?.name || 'selecionado'}.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="flex flex-col items-center justify-center space-y-3 mb-2">
            <Avatar className="w-20 h-20 border-2 border-muted shadow-sm">
              <AvatarImage src={photoPreview || ''} className="object-cover" />
              <AvatarFallback className="bg-slate-100 text-slate-400">
                {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
              </AvatarFallback>
            </Avatar>
            <div>
              <Input
                type="file"
                id="edit_photo"
                accept="image/*"
                className="hidden"
                onChange={handlePhotoChange}
              />
              <Label
                htmlFor="edit_photo"
                className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-md text-xs font-medium border bg-transparent hover:bg-accent h-8 px-3"
              >
                <Upload className="w-3 h-3" />
                {photoPreview ? 'Trocar Foto' : 'Adicionar Foto'}
              </Label>
            </div>
          </div>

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
