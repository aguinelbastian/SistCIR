import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { CalendarIcon, Loader2 } from 'lucide-react'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Calendar } from '@/components/ui/calendar'
import { cn } from '@/lib/utils'
import { fetchProceduresList, ProcedureListRecord } from '@/data-sources/procedures_list'
import {
  insertSurgicalRequest,
  InsertSurgicalRequestPayload,
} from '@/data-sources/insert_surgical_request'
import { useAuth } from '@/hooks/use-auth'

const formSchema = z.object({
  procedure_id: z.string({ required_error: 'Selecione um procedimento' }),
  patient_name: z.string().min(1, 'O nome do paciente é obrigatório'),
  medical_record: z.string().min(1, 'O prontuário é obrigatório'),
  requested_date: z.date({ required_error: 'A data da cirurgia é obrigatória' }),
  slot_start_time: z.string().min(1, 'Horário de início é obrigatório'),
  slot_end_time: z.string().min(1, 'Horário de fim é obrigatório'),
  priority_level: z.string({ required_error: 'Selecione a prioridade' }),
})

type FormData = z.infer<typeof formSchema>

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess?: () => void
}

export function SurgicalRequestForm({ open, onOpenChange, onSuccess }: Props) {
  const { user } = useAuth()
  const [procedures, setProcedures] = useState<ProcedureListRecord[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      patient_name: '',
      medical_record: '',
      slot_start_time: '',
      slot_end_time: '',
    },
  })

  useEffect(() => {
    let isMounted = true

    const loadProcedures = async () => {
      if (!open) return

      setIsLoading(true)
      try {
        const data = await fetchProceduresList()
        if (isMounted) {
          setProcedures(data)
        }
      } catch (error) {
        console.error('Failed to load procedures:', error)
        if (isMounted) {
          toast.error('Erro ao carregar lista de procedimentos')
        }
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    if (open) {
      loadProcedures()
      form.reset()
    }

    return () => {
      isMounted = false
    }
  }, [open, form])

  const onSubmit = async (data: FormData) => {
    if (!user) {
      toast.error('Usuário não autenticado. Faça login para continuar.')
      return
    }

    setIsSubmitting(true)
    try {
      const payload: InsertSurgicalRequestPayload = {
        patient_name: data.patient_name,
        medical_record: data.medical_record,
        procedure_id: data.procedure_id,
        surgeon_id: user.id,
        requested_date: format(data.requested_date, 'yyyy-MM-dd'),
        slot_start_time:
          data.slot_start_time.length === 5 ? `${data.slot_start_time}:00` : data.slot_start_time,
        slot_end_time:
          data.slot_end_time.length === 5 ? `${data.slot_end_time}:00` : data.slot_end_time,
        priority_level: parseInt(data.priority_level, 10),
        status: 'requested',
      }

      await insertSurgicalRequest(payload)

      form.reset()
      toast.success('Solicitação enviada com sucesso')
      if (onSuccess) onSuccess()
      onOpenChange(false)
    } catch (error) {
      console.error('Failed to submit surgical request:', error)
      toast.error('Ocorreu um erro ao enviar a solicitação. Verifique os dados e tente novamente.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Solicitação de Cirurgia</DialogTitle>
          <DialogDescription>
            Preencha os detalhes para solicitar uma nova cirurgia.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-2">
            <FormField
              control={form.control}
              name="procedure_id"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Procedimento</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    value={field.value}
                    disabled={isLoading || isSubmitting}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue
                          placeholder={isLoading ? 'Carregando...' : 'Selecione o procedimento'}
                        />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {procedures.map((p) => (
                        <SelectItem key={p.id} value={p.id}>
                          {p.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="patient_name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nome do Paciente</FormLabel>
                  <FormControl>
                    <Input placeholder="Nome completo" disabled={isSubmitting} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="medical_record"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Prontuário</FormLabel>
                  <FormControl>
                    <Input placeholder="Número do prontuário" disabled={isSubmitting} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="requested_date"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Data da Cirurgia</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={'outline'}
                          disabled={isSubmitting}
                          className={cn(
                            'w-full pl-3 text-left font-normal',
                            !field.value && 'text-muted-foreground',
                          )}
                        >
                          {field.value ? (
                            format(field.value, 'PPP', { locale: ptBR })
                          ) : (
                            <span>Selecione uma data</span>
                          )}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="slot_start_time"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Horário Início</FormLabel>
                    <FormControl>
                      <Input type="time" disabled={isSubmitting} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="slot_end_time"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Horário Fim</FormLabel>
                    <FormControl>
                      <Input type="time" disabled={isSubmitting} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="priority_level"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Prioridade</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    value={field.value}
                    disabled={isSubmitting}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione a prioridade" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="1">1 (Baixa)</SelectItem>
                      <SelectItem value="2">2 (Média)</SelectItem>
                      <SelectItem value="3">3 (Alta)</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-end pt-4 gap-2">
              <Button
                type="button"
                variant="ghost"
                onClick={() => onOpenChange(false)}
                disabled={isSubmitting}
              >
                Cancelar
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  'Solicitar Cirurgia'
                )}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
