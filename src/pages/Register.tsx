import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { supabase } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { toast } from 'sonner'
import { Activity, Loader2, ArrowLeft, Upload } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

export default function Register() {
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    crm: '',
    email: '',
    phone: '',
    city: '',
    password: '',
  })
  const [photoFile, setPhotoFile] = useState<File | null>(null)
  const [photoPreview, setPhotoPreview] = useState<string | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.id]: e.target.value }))
  }

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      setPhotoFile(file)
      setPhotoPreview(URL.createObjectURL(file))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      let photo_url = null

      if (photoFile) {
        const fileExt = photoFile.name.split('.').pop()
        const fileName = `${Math.random().toString(36).substring(2)}_${Date.now()}.${fileExt}`
        const { data: uploadData, error: uploadError } = await supabase.storage
          .from('avatars')
          .upload(fileName, photoFile)

        if (uploadError) {
          throw new Error('Erro ao enviar a foto. ' + uploadError.message)
        }

        const { data: publicUrlData } = supabase.storage.from('avatars').getPublicUrl(fileName)
        photo_url = publicUrlData.publicUrl
      }

      const { data, error } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          data: {
            full_name: formData.name,
            crm: formData.crm,
            phone: formData.phone,
            city: formData.city,
            photo_url: photo_url,
            user_role: 'surgeon',
          },
        },
      })

      if (error) throw error

      toast.success('Cadastro realizado com sucesso!', {
        description: 'Sua conta foi criada e está aguardando aprovação do administrador.',
      })
      navigate('/login')
    } catch (error: any) {
      toast.error('Erro no cadastro', { description: error.message })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-gradient-to-br from-background to-muted p-4 py-8">
      <Card className="w-full max-w-xl shadow-2xl border-primary/10 animate-fade-in-up duration-500 relative">
        <CardHeader className="space-y-4 text-center pb-6">
          <div className="absolute top-4 left-4">
            <Button variant="ghost" size="icon" asChild className="rounded-full">
              <Link to="/login">
                <ArrowLeft className="w-5 h-5 text-muted-foreground" />
              </Link>
            </Button>
          </div>
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 shadow-inner mt-2">
            <Activity className="h-8 w-8 text-primary" />
          </div>
          <div className="space-y-2">
            <CardTitle className="text-2xl font-bold tracking-tight">
              Cadastro de Cirurgião
            </CardTitle>
            <CardDescription className="text-base">
              Preencha seus dados para solicitar acesso à plataforma
            </CardDescription>
          </div>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-5">
            <div className="flex flex-col items-center justify-center space-y-3 mb-6">
              <Avatar className="w-24 h-24 border-2 border-muted shadow-sm">
                <AvatarImage src={photoPreview || ''} className="object-cover" />
                <AvatarFallback className="bg-slate-100 text-slate-400">Foto</AvatarFallback>
              </Avatar>
              <div>
                <Input
                  type="file"
                  id="photo"
                  accept="image/*"
                  className="hidden"
                  onChange={handlePhotoChange}
                />
                <Label
                  htmlFor="photo"
                  className="cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-transparent hover:bg-accent hover:text-accent-foreground h-9 px-3"
                >
                  <Upload className="w-4 h-4" />
                  {photoPreview ? 'Trocar Foto' : 'Enviar Foto'}
                </Label>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">
                  Nome Completo <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="name"
                  required
                  placeholder="Dr. João Silva"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="crm">
                  CRM <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="crm"
                  required
                  placeholder="123456-SP"
                  value={formData.crm}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="email">
                  E-mail <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  required
                  placeholder="medico@exemplo.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">
                  Número do Celular <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="phone"
                  required
                  placeholder="(11) 99999-9999"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="city">
                  Cidade onde reside <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="city"
                  required
                  placeholder="São Paulo"
                  value={formData.city}
                  onChange={handleChange}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">
                  Senha <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="password"
                  type="password"
                  required
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  minLength={6}
                />
              </div>
            </div>

            <Button
              className="w-full h-11 text-base font-semibold shadow-md hover:shadow-lg transition-all mt-6"
              type="submit"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" /> Registrando...
                </>
              ) : (
                'Solicitar Cadastro'
              )}
            </Button>
          </CardContent>
        </form>
      </Card>
    </div>
  )
}
