import { Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { PriorityFilter } from '@/hooks/useFilteredProcedures'

interface ProcedureFiltersProps {
  search: string
  setSearch: (val: string) => void
  priorityFilter: PriorityFilter
  setPriorityFilter: (val: PriorityFilter) => void
}

export function ProcedureFilters({
  search,
  setSearch,
  priorityFilter,
  setPriorityFilter,
}: ProcedureFiltersProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-6">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
        <Input
          placeholder="Buscar procedimento pelo nome..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 bg-white"
        />
      </div>
      <Select value={priorityFilter} onValueChange={(v) => setPriorityFilter(v as PriorityFilter)}>
        <SelectTrigger className="w-full sm:w-[180px] bg-white">
          <SelectValue placeholder="Prioridade" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todas Prioridades</SelectItem>
          <SelectItem value="high">Alta (8-10)</SelectItem>
          <SelectItem value="medium">Média (4-7)</SelectItem>
          <SelectItem value="low">Baixa (1-3)</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}
