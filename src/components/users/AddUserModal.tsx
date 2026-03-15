import { useState } from 'react'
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
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'

interface AddUserModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess: () => void
}

export function AddUserModal({ open, onOpenChange, onSuccess }: AddUserModalProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState<string>('nursing')
  const [password, setPassword] = useState('')
  const [photoFile, setPhotoFile] = useState<File | null>(null)
  const [photoPreview, setPhotoPreview] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const resetForm = () => {
    setName('')
    setEmail('')
    setRole('nursing')
    setPassword('')
    setPhotoFile(null)
    setPhotoPreview(null)
  }

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      setPhotoFile(file)
      setPhotoPreview(URL.createObjectURL(file))
    }
  }

  const handleSave = async () => {
    if (!email || !password || !name) {
      toast.error('Preencha os campos obrigatórios (Nome, E-mail e Senha).')
      return
    }

    setIsLoading(true)
    try {
      const { data: sessionData } = await supabase.auth.getSession()
      const token = sessionData.session?.access_token

      if (!token) throw new Error('Sessão inválida.')

      let photo_url = null
      if (photoFile) {
        const fileExt = photoFile.name.split('.').pop()
        const fileName = `${Math.random().toString(36).substring(2)}_${Date.now()}.${fileExt}`
        const { error: uploadError } = await supabase.storage
          .from('avatars')
          .upload(fileName, photoFile)

        if (uploadError) throw new Error('Erro ao fazer upload da foto.')

        const { data: publicUrlData } = supabase.storage.from('avatars').getPublicUrl(fileName)
        photo_url = publicUrlData.publicUrl
      }

      const res = await fetch(
        'https://iumxxwtcohabjgynxciv.supabase.co/functions/v1/create-users',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            name,
            email,
            password,
            role,
            photo_url,
          }),
        },
      )

      const data = await res.json()

      if (!res.ok || (Array.isArray(data) && data[0]?.error) || data.error) {
        throw new Error(data.error || (data[0] && data[0].error) || 'Erro ao criar usuário.')
      }

      toast.success('Usuário criado com sucesso!')
      resetForm()
      onSuccess()
      onOpenChange(false)
    } catch (error: any) {
      toast.error('Falha na criação', { description: error.message })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(val) => {
        if (!val) resetForm()
        onOpenChange(val)
      }}
    >
      <DialogContent className="sm:max-w-[425px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Adicionar Novo Usuário</DialogTitle>
          <DialogDescription>
            Crie um novo acesso administrativo ou operacional. Não exige CRM.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="flex flex-col items-center justify-center space-y-3 mb-2">
            <Avatar className="w-20 h-20 border-2 border-muted shadow-sm">
              <AvatarImage src={photoPreview || ''} className="object-cover" />
              <AvatarFallback className="bg-slate-100 text-slate-400">Foto</AvatarFallback>
            </Avatar>
            <div>
              <Input
                type="file"
                id="admin_photo"
                accept="image/*"
                className="hidden"
                onChange={handlePhotoChange}
              />
              <Label
                htmlFor="admin_photo"
                className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-md text-xs font-medium border bg-transparent hover:bg-accent h-8 px-3"
              >
                <Upload className="w-3 h-3" />
                {photoPreview ? 'Trocar Foto' : 'Adicionar Foto'}
              </Label>
            </div>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="name">Nome Completo</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nome do colaborador"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">E-mail de Acesso</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="exemplo@cirurgiaflow.com"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Senha Inicial</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="role">Função (Role)</Label>
            <Select value={role} onValueChange={setRole}>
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
          <Button onClick={handleSave} disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Criar Usuário
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
