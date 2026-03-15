import { useState, useEffect, useCallback } from 'react'
import { format } from 'date-fns'
import { toast } from 'sonner'
import { supabase } from '@/lib/supabase/client'
import { useAuth } from '@/hooks/use-auth'
import { FilterBar } from '@/components/SurgicalRequests/FilterBar'
import { SurgicalRequestsTable } from '@/components/SurgicalRequests/SurgicalRequestsTable'
import { ActionModal, SurgicalRequestRecord } from '@/components/SurgicalRequests/ActionModal'

export default function SurgicalRequestsPage() {
  const { userRole } = useAuth()
  const [requests, setRequests] = useState<SurgicalRequestRecord[]>([])
  const [loading, setLoading] = useState(true)

  // Filters
  const [statusFilter, setStatusFilter] = useState('all')
  const [dateFrom, setDateFrom] = useState<Date>()
  const [dateTo, setDateTo] = useState<Date>()

  // Modal State
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedRequest, setSelectedRequest] = useState<SurgicalRequestRecord | null>(null)

  const fetchRequests = useCallback(async () => {
    setLoading(true)
    let query = supabase
      .from('surgical_requests')
      .select('*, procedures(name)')
      .order('requested_date', { ascending: true })

    if (statusFilter && statusFilter !== 'all') {
      query = query.eq('status', statusFilter)
    }
    if (dateFrom) {
      query = query.gte('requested_date', format(dateFrom, 'yyyy-MM-dd'))
    }
    if (dateTo) {
      query = query.lte('requested_date', format(dateTo, 'yyyy-MM-dd'))
    }

    const { data, error } = await query

    if (error) {
      toast.error('Erro ao buscar dados', { description: error.message })
    } else {
      setRequests((data as any) || [])
    }
    setLoading(false)
  }, [statusFilter, dateFrom, dateTo])

  useEffect(() => {
    fetchRequests()
  }, [fetchRequests])

  const handleActionClick = (req: SurgicalRequestRecord) => {
    setSelectedRequest(req)
    setModalOpen(true)
  }

  const handleUpdateStatus = async (id: string, nextStatus: string) => {
    setModalOpen(false)
    const { error } = await supabase
      .from('surgical_requests')
      .update({ status: nextStatus as any })
      .eq('id', id)

    if (error) {
      toast.error('Ação não permitida', { description: error.message })
    } else {
      toast.success('Status atualizado com sucesso!')
      fetchRequests()
    }
  }

  return (
    <div className="flex flex-col h-full animate-fade-in-up">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Painel de Cirurgias</h1>
        <p className="text-sm text-slate-500 mt-1">
          Acompanhamento e gestão das solicitações cirúrgicas.
          {userRole && (
            <span className="ml-1 font-medium text-slate-700 bg-slate-100 px-2 py-0.5 rounded-full capitalize">
              Acesso: {userRole}
            </span>
          )}
        </p>
      </div>

      <FilterBar
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        dateFrom={dateFrom}
        setDateFrom={setDateFrom}
        dateTo={dateTo}
        setDateTo={setDateTo}
        onFilter={fetchRequests}
      />

      <SurgicalRequestsTable
        requests={requests}
        loading={loading}
        onActionClick={handleActionClick}
      />

      <ActionModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        request={selectedRequest}
        userRole={userRole}
        onUpdateStatus={handleUpdateStatus}
      />
    </div>
  )
}
