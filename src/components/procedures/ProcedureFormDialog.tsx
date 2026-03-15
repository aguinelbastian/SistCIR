import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Procedure, ProcedureFormData } from '@/types/procedure'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'

const formSchema = z.object({
  name: z.string().min(2, 'O nome deve ter pelo menos 2 caracteres.'),
  setup_time_minutes: z.coerce.number().min(1, 'Tempo deve ser maior que zero.'),
  surgical_time_minutes: z.coerce.number().min(1, 'Tempo deve ser maior que zero.'),
  priority_weight: z.coerce.number().min(1, 'Mínimo 1').max(10, 'Máximo 10'),
})

interface ProcedureFormDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  initialData?: Procedure | null
  onSubmit: (data: ProcedureFormData) => void
}

export function ProcedureFormDialog({
  open,
  onOpenChange,
  initialData,
  onSubmit,
}: ProcedureFormDialogProps) {
  const isEditing = !!initialData

  const form = useForm<ProcedureFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      setup_time_minutes: 15,
      surgical_time_minutes: 60,
      priority_weight: 5,
    },
  })

  useEffect(() => {
    if (open && initialData) {
      form.reset(initialData)
    } else if (open && !initialData) {
      form.reset({
        name: '',
        setup_time_minutes: 15,
        surgical_time_minutes: 60,
        priority_weight: 5,
      })
    }
  }, [open, initialData, form])

  const handleSubmit = (values: ProcedureFormData) => {
    onSubmit(values)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{isEditing ? 'Editar Procedimento' : 'Novo Procedimento'}</DialogTitle>
          <DialogDescription>
            {isEditing
              ? 'Atualize os detalhes do procedimento abaixo.'
              : 'Preencha os dados do novo procedimento cirúrgico.'}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4 py-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nome do Procedimento</FormLabel>
                  <FormControl>
                    <Input placeholder="Ex: Apendicectomia" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="setup_time_minutes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Setup (min)</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="surgical_time_minutes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Cirúrgico (min)</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="priority_weight"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Peso de Prioridade (1-10)</FormLabel>
                  <FormControl>
                    <Input type="number" min={1} max={10} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter className="pt-4">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                Cancelar
              </Button>
              <Button type="submit" className="active:scale-95 transition-transform">
                {isEditing ? 'Salvar Alterações' : 'Criar Procedimento'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
