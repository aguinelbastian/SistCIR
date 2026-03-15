import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { StatusBadge } from './Badges'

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

interface ActionModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  request: SurgicalRequestRecord | null
  userRole: string | null
  onUpdateStatus: (id: string, nextStatus: string) => void
}

export function ActionModal({
  open,
  onOpenChange,
  request,
  userRole,
  onUpdateStatus,
}: ActionModalProps) {
  if (!request) return null

  const getActionState = (role: string | null, status: string) => {
    if (role === 'finance' && status === 'requested')
      return { label: 'Aprovar Orçamento', nextStatus: 'budget_approved', disabled: false }
    if (role === 'opme' && status === 'budget_approved')
      return { label: 'Separar Instrumental', nextStatus: 'materials_separated', disabled: false }
    if (role === 'nursing' && status === 'materials_separated')
      return { label: 'Confirmar Enfermagem', nextStatus: 'nursing_confirmed', disabled: false }

    return { label: 'Ação Indisponível', nextStatus: '', disabled: true }
  }

  const { label, nextStatus, disabled } = getActionState(userRole, request.status)

  const handleAction = () => {
    if (!disabled && nextStatus) {
      onUpdateStatus(request.id, nextStatus)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Gerenciar Solicitação</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="grid grid-cols-3 gap-2 border-b pb-3">
            <span className="text-sm font-semibold text-slate-500">Paciente:</span>
            <span id="modal_patient_name" className="col-span-2 text-sm text-slate-900 font-medium">
              {request.patient_name}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 border-b pb-3">
            <span className="text-sm font-semibold text-slate-500">Prontuário:</span>
            <span
              id="modal_medical_record"
              className="col-span-2 text-sm text-slate-900 font-medium"
            >
              {request.medical_record}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 border-b pb-3">
            <span className="text-sm font-semibold text-slate-500 flex items-center">
              Status Atual:
            </span>
            <div className="col-span-2 flex items-center">
              <span id="modal_status" className="hidden">
                {request.status}
              </span>
              <StatusBadge status={request.status} />
            </div>
          </div>
        </div>

        <DialogFooter className="gap-2 sm:gap-0">
          <Button id="modal_close_button" variant="outline" onClick={() => onOpenChange(false)}>
            Fechar
          </Button>
          <Button
            id="modal_action_button"
            disabled={disabled}
            onClick={handleAction}
            className={disabled ? 'bg-slate-100 text-slate-400' : ''}
          >
            {label}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
