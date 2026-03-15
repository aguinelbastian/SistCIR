import { ActivitySquare } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function EmptyState({ onAction }: { onAction: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center p-12 bg-white rounded-lg border shadow-sm text-center">
      <div className="h-20 w-20 bg-slate-50 rounded-full flex items-center justify-center mb-4">
        <ActivitySquare className="h-10 w-10 text-slate-400" />
      </div>
      <h3 className="text-lg font-semibold text-slate-900 mb-2">Nenhum procedimento encontrado</h3>
      <p className="text-slate-500 mb-6 max-w-md">
        Não conseguimos encontrar nenhum registro com os filtros atuais ou a lista está vazia.
      </p>
      <Button onClick={onAction} className="active:scale-95 transition-transform">
        Adicionar Primeiro Procedimento
      </Button>
    </div>
  )
}
