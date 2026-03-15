import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { DatePicker } from '@/components/ui/date-picker'
import { Filter } from 'lucide-react'

interface FilterBarProps {
  statusFilter: string | null
  setStatusFilter: (val: string | null) => void
  dateFrom: Date | null
  setDateFrom: (d: Date | null) => void
  dateTo: Date | null
  setDateTo: (d: Date | null) => void
  onFilter: () => void
}

export function FilterBar({
  statusFilter,
  setStatusFilter,
  dateFrom,
  setDateFrom,
  dateTo,
  setDateTo,
  onFilter,
}: FilterBarProps) {
  return (
    <div className="bg-white border rounded-lg p-4 shadow-sm mb-6 flex flex-col md:flex-row gap-4 items-end">
      <div className="w-full md:w-64">
        <label className="text-xs font-semibold text-slate-500 mb-1.5 block">Status</label>
        <Select
          value={statusFilter || 'all'}
          onValueChange={(val) => setStatusFilter(val === 'all' ? null : val)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Selecione o status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos</SelectItem>
            <SelectItem value="requested">Solicitada</SelectItem>
            <SelectItem value="budget_approved">Orçamento Aprovado</SelectItem>
            <SelectItem value="materials_separated">Material Separado</SelectItem>
            <SelectItem value="nursing_confirmed">Agendamento Confirmado</SelectItem>
            <SelectItem value="canceled">Cancelada</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="w-full md:w-48">
        <label className="text-xs font-semibold text-slate-500 mb-1.5 block">Data Início</label>
        <DatePicker
          id="filter_date_from"
          date={dateFrom || undefined}
          setDate={(d) => setDateFrom(d || null)}
          placeholder="Selecionar..."
        />
      </div>

      <div className="w-full md:w-48">
        <label className="text-xs font-semibold text-slate-500 mb-1.5 block">Data Fim</label>
        <DatePicker
          id="filter_date_to"
          date={dateTo || undefined}
          setDate={(d) => setDateTo(d || null)}
          placeholder="Selecionar..."
        />
      </div>

      <div className="w-full md:w-auto">
        <Button
          id="filter_button"
          onClick={onFilter}
          className="w-full md:w-auto hover:bg-slate-800 transition-colors"
        >
          <Filter className="w-4 h-4 mr-2" />
          Filtrar
        </Button>
      </div>
    </div>
  )
}
