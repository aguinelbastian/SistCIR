import { useState } from 'react'
import { useAuth } from '@/hooks/use-auth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Activity, Lock, Mail, Users } from 'lucide-react'
import { toast } from 'sonner'

const testUsers = [
  { role: 'Admin', email: 'aguinel@admin.com', label: 'Aguinel (Admin)' },
  { role: 'Finance', email: 'financeiro@cirurgiaflow.com', label: 'Financeiro' },
  { role: 'OPME', email: 'opme@cirurgiaflow.com', label: 'OPME' },
  { role: 'Nursing', email: 'enfermagem@cirurgiaflow.com', label: 'Enfermagem' },
  { role: 'Surgeon', email: 'cirurgiao@cirurgiaflow.com', label: 'Cirurgião' },
]

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { signIn } = useAuth()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password) {
      toast.error('Preencha todos os campos')
      return
    }

    setIsLoading(true)
    const { error } = await signIn(email, password)
    setIsLoading(false)

    if (error) {
      toast.error('Credenciais inválidas ou conta não encontrada.')
    } else {
      toast.success('Acesso liberado. Bem-vindo!')
    }
  }

  const handleQuickLogin = async (testEmail: string) => {
    setEmail(testEmail)
    setPassword('password123') // Default mock password for seed users
    setIsLoading(true)
    const { error } = await signIn(testEmail, 'password123')
    setIsLoading(false)

    if (error) {
      toast.error('Credenciais inválidas para o usuário de teste.')
    } else {
      toast.success('Acesso liberado. Bem-vindo!')
    }
  }

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-gradient-to-br from-background to-muted p-4">
      <Card className="w-full max-w-md shadow-2xl border-primary/10 animate-fade-in-up duration-500">
        <CardHeader className="space-y-4 text-center pb-8">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 shadow-inner">
            <Activity className="h-8 w-8 text-primary" />
          </div>
          <div className="space-y-2">
            <CardTitle className="text-3xl font-bold tracking-tight">CirurgiaFlow</CardTitle>
            <CardDescription className="text-base">
              Painel de gestão de solicitações cirúrgicas
            </CardDescription>
          </div>
        </CardHeader>
        <form onSubmit={handleLogin}>
          <CardContent className="space-y-6">
            <div className="space-y-2.5">
              <Label htmlFor="email" className="font-medium">
                E-mail de Acesso
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@exemplo.com"
                  className="pl-9"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="font-medium">
                  Senha
                </Label>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  className="pl-9"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>
          </CardContent>
          <CardFooter className="pt-2 flex-col gap-4">
            <Button
              className="w-full h-11 text-base font-semibold shadow-md hover:shadow-lg transition-all"
              type="submit"
              disabled={isLoading}
            >
              {isLoading ? 'Autenticando...' : 'Entrar no Sistema'}
            </Button>
          </CardFooter>
        </form>

        <div className="px-6 pb-6 pt-2">
          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-muted"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground flex items-center gap-1">
                <Users className="w-3 h-3" /> Usuários de Teste
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {testUsers.map((u) => (
              <Button
                key={u.email}
                type="button"
                variant="outline"
                size="sm"
                className="text-xs h-8 text-slate-600 hover:text-slate-900 bg-slate-50 hover:bg-slate-100"
                onClick={() => handleQuickLogin(u.email)}
                disabled={isLoading}
              >
                {u.label}
              </Button>
            ))}
          </div>
        </div>
      </Card>
    </div>
  )
}
