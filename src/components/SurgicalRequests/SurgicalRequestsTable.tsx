import { format, parseISO } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { StatusBadge, PriorityBadge } from './Badges'
import { Loader2 } from 'lucide-react'

export interface SurgicalRequestRecord {
  id: string
  patient_name: string
  medical_record: string
  status: string
  requested_date: string
  slot_start_time: string
  priority_level: number
  procedures: { name: string } | null
}

interface SurgicalRequestsTableProps {
  requests: SurgicalRequestRecord[]
  loading: boolean
  userRole: string | null
  onRowClick: (req: SurgicalRequestRecord) => void
  onQuickAction: (id: string, nextStatus: string) => void
  actionLoadingId: string | null
}

export function SurgicalRequestsTable({
  requests,
  loading,
  userRole,
  onRowClick,
  onQuickAction,
  actionLoadingId,
}: SurgicalRequestsTableProps) {
  const safeFormatDate = (dateStr: string) => {
    try {
      return format(parseISO(dateStr), 'dd/MM/yyyy', { locale: ptBR })
    } catch {
      return dateStr
    }
  }

  const safeFormatTime = (timeStr: string) => {
    return timeStr ? timeStr.slice(0, 5) : ''
  }

  const getQuickAction = (req: SurgicalRequestRecord) => {
    if (req.status === 'requested' && userRole === 'finance') {
      return { label: 'Aprovar Orçamento', nextStatus: 'budget_approved' }
    }
    if (req.status === 'budget_approved' && userRole === 'opme') {
      return { label: 'Separar Material', nextStatus: 'materials_separated' }
    }
    if (req.status === 'materials_separated' && userRole === 'nursing') {
      return { label: 'Confirmar Agendamento', nextStatus: 'nursing_confirmed' }
    }
    return null
  }

  return (
    <div
      className="border rounded-lg bg-white shadow-sm overflow-hidden"
      id="surgical_requests_table"
    >
      <Table>
        <TableHeader className="bg-slate-50 border-b">
          <TableRow>
            <TableHead className="font-semibold text-slate-600">Paciente</TableHead>
            <TableHead className="font-semibold text-slate-600">Prontuário</TableHead>
            <TableHead className="font-semibold text-slate-600">Procedimento</TableHead>
            <TableHead className="font-semibold text-slate-600">Data Solicitada</TableHead>
            <TableHead className="font-semibold text-slate-600">Horário</TableHead>
            <TableHead className="font-semibold text-slate-600">Prioridade</TableHead>
            <TableHead className="font-semibold text-slate-600">Status</TableHead>
            <TableHead className="font-semibold text-slate-600 text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <TableRow key={i}>
                {Array.from({ length: 8 }).map((_, j) => (
                  <TableCell key={j}>
                    <Skeleton className="h-5 w-full" />
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : requests.length === 0 ? (
            <TableRow>
              <TableCell colSpan={8} className="text-center py-12 text-slate-500">
                Nenhuma solicitação encontrada para os filtros selecionados.
              </TableCell>
            </TableRow>
          ) : (
            requests.map((req) => {
              const quickAction = getQuickAction(req)
              return (
                <TableRow
                  key={req.id}
                  className="hover:bg-slate-50 transition-colors cursor-pointer"
                  onClick={() => onRowClick(req)}
                >
                  <TableCell className="font-medium text-slate-900">{req.patient_name}</TableCell>
                  <TableCell className="text-slate-600">{req.medical_record}</TableCell>
                  <TableCell className="text-slate-600">{req.procedures?.name || 'N/A'}</TableCell>
                  <TableCell className="text-slate-600">
                    {safeFormatDate(req.requested_date)}
                  </TableCell>
                  <TableCell className="text-slate-600">
                    {safeFormatTime(req.slot_start_time)}
                  </TableCell>
                  <TableCell>
                    <PriorityBadge level={req.priority_level} />
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={req.status} />
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2 items-center">
                      {quickAction && (
                        <Button
                          size="sm"
                          variant="default"
                          onClick={(e) => {
                            e.stopPropagation()
                            onQuickAction(req.id, quickAction.nextStatus)
                          }}
                          disabled={actionLoadingId === req.id}
                        >
                          {actionLoadingId === req.id && (
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          )}
                          {quickAction.label}
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation()
                          onRowClick(req)
                        }}
                        className="font-medium text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                      >
                        Ação
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              )
            })
          )}
        </TableBody>
      </Table>
    </div>
  )
}
