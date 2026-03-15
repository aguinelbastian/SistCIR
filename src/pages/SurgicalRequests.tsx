import { useState, useEffect, useCallback } from 'react'
import { format } from 'date-fns'
import { toast } from 'sonner'
import { Plus } from 'lucide-react'
import { supabase } from '@/lib/supabase/client'
import { useAuth } from '@/hooks/use-auth'
import { FilterBar } from '@/components/SurgicalRequests/FilterBar'
import { Button } from '@/components/ui/button'
import {
  SurgicalRequestsTable,
  SurgicalRequestRecord,
} from '@/components/SurgicalRequests/SurgicalRequestsTable'
import { ActionModal } from '@/components/SurgicalRequests/ActionModal'
import { SurgicalRequestForm } from '@/components/requests/SurgicalRequestForm'
import { updateSurgeryStatus } from '@/data-sources/update_surgery_status'

export default function SurgicalRequestDashboard() {
  const { user, role: userRole } = useAuth()
  const [surgical_requests_list, set_surgical_requests_list] = useState<SurgicalRequestRecord[]>([])
  const [loading, setLoading] = useState(true)

  // Filter States
  const [filter_status, set_filter_status] = useState<string | null>(null)
  const [filter_date_from, set_filter_date_from] = useState<Date | null>(null)
  const [filter_date_to, set_filter_date_to] = useState<Date | null>(null)

  // Form State
  const [isFormOpen, setIsFormOpen] = useState(false)

  // Selection & Modal States
  const [modal_open, set_modal_open] = useState(false)
  const [selected_request_id, set_selected_request_id] = useState<string | null>(null)
  const [selected_request_surgeon_id, set_selected_request_surgeon_id] = useState<string | null>(
    null,
  )
  const [selected_request_surgeon_name, set_selected_request_surgeon_name] = useState('')
  const [selected_request_patient_name, set_selected_request_patient_name] = useState('')
  const [selected_request_medical_record, set_selected_request_medical_record] = useState('')
  const [selected_request_status, set_selected_request_status] = useState('')

  // Action Feedback States
  const [update_loading, set_update_loading] = useState(false)
  const [update_error, set_update_error] = useState('')
  const [actionLoadingId, setActionLoadingId] = useState<string | null>(null)

  const applyFilters = useCallback(
    async (showLoading: boolean = true) => {
      if (showLoading) setLoading(true)
      let query = supabase
        .from('surgical_requests')
        .select('*, procedures(name), profiles!fk_surgeon_profile(name, email)')
        .order('requested_date', { ascending: true })

      if (filter_status) {
        if (filter_status === 'canceled') {
          query = query.in('status', ['canceled', 'canceled_by_hospital', 'canceled_by_surgeon'])
        } else {
          query = query.eq('status', filter_status)
        }
      }
      if (filter_date_from) {
        query = query.gte('requested_date', format(filter_date_from, 'yyyy-MM-dd'))
      }
      if (filter_date_to) {
        query = query.lte('requested_date', format(filter_date_to, 'yyyy-MM-dd'))
      }

      const { data, error } = await query

      if (error) {
        toast.error('Erro ao buscar dados', { description: error.message })
      } else {
        set_surgical_requests_list((data as any) || [])
      }
      if (showLoading) setLoading(false)
    },
    [filter_status, filter_date_from, filter_date_to],
  )

  useEffect(() => {
    applyFilters(true)

    const channel = supabase
      .channel('surgical-requests-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'surgical_requests' }, () => {
        applyFilters(false)
      })
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [applyFilters])

  const openRequestModal = (req: SurgicalRequestRecord) => {
    set_selected_request_id(req.id)
    set_selected_request_patient_name(req.patient_name)
    set_selected_request_medical_record(req.medical_record)
    set_selected_request_status(req.status || '')
    set_selected_request_surgeon_id(req.surgeon_id || null)
    set_selected_request_surgeon_name(req.profiles?.name || req.profiles?.email || 'Não informado')
    set_update_error('')
    set_modal_open(true)
  }

  const updateRequestStatus = async (id: string, nextStatus: string) => {
    if (update_loading) return
    set_update_loading(true)
    set_update_error('')
    try {
      await updateSurgeryStatus({ id, new_status: nextStatus })

      let message = 'Status atualizado com sucesso!'
      if (nextStatus.includes('canceled')) {
        message = 'Cirurgia cancelada com sucesso!'
      } else if (
        nextStatus === 'materials_separated' &&
        selected_request_status.includes('canceled')
      ) {
        message = 'Cirurgia reagendada com sucesso!'
      }

      toast.success(message)
      set_modal_open(false)
      await applyFilters(false)
    } catch (err: any) {
      set_update_error(err.message || 'Ocorreu um erro ao atualizar a solicitação.')
      toast.error('Ação não permitida', { description: err.message })
    } finally {
      set_update_loading(false)
    }
  }

  const handleQuickAction = async (id: string, nextStatus: string) => {
    if (actionLoadingId === id) return
    setActionLoadingId(id)
    try {
      await updateSurgeryStatus({ id, new_status: nextStatus })
      toast.success('Status atualizado com sucesso!')
      await applyFilters(false)
    } catch (err: any) {
      toast.error('Ação não permitida', { description: err.message })
    } finally {
      setActionLoadingId(null)
    }
  }

  return (
    <div className="flex flex-col h-full animate-fade-in-up">
      <div className="mb-6 flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div>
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
        <Button onClick={() => setIsFormOpen(true)} className="w-full md:w-auto">
          <Plus className="w-4 h-4 mr-2" /> Agendar Cirurgia
        </Button>
      </div>

      <FilterBar
        statusFilter={filter_status}
        setStatusFilter={set_filter_status}
        dateFrom={filter_date_from}
        setDateFrom={set_filter_date_from}
        dateTo={filter_date_to}
        setDateTo={set_filter_date_to}
        onFilter={() => applyFilters(true)}
      />

      <SurgicalRequestsTable
        requests={surgical_requests_list}
        loading={loading}
        userRole={userRole}
        userId={user?.id}
        onRowClick={openRequestModal}
        onQuickAction={handleQuickAction}
        actionLoadingId={actionLoadingId}
      />

      <ActionModal
        open={modal_open}
        onOpenChange={set_modal_open}
        requestId={selected_request_id}
        surgeonId={selected_request_surgeon_id}
        surgeonName={selected_request_surgeon_name}
        userId={user?.id}
        patientName={selected_request_patient_name}
        medicalRecord={selected_request_medical_record}
        status={selected_request_status}
        userRole={userRole}
        onUpdateStatus={updateRequestStatus}
        updateLoading={update_loading}
        updateError={update_error}
      />

      <SurgicalRequestForm
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        onSuccess={() => applyFilters(false)}
      />
    </div>
  )
}
