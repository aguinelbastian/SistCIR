import { useState } from 'react'
import { Link } from 'react-router-dom'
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
import { Activity, Lock, Mail } from 'lucide-react'
import { toast } from 'sonner'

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

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-gradient-to-br from-background to-muted p-4">
      <Card className="w-full max-w-md shadow-2xl border-primary/10 animate-fade-in-up duration-500">
        <CardHeader className="space-y-4 text-center pb-6">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 shadow-inner">
            <Activity className="h-8 w-8 text-primary" />
          </div>
          <div className="space-y-2">
            <CardTitle className="text-3xl font-bold tracking-tight">SistCIR</CardTitle>
            <CardDescription className="text-base text-foreground/80 font-medium px-2">
              Sistema de Agendamento de Cirurgias Robóticas do Hosp. SOS Cárdio
            </CardDescription>
          </div>
          <div className="pt-2 flex flex-col items-center gap-1 text-xs text-muted-foreground bg-muted/30 p-3 rounded-lg border border-border/50">
            <span className="font-medium">Coordenador do Serviço: Dr. Aguinel J. Bastian Jr.</span>
            <span className="font-medium">Coordenador de Enfermagem: Enf. Ualax A. Cabral</span>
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

        <div className="px-6 pb-6 pt-2 text-center">
          <div className="relative mb-6 mt-2">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-muted"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase font-medium tracking-wider">
              <span className="bg-card px-3 text-muted-foreground flex items-center gap-1">
                É Médico?
              </span>
            </div>
          </div>
          <Button
            variant="outline"
            className="w-full h-11 border-primary/20 hover:bg-primary/5 text-primary"
            asChild
          >
            <Link to="/register">Cadastrar Novo Cirurgião</Link>
          </Button>
        </div>
      </Card>
    </div>
  )
}
