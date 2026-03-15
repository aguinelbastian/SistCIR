import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import { StatusBadge } from './Badges'
import { Loader2, X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ActionModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  requestId: string | null
  surgeonId?: string | null
  userId?: string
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
  surgeonId,
  userId,
  patientName,
  medicalRecord,
  status,
  userRole,
  onUpdateStatus,
  updateLoading,
  updateError,
}: ActionModalProps) {
  if (!requestId) return null

  const getActionState = (currentStatus: string) => {
    if (currentStatus === 'requested')
      return {
        label: 'Aprovar Orçamento',
        nextStatus: 'budget_approved',
        disabled: false,
        isCompleted: false,
      }
    if (currentStatus === 'budget_approved')
      return {
        label: 'Separar Material',
        nextStatus: 'materials_separated',
        disabled: false,
        isCompleted: false,
      }
    if (currentStatus === 'materials_separated')
      return {
        label: 'Confirmar Agendamento',
        nextStatus: 'nursing_confirmed',
        disabled: false,
        isCompleted: false,
      }
    if (currentStatus === 'nursing_confirmed')
      return { label: 'Fluxo Concluído', nextStatus: '', disabled: false, isCompleted: true }
    if (currentStatus === 'canceled')
      return {
        label: 'Cirurgia Cancelada',
        nextStatus: '',
        disabled: true,
        isCompleted: true,
        isCanceled: true,
      }

    return { label: 'Ação Indisponível', nextStatus: '', disabled: true, isCompleted: false }
  }

  const { label, nextStatus, disabled, isCompleted, isCanceled } = getActionState(status)

  const handleAction = () => {
    if (!disabled && nextStatus && !updateLoading) {
      onUpdateStatus(requestId, nextStatus)
    }
  }

  const canCancel =
    status !== 'canceled' &&
    (userId === surgeonId || userRole === 'nursing' || userRole === 'admin')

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

        <DialogFooter className="sm:justify-between w-full mt-2 flex-col sm:flex-row gap-3">
          {canCancel ? (
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  variant="destructive"
                  type="button"
                  disabled={updateLoading}
                  className="w-full sm:w-auto order-last sm:order-first"
                >
                  <X className="w-4 h-4 mr-2" />
                  Cancelar Cirurgia
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Cancelar Cirurgia</AlertDialogTitle>
                  <AlertDialogDescription>
                    Tem certeza que deseja cancelar esta cirurgia? Esta ação notificará todos os
                    setores e não pode ser desfeita.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Voltar</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={() => onUpdateStatus(requestId, 'canceled')}
                    className="bg-red-600 hover:bg-red-700 text-white"
                  >
                    Sim, cancelar cirurgia
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          ) : (
            <div className="hidden sm:block"></div>
          )}

          <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
            <Button
              id="modal_close_button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={updateLoading}
              className="w-full sm:w-auto"
            >
              Fechar
            </Button>
            {!isCompleted ? (
              <Button
                id="modal_action_button"
                disabled={disabled || updateLoading}
                onClick={handleAction}
                className={cn(
                  'w-full sm:w-auto',
                  disabled || updateLoading
                    ? 'bg-slate-100 text-slate-400 hover:bg-slate-100 hover:text-slate-400'
                    : '',
                )}
              >
                {updateLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {updateLoading ? 'Processando...' : label}
              </Button>
            ) : (
              <div
                className={cn(
                  'inline-flex h-10 items-center justify-center rounded-md px-4 py-2 text-sm font-medium border w-full sm:w-auto',
                  isCanceled
                    ? 'bg-red-50 text-red-700 border-red-200'
                    : 'bg-emerald-50 text-emerald-700 border-emerald-200',
                )}
              >
                {label}
              </div>
            )}
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
