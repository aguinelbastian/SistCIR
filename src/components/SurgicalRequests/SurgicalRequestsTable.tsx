import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Skeleton } from '@/components/ui/skeleton'
import { Check, Package, FileCheck, Clock, Loader2, X } from 'lucide-react'
import { StatusBadge } from './Badges'

export interface SurgicalRequestRecord {
  id: string
  patient_name: string
  medical_record: string
  procedure_id?: string
  procedures?: { name: string }
  surgeon_id?: string
  profiles?: { name: string; email: string }
  requested_date?: string
  status: string
  created_at?: string
}

interface Props {
  requests: SurgicalRequestRecord[]
  loading: boolean
  userRole: string | null
  userId?: string | null
  onRowClick: (req: SurgicalRequestRecord) => void
  onQuickAction: (id: string, nextStatus: string) => void
  actionLoadingId: string | null
}

export function SurgicalRequestsTable({
  requests,
  loading,
  userRole,
  userId,
  onRowClick,
  onQuickAction,
  actionLoadingId,
}: Props) {
  const formatLocalDate = (dateStr?: string) => {
    if (!dateStr) return 'Não definida'
    const parts = dateStr.split('-')
    if (parts.length === 3) {
      return `${parts[2]}/${parts[1]}/${parts[0]}`
    }
    return new Date(dateStr).toLocaleDateString('pt-BR')
  }

  if (loading) {
    return (
      <div className="space-y-4 p-4 border rounded-md bg-card shadow-sm">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-16 w-full" />
      </div>
    )
  }

  if (requests.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center border rounded-lg bg-card shadow-sm">
        <div className="bg-muted p-4 rounded-full mb-4">
          <Clock className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="text-xl font-semibold">Nenhuma solicitação encontrada</h3>
        <p className="text-muted-foreground mt-2 max-w-sm mx-auto">
          No momento não existem solicitações cirúrgicas pendentes para os filtros aplicados.
        </p>
      </div>
    )
  }

  return (
    <div className="rounded-md border bg-card shadow-sm overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/30">
            <TableHead className="font-semibold text-foreground">Paciente</TableHead>
            <TableHead className="font-semibold text-foreground">Procedimento</TableHead>
            <TableHead className="font-semibold text-foreground">Cirurgião</TableHead>
            <TableHead className="font-semibold text-foreground">Data Prevista</TableHead>
            <TableHead className="font-semibold text-foreground">Status</TableHead>
            <TableHead className="text-right font-semibold text-foreground">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {requests.map((request) => {
            const isCanceled =
              request.status === 'canceled' ||
              request.status === 'canceled_by_hospital' ||
              request.status === 'canceled_by_surgeon'

            return (
              <TableRow
                key={request.id}
                className="hover:bg-muted/20 transition-colors cursor-pointer group"
                onClick={() => onRowClick(request)}
              >
                <TableCell className="font-medium text-foreground">
                  {request.patient_name || 'Não informado'}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {request.procedures?.name || 'Não informado'}
                </TableCell>
                <TableCell className="text-muted-foreground font-medium">
                  {request.profiles?.name || request.profiles?.email || 'Não informado'}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {formatLocalDate(request.requested_date)}
                </TableCell>
                <TableCell>
                  <StatusBadge status={request.status} />
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2 items-center min-h-[40px]">
                    {isCanceled ? (
                      <span className="inline-flex items-center text-xs font-medium text-red-700 bg-red-50 px-2.5 py-1 rounded-md border border-red-200">
                        <X className="w-3.5 h-3.5 mr-1" />
                        Cancelada
                      </span>
                    ) : request.status === 'nursing_confirmed' ? (
                      <span className="inline-flex items-center text-xs font-medium text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
                        <Check className="w-3.5 h-3.5 mr-1" />
                        Agendada
                      </span>
                    ) : (
                      <>
                        {request.status === 'requested' && userRole === 'finance' && (
                          <Button
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation()
                              onQuickAction(request.id, 'budget_approved')
                            }}
                            disabled={false}
                            className="bg-amber-600 hover:bg-amber-700 text-white shadow-sm transition-all"
                          >
                            {actionLoadingId === request.id ? (
                              <Loader2 className="h-4 w-4 mr-1.5 animate-spin" />
                            ) : (
                              <FileCheck className="h-4 w-4 mr-1.5" />
                            )}
                            <span className="hidden sm:inline">Aprovar Orçamento</span>
                            <span className="sm:hidden">Aprovar</span>
                          </Button>
                        )}
                        {request.status === 'budget_approved' && userRole === 'opme' && (
                          <Button
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation()
                              onQuickAction(request.id, 'materials_separated')
                            }}
                            disabled={false}
                            className="bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition-all"
                          >
                            {actionLoadingId === request.id ? (
                              <Loader2 className="h-4 w-4 mr-1.5 animate-spin" />
                            ) : (
                              <Package className="h-4 w-4 mr-1.5" />
                            )}
                            <span className="hidden sm:inline">OPME OK</span>
                            <span className="sm:hidden">OPME</span>
                          </Button>
                        )}
                        {request.status === 'materials_separated' && userRole === 'nursing' && (
                          <Button
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation()
                              onQuickAction(request.id, 'nursing_confirmed')
                            }}
                            disabled={false}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition-all"
                          >
                            {actionLoadingId === request.id ? (
                              <Loader2 className="h-4 w-4 mr-1.5 animate-spin" />
                            ) : (
                              <Check className="h-4 w-4 mr-1.5" />
                            )}
                            <span className="hidden sm:inline">Confirmar Agendamento</span>
                            <span className="sm:hidden">Confirmar</span>
                          </Button>
                        )}
                        {!(request.status === 'requested' && userRole === 'finance') &&
                          !(request.status === 'budget_approved' && userRole === 'opme') &&
                          !(request.status === 'materials_separated' && userRole === 'nursing') &&
                          !isCanceled &&
                          request.status !== 'nursing_confirmed' && (
                            <span className="text-xs font-medium text-muted-foreground/60 px-3 py-1 bg-muted/10 rounded-md border border-transparent group-hover:border-muted-foreground/10 transition-colors">
                              Aguardando
                            </span>
                          )}
                      </>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}
