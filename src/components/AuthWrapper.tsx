import { useState } from 'react'
import { useAuth } from '@/hooks/use-auth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
  CardDescription,
} from '@/components/ui/card'
import { toast } from 'sonner'
import { Loader2 } from 'lucide-react'

export function AuthWrapper({ children }: { children: React.ReactNode }) {
  const { session, loading, signIn } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('123456')
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-slate-50">
        <Loader2 className="h-8 w-8 animate-spin text-slate-400" />
      </div>
    )
  }

  if (session) {
    return <>{children}</>
  }

  const handleLogin = async () => {
    setIsSubmitting(true)
    const { error } = await signIn(email, password)
    if (error) {
      toast.error('Erro ao entrar', { description: error.message })
    } else {
      toast.success('Login realizado com sucesso!')
    }
    setIsSubmitting(false)
  }

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-slate-50 p-4">
      <Card className="w-full max-w-md shadow-lg border-slate-200">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-slate-900">Acesso ao Sistema</CardTitle>
          <CardDescription>Faça login para acessar o painel de cirurgias</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Input
              type="password"
              placeholder="Senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="rounded-md bg-slate-100 p-3 text-xs text-slate-600 space-y-1">
            <p className="font-semibold text-slate-800 mb-2">Contas de teste disponíveis:</p>
            <div className="grid grid-cols-2 gap-2">
              <span
                className="cursor-pointer hover:text-blue-600 hover:underline"
                onClick={() => setEmail('finance@hospital.com')}
              >
                finance@hospital.com
              </span>
              <span
                className="cursor-pointer hover:text-blue-600 hover:underline"
                onClick={() => setEmail('opme@hospital.com')}
              >
                opme@hospital.com
              </span>
              <span
                className="cursor-pointer hover:text-blue-600 hover:underline"
                onClick={() => setEmail('nursing@hospital.com')}
              >
                nursing@hospital.com
              </span>
              <span
                className="cursor-pointer hover:text-blue-600 hover:underline"
                onClick={() => setEmail('surgeon@hospital.com')}
              >
                surgeon@hospital.com
              </span>
            </div>
            <p className="mt-2 text-slate-500 border-t pt-2 border-slate-200">
              Senha para todas as contas: <strong className="text-slate-800">123456</strong>
            </p>
          </div>
        </CardContent>
        <CardFooter>
          <Button
            className="w-full"
            onClick={handleLogin}
            disabled={isSubmitting || !email || !password}
          >
            {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Entrar
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
