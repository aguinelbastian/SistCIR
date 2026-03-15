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
import { Loader2, X, RefreshCw } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ActionModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  requestId: string | null
  surgeonId?: string | null
  surgeonName?: string | null
  userId?: string | null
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
  surgeonName,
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

  const isCanceled =
    status === 'canceled' || status === 'canceled_by_hospital' || status === 'canceled_by_surgeon'
  const isCompleted = status === 'nursing_confirmed'

  const showFinanceAction = status === 'requested' && userRole === 'finance'
  const showOpmeAction = status === 'budget_approved' && userRole === 'opme'
  const showNursingAction = status === 'materials_separated' && userRole === 'nursing'

  const showCancelAction = !isCanceled && (userRole === 'nursing' || userId === surgeonId)

  const showRescheduleAction =
    (status === 'canceled_by_hospital' && userRole === 'nursing') ||
    (status === 'canceled_by_surgeon' && userId === surgeonId)

  const handleCancel = () => {
    const nextStatus = userRole === 'nursing' ? 'canceled_by_hospital' : 'canceled_by_surgeon'
    onUpdateStatus(requestId, nextStatus)
  }

  const handleReschedule = () => {
    onUpdateStatus(requestId, 'materials_separated')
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
            <span className="text-sm font-semibold text-slate-500">Cirurgião:</span>
            <span className="col-span-2 text-sm text-slate-900 font-medium">
              {surgeonName || 'Não informado'}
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
          <div className="flex w-full sm:w-auto">
            {showCancelAction && (
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button
                    variant="destructive"
                    type="button"
                    disabled={updateLoading}
                    className="w-full sm:w-auto"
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
                      onClick={handleCancel}
                      className="bg-red-600 hover:bg-red-700 text-white"
                    >
                      Sim, cancelar cirurgia
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            )}
          </div>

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

            {showRescheduleAction && (
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button
                    type="button"
                    disabled={updateLoading}
                    className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white"
                  >
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Reagendar
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Reagendar Cirurgia (Fast-Track)</AlertDialogTitle>
                    <AlertDialogDescription>
                      Esta ação é um "Fast-Track" e pulará as etapas iniciais de aprovação, movendo
                      a cirurgia diretamente para a separação de materiais. Deseja continuar?
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Voltar</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={handleReschedule}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white"
                    >
                      Sim, reagendar
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            )}

            {showFinanceAction && (
              <Button
                disabled={updateLoading}
                onClick={() => onUpdateStatus(requestId, 'budget_approved')}
                className="w-full sm:w-auto bg-amber-600 hover:bg-amber-700 text-white"
              >
                {updateLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  'Aprovar Orçamento'
                )}
              </Button>
            )}

            {showOpmeAction && (
              <Button
                disabled={updateLoading}
                onClick={() => onUpdateStatus(requestId, 'materials_separated')}
                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white"
              >
                {updateLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'OPME OK'}
              </Button>
            )}

            {showNursingAction && (
              <Button
                disabled={updateLoading}
                onClick={() => onUpdateStatus(requestId, 'nursing_confirmed')}
                className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white"
              >
                {updateLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  'Confirmar Agendamento'
                )}
              </Button>
            )}

            {!showFinanceAction &&
              !showOpmeAction &&
              !showNursingAction &&
              !showRescheduleAction &&
              !isCanceled &&
              !isCompleted && (
                <div className="inline-flex h-10 items-center justify-center rounded-md px-4 py-2 text-sm font-medium border w-full sm:w-auto bg-slate-50 text-slate-500 border-slate-200">
                  Ação Indisponível
                </div>
              )}

            {isCompleted && (
              <div className="inline-flex h-10 items-center justify-center rounded-md px-4 py-2 text-sm font-medium border w-full sm:w-auto bg-emerald-50 text-emerald-700 border-emerald-200">
                Cirurgia Agendada
              </div>
            )}

            {isCanceled && !showRescheduleAction && (
              <div className="inline-flex h-10 items-center justify-center rounded-md px-4 py-2 text-sm font-medium border w-full sm:w-auto bg-red-50 text-red-700 border-red-200">
                Cirurgia Cancelada
              </div>
            )}
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
