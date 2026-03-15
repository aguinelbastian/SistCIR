import { Edit, Trash2 } from 'lucide-react'
import { Procedure } from '@/types/procedure'
import { ProcedureBadge } from './ProcedureBadge'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'

interface ProcedureCardsProps {
  procedures: Procedure[]
  isLoading: boolean
  onEdit: (procedure: Procedure) => void
  onDelete: (id: string) => void
}

export function ProcedureCards({ procedures, isLoading, onEdit, onDelete }: ProcedureCardsProps) {
  if (isLoading) {
    return (
      <div className="flex flex-col gap-4 md:hidden">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i} className="shadow-sm">
            <CardContent className="p-4 flex flex-col gap-3">
              <Skeleton className="h-5 w-3/4" />
              <div className="flex justify-between">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-6 w-16 rounded-full" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  if (procedures.length === 0) return null

  return (
    <div className="flex flex-col gap-4 md:hidden">
      {procedures.map((proc) => (
        <Card key={proc.id} className="shadow-sm hover:shadow transition-shadow">
          <CardContent className="p-4">
            <div className="flex justify-between items-start mb-3">
              <h3 className="font-semibold text-primary leading-tight">{proc.name}</h3>
              <ProcedureBadge weight={proc.priority_weight} />
            </div>

            <div className="flex text-sm text-slate-500 mb-4 gap-4">
              <div>
                <span className="font-medium text-slate-700">Setup:</span> {proc.setup_time_minutes}
                m
              </div>
              <div>
                <span className="font-medium text-slate-700">Cirurgia:</span>{' '}
                {proc.surgical_time_minutes}m
              </div>
            </div>

            <div className="flex gap-2 justify-end mt-auto pt-2 border-t border-slate-100">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onEdit(proc)}
                className="flex-1 text-slate-600"
              >
                <Edit className="h-4 w-4 mr-2" />
                Editar
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onDelete(proc.id)}
                className="flex-1 text-destructive border-red-100 hover:bg-red-50"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Excluir
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
