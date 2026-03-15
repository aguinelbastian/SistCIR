import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { StatusBadge } from './Badges'
import { Loader2 } from 'lucide-react'

interface ActionModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  requestId: string | null
  patientName: string
  medicalRecord: string
  status: string
  userRole: string | null
  onUpdateStatus: (id: string, nextStatus: string) => void
  updateLoading: boolean
  updateError: string
}

export function ActionModal({
  open,
  onOpenChange,
  requestId,
  patientName,
  medicalRecord,
  status,
  userRole,
  onUpdateStatus,
  updateLoading,
  updateError,
}: ActionModalProps) {
  if (!requestId) return null

  const getActionState = (role: string | null, currentStatus: string) => {
    const isAdmin = role === 'admin'

    if ((role === 'finance' || isAdmin) && currentStatus === 'requested')
      return { label: 'Aprovar Orçamento', nextStatus: 'budget_approved', disabled: false }
    if ((role === 'opme' || isAdmin) && currentStatus === 'budget_approved')
      return { label: 'Separar Material', nextStatus: 'materials_separated', disabled: false }
    if ((role === 'nursing' || isAdmin) && currentStatus === 'materials_separated')
      return { label: 'Confirmar Agendamento', nextStatus: 'nursing_confirmed', disabled: false }

    return { label: 'Ação Indisponível', nextStatus: '', disabled: true }
  }

  const { label, nextStatus, disabled } = getActionState(userRole, status)

  const handleAction = () => {
    if (!disabled && nextStatus && !updateLoading) {
      onUpdateStatus(requestId, nextStatus)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Gerenciar Solicitação</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {updateError && (
            <div className="bg-red-50 text-red-600 p-3 rounded-md text-sm border border-red-100">
              {updateError}
            </div>
          )}

          <div className="grid grid-cols-3 gap-2 border-b pb-3">
            <span className="text-sm font-semibold text-slate-500">Paciente:</span>
            <span id="modal_patient_name" className="col-span-2 text-sm text-slate-900 font-medium">
              {patientName}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 border-b pb-3">
            <span className="text-sm font-semibold text-slate-500">Prontuário:</span>
            <span
              id="modal_medical_record"
              className="col-span-2 text-sm text-slate-900 font-medium"
            >
              {medicalRecord}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 border-b pb-3">
            <span className="text-sm font-semibold text-slate-500 flex items-center">
              Status Atual:
            </span>
            <div className="col-span-2 flex items-center">
              <span id="modal_status" className="hidden">
                {status}
              </span>
              <StatusBadge status={status} />
            </div>
          </div>
        </div>

        <DialogFooter className="gap-2 sm:gap-0">
          <Button
            id="modal_close_button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={updateLoading}
          >
            Fechar
          </Button>
          <Button
            id="modal_action_button"
            disabled={disabled || updateLoading}
            onClick={handleAction}
            className={disabled || updateLoading ? 'bg-slate-100 text-slate-400' : ''}
          >
            {updateLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {updateLoading ? 'Processando...' : label}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
