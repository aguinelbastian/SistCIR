import { useAuth } from '@/hooks/use-auth'
import { Button } from '@/components/ui/button'
import { LogOut, Stethoscope } from 'lucide-react'

export default function WaitingApproval() {
  const { signOut } = useAuth()

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden animate-fade-in-up duration-500">
        <div className="bg-gradient-to-b from-primary/10 to-primary/5 p-8 border-b border-primary/10 text-center flex flex-col items-center">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-md mb-6 text-primary ring-4 ring-primary/10">
            <Stethoscope className="w-10 h-10" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight">
            Bem-vindo ao Serviço de Cirurgia Robótica
            <br />
            do Hospital SOS Cárdio
          </h1>
        </div>

        <div className="p-8 sm:p-10 space-y-6 text-slate-700 text-lg leading-relaxed">
          <p>
            Prezado Doutor(a), informamos que o seu acesso ao sistema de agendamento de cirurgias
            robóticas está em{' '}
            <span className="font-semibold text-amber-600 bg-amber-50 px-2 py-0.5 rounded">
              processo de liberação
            </span>
            .
          </p>
          <p>
            De acordo com os protocolos institucionais, seu cadastro será liberado pelo Coordenador
            do Serviço de Cirurgia Robótica,{' '}
            <strong className="text-slate-900 font-bold">Dr. Aguinel José Bastian Júnior</strong>,
            assim que o seu credenciamento for devidamente aprovado pela Comissão de Credenciamento
            do hospital.
          </p>
          <p className="bg-slate-50 p-5 rounded-xl border border-slate-100 text-base text-center text-slate-600">
            Você receberá um e-mail automático do sistema assim que a sua ativação for efetivada.
            Agradecemos a sua compreensão e paciência.
          </p>
        </div>

        <div className="px-8 pb-8 pt-4 flex justify-center border-t border-slate-50">
          <Button
            variant="outline"
            size="lg"
            onClick={signOut}
            className="w-full sm:w-auto font-medium shadow-sm hover:bg-slate-50 text-slate-600"
          >
            <LogOut className="w-5 h-5 mr-2" />
            Sair do Sistema
          </Button>
        </div>
      </div>
    </div>
  )
}
