import { Badge } from '@/components/ui/badge'

export function StatusBadge({ status }: { status: string }) {
  const config: Record<string, { label: string; color: string }> = {
    requested: { label: 'Solicitado', color: 'bg-slate-500 hover:bg-slate-600 text-white' },
    budget_approved: {
      label: 'Orçamento Aprovado',
      color: 'bg-blue-500 hover:bg-blue-600 text-white',
    },
    materials_separated: {
      label: 'Material Separado',
      color: 'bg-amber-500 hover:bg-amber-600 text-white',
    },
    nursing_confirmed: {
      label: 'Enfermagem Confirmada',
      color: 'bg-emerald-500 hover:bg-emerald-600 text-white',
    },
    canceled: {
      label: 'Cancelada',
      color: 'bg-red-500 hover:bg-red-600 text-white',
    },
    canceled_by_hospital: {
      label: 'Cancelada (Hospital)',
      color: 'bg-red-600 hover:bg-red-700 text-white',
    },
    canceled_by_surgeon: {
      label: 'Cancelada (Cirurgião)',
      color: 'bg-red-600 hover:bg-red-700 text-white',
    },
  }
  const c = config[status] || { label: status, color: 'bg-slate-200 text-slate-800' }
  return <Badge className={`whitespace-nowrap ${c.color}`}>{c.label}</Badge>
}

export function PriorityBadge({ level }: { level: number }) {
  const config: Record<number, { label: string; color: string }> = {
    1: { label: 'Nível 1', color: 'bg-emerald-500 hover:bg-emerald-600 text-white' },
    2: { label: 'Nível 2', color: 'bg-amber-500 hover:bg-amber-600 text-white' },
    3: { label: 'Nível 3', color: 'bg-rose-500 hover:bg-rose-600 text-white' },
  }
  const c = config[level] || { label: `Nível ${level}`, color: 'bg-slate-200 text-slate-800' }
  return <Badge className={`whitespace-nowrap ${c.color}`}>{c.label}</Badge>
}
