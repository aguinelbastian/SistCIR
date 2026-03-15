import { useState, useEffect } from 'react'
import { format } from 'date-fns'
import {
  fetchSurgicalRequestsList,
  SurgicalRequestListRecord,
} from '@/data-sources/surgical_requests_list'
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'

export default function SurgicalRequestsPage() {
  const [requests, setRequests] = useState<SurgicalRequestListRecord[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchSurgicalRequestsList().then((data) => {
      setRequests(data)
      setIsLoading(false)
    })
  }, [])

  const safeFormatDate = (dateStr: string) => {
    try {
      const d = new Date(dateStr.includes('T') ? dateStr : `${dateStr}T12:00:00Z`)
      return format(d, 'dd/MM/yyyy')
    } catch {
      return dateStr
    }
  }

  return (
    <div className="flex flex-col h-full space-y-6 animate-fade-in-up">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Solicitações Cirúrgicas
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Lista de agendamentos e solicitações pendentes.
        </p>
      </div>

      <div className="border rounded-lg bg-white overflow-hidden shadow-sm">
        <Table>
          <TableHeader className="bg-slate-50">
            <TableRow>
              <TableHead>Paciente</TableHead>
              <TableHead>Prontuário</TableHead>
              <TableHead>Procedimento</TableHead>
              <TableHead>Data Solicitada</TableHead>
              <TableHead>Horário</TableHead>
              <TableHead>Prioridade</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array.from({ length: 3 }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell>
                    <Skeleton className="h-4 w-32" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-4 w-20" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-4 w-40" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-4 w-24" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-4 w-20" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-6 w-16 rounded-full" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-6 w-20 rounded-full" />
                  </TableCell>
                </TableRow>
              ))
            ) : requests.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-8 text-slate-500">
                  Nenhuma solicitação encontrada.
                </TableCell>
              </TableRow>
            ) : (
              requests.map((req) => (
                <TableRow key={req.id} className="hover:bg-slate-50 transition-colors">
                  <TableCell className="font-medium text-slate-900">{req.patient_name}</TableCell>
                  <TableCell className="text-slate-500">{req.medical_record}</TableCell>
                  <TableCell>{req.procedure_name || 'N/A'}</TableCell>
                  <TableCell>{safeFormatDate(req.requested_date)}</TableCell>
                  <TableCell>
                    {req.slot_start_time.slice(0, 5)} - {req.slot_end_time.slice(0, 5)}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        req.priority_level.toLowerCase() === 'high' ? 'destructive' : 'secondary'
                      }
                    >
                      {req.priority_level}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={req.status === 'scheduled' ? 'default' : 'outline'}
                      className="capitalize"
                    >
                      {req.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
