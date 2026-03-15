import { MoreHorizontal, Edit, Trash2, ArrowUpDown } from 'lucide-react'
import { Procedure } from '@/types/procedure'
import { SortField, SortDirection } from '@/hooks/useFilteredProcedures'
import { ProcedureBadge } from './ProcedureBadge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Skeleton } from '@/components/ui/skeleton'

interface ProcedureTableProps {
  procedures: Procedure[]
  isLoading: boolean
  sortField: SortField
  sortDirection: SortDirection
  onSort: (field: SortField) => void
  onEdit: (procedure: Procedure) => void
  onDelete: (id: string) => void
}

export function ProcedureTable({
  procedures,
  isLoading,
  sortField,
  sortDirection,
  onSort,
  onEdit,
  onDelete,
}: ProcedureTableProps) {
  if (isLoading) {
    return (
      <div className="border rounded-lg bg-white overflow-hidden shadow-sm hidden md:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nome</TableHead>
              <TableHead>Setup</TableHead>
              <TableHead>Cirúrgico</TableHead>
              <TableHead>Prioridade</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {Array.from({ length: 5 }).map((_, i) => (
              <TableRow key={i}>
                <TableCell>
                  <Skeleton className="h-4 w-48" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-4 w-16" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-4 w-16" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-6 w-20 rounded-full" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-8 w-8 rounded-md" />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    )
  }

  if (procedures.length === 0) {
    return null // Handled by empty state in parent
  }

  return (
    <div className="border rounded-lg bg-white overflow-hidden shadow-sm hidden md:block">
      <Table>
        <TableHeader className="bg-slate-50">
          <TableRow>
            <TableHead
              className="cursor-pointer hover:bg-slate-100 transition-colors group"
              onClick={() => onSort('name')}
            >
              <div className="flex items-center gap-2">
                Nome
                <ArrowUpDown
                  className={`h-4 w-4 ${sortField === 'name' ? 'text-primary' : 'text-slate-300 group-hover:text-slate-400'}`}
                />
              </div>
            </TableHead>
            <TableHead>Tempo de Setup</TableHead>
            <TableHead>Tempo Cirúrgico</TableHead>
            <TableHead
              className="cursor-pointer hover:bg-slate-100 transition-colors group"
              onClick={() => onSort('priority_weight')}
            >
              <div className="flex items-center gap-2">
                Peso de Prioridade
                <ArrowUpDown
                  className={`h-4 w-4 ${sortField === 'priority_weight' ? 'text-primary' : 'text-slate-300 group-hover:text-slate-400'}`}
                />
              </div>
            </TableHead>
            <TableHead className="text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {procedures.map((proc) => (
            <TableRow key={proc.id} className="hover:bg-slate-50 transition-colors">
              <TableCell className="font-semibold text-primary">{proc.name}</TableCell>
              <TableCell className="text-slate-600">{proc.setup_time_minutes} min</TableCell>
              <TableCell className="text-slate-600">{proc.surgical_time_minutes} min</TableCell>
              <TableCell>
                <ProcedureBadge weight={proc.priority_weight} />
              </TableCell>
              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-slate-100">
                      <MoreHorizontal className="h-4 w-4 text-slate-500" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-[160px]">
                    <DropdownMenuItem onClick={() => onEdit(proc)} className="cursor-pointer">
                      <Edit className="h-4 w-4 mr-2 text-slate-500" />
                      Editar
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => onDelete(proc.id)}
                      className="cursor-pointer text-destructive focus:text-destructive"
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Excluir
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
