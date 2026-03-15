import { useAuth } from '@/hooks/use-auth'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Check, Package, FileCheck, Clock } from 'lucide-react'
import { toast } from 'sonner'
import { supabase } from '@/lib/supabase/client'
import { useEffect, useState } from 'react'

type SurgicalRequest = {
  id: string
  patient_name: string
  procedure_name: string
  date: string
  status:
    | 'pendente_financeiro'
    | 'pendente_opme'
    | 'pendente_enfermagem'
    | 'agendado'
    | 'concluido'
    | 'cancelado'
  created_at: string
}

export function SurgicalRequestsTable() {
  const { role, user } = useAuth()
  const [requests, setRequests] = useState<SurgicalRequest[]>([])
  const [loading, setLoading] = useState(true)

  const isAdmin = role === 'admin'
  const isFinance = role === 'finance' || isAdmin
  const isOpme = role === 'opme' || isAdmin
  const isNursing = role === 'nursing' || isAdmin

  const fetchRequests = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('surgical_requests')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setRequests((data as SurgicalRequest[]) || [])
    } catch (error) {
      console.error('Error fetching requests:', error)
      toast.error('Erro ao carregar solicitações.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (user) {
      fetchRequests()
    }
  }, [user])

  const updateStatus = async (id: string, newStatus: string, actionName: string) => {
    try {
      const { error } = await supabase
        .from('surgical_requests')
        .update({ status: newStatus })
        .eq('id', id)

      if (error) throw error

      toast.success(`${actionName} realizado com sucesso!`)
      fetchRequests()
    } catch (error) {
      console.error(`Error updating status to ${newStatus}:`, error)
      toast.error(`Erro ao tentar ${actionName.toLowerCase()}.`)
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pendente_financeiro':
        return (
          <Badge
            variant="outline"
            className="text-amber-600 bg-amber-50 border-amber-200 shadow-sm"
          >
            Aguardando Financeiro
          </Badge>
        )
      case 'pendente_opme':
        return (
          <Badge variant="outline" className="text-blue-600 bg-blue-50 border-blue-200 shadow-sm">
            Aguardando OPME
          </Badge>
        )
      case 'pendente_enfermagem':
        return (
          <Badge
            variant="outline"
            className="text-purple-600 bg-purple-50 border-purple-200 shadow-sm"
          >
            Aguardando Enfermagem
          </Badge>
        )
      case 'agendado':
        return (
          <Badge
            variant="outline"
            className="text-emerald-600 bg-emerald-50 border-emerald-200 shadow-sm"
          >
            Agendado
          </Badge>
        )
      case 'concluido':
        return (
          <Badge variant="default" className="bg-slate-800 shadow-sm">
            Concluído
          </Badge>
        )
      case 'cancelado':
        return (
          <Badge variant="destructive" className="shadow-sm">
            Cancelado
          </Badge>
        )
      default:
        return (
          <Badge variant="secondary" className="shadow-sm">
            {status}
          </Badge>
        )
    }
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
          No momento não existem solicitações cirúrgicas pendentes para o seu setor.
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
            <TableHead className="font-semibold text-foreground">Data Prevista</TableHead>
            <TableHead className="font-semibold text-foreground">Status</TableHead>
            <TableHead className="text-right font-semibold text-foreground">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {requests.map((request) => (
            <TableRow key={request.id} className="hover:bg-muted/20 transition-colors">
              <TableCell className="font-medium text-foreground">
                {request.patient_name || 'Não informado'}
              </TableCell>
              <TableCell className="text-muted-foreground">
                {request.procedure_name || 'Não informado'}
              </TableCell>
              <TableCell className="text-muted-foreground">
                {request.date ? new Date(request.date).toLocaleDateString('pt-BR') : 'Não definida'}
              </TableCell>
              <TableCell>{getStatusBadge(request.status)}</TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-2 items-center min-h-[40px]">
                  {isFinance && request.status === 'pendente_financeiro' && (
                    <Button
                      size="sm"
                      onClick={() => updateStatus(request.id, 'pendente_opme', 'Aprovar Orçamento')}
                      className="bg-amber-600 hover:bg-amber-700 text-white shadow-sm transition-all"
                    >
                      <FileCheck className="h-4 w-4 mr-1.5" />
                      Aprovar
                    </Button>
                  )}
                  {isOpme && request.status === 'pendente_opme' && (
                    <Button
                      size="sm"
                      onClick={() =>
                        updateStatus(request.id, 'pendente_enfermagem', 'Separar Material')
                      }
                      className="bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition-all"
                    >
                      <Package className="h-4 w-4 mr-1.5" />
                      Separar OPME
                    </Button>
                  )}
                  {isNursing && request.status === 'pendente_enfermagem' && (
                    <Button
                      size="sm"
                      onClick={() => updateStatus(request.id, 'agendado', 'Confirmar Agendamento')}
                      className="bg-purple-600 hover:bg-purple-700 text-white shadow-sm transition-all"
                    >
                      <Check className="h-4 w-4 mr-1.5" />
                      Confirmar
                    </Button>
                  )}
                  {!(
                    (isFinance && request.status === 'pendente_financeiro') ||
                    (isOpme && request.status === 'pendente_opme') ||
                    (isNursing && request.status === 'pendente_enfermagem')
                  ) && (
                    <span className="text-xs font-medium text-muted-foreground/60 px-3 py-1 bg-muted/20 rounded-md">
                      Nenhuma ação pendente
                    </span>
                  )}
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
