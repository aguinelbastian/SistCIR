import { useState } from 'react'
import { Plus, Calendar, Stethoscope } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Procedure, ProcedureFormData } from '@/types/procedure'
import { useProcedures } from '@/contexts/ProceduresContext'
import { useFilteredProcedures } from '@/hooks/useFilteredProcedures'
import { ProcedureFilters } from '@/components/procedures/ProcedureFilters'
import { ProcedureTable } from '@/components/procedures/ProcedureTable'
import { ProcedureCards } from '@/components/procedures/ProcedureCards'
import { ProcedureFormDialog } from '@/components/procedures/ProcedureFormDialog'
import { EmptyState } from '@/components/procedures/EmptyState'
import { SurgicalRequestForm } from '@/components/requests/SurgicalRequestForm'
import { Button } from '@/components/ui/button'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'

const ProceduresPage = () => {
  const { procedures, isLoading, addProcedure, updateProcedure, deleteProcedure } = useProcedures()

  const {
    search,
    setSearch,
    priorityFilter,
    setPriorityFilter,
    sortField,
    sortDirection,
    toggleSort,
    filteredAndSorted,
  } = useFilteredProcedures(procedures)

  const [dialogOpen, setDialogOpen] = useState(false)
  const [requestDialogOpen, setRequestDialogOpen] = useState(false)
  const [editingProcedure, setEditingProcedure] = useState<Procedure | null>(null)

  const [procedureToDelete, setProcedureToDelete] = useState<string | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  const handleOpenNew = () => {
    setEditingProcedure(null)
    setDialogOpen(true)
  }

  const handleOpenEdit = (proc: Procedure) => {
    setEditingProcedure(proc)
    setDialogOpen(true)
  }

  const handleSave = async (data: ProcedureFormData) => {
    if (editingProcedure) {
      await updateProcedure(editingProcedure.id, data)
    } else {
      await addProcedure(data)
    }
  }

  const confirmDelete = (id: string) => {
    setProcedureToDelete(id)
  }

  const handleDelete = async (e: React.MouseEvent) => {
    e.preventDefault()
    if (!procedureToDelete) return
    setIsDeleting(true)
    try {
      await deleteProcedure(procedureToDelete)
      setProcedureToDelete(null)
    } catch (e) {
      // Error handled in context
    } finally {
      setIsDeleting(false)
    }
  }

  const showEmptyState = !isLoading && filteredAndSorted.length === 0

  return (
    <div className="flex flex-col h-full space-y-6 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Lista de Procedimentos
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            {!isLoading && `${filteredAndSorted.length} procedimentos encontrados.`}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <Button
            onClick={() => setRequestDialogOpen(true)}
            className="w-full sm:w-auto shadow-sm bg-blue-600 hover:bg-blue-700 text-white active:scale-95 transition-transform"
          >
            <Stethoscope className="mr-2 h-4 w-4" /> Solicitar Cirurgia
          </Button>
          <Link to="/requests" className="w-full sm:w-auto">
            <Button variant="outline" className="w-full bg-white shadow-sm hover:bg-slate-50">
              <Calendar className="mr-2 h-4 w-4" /> Solicitações
            </Button>
          </Link>
          <Button
            onClick={handleOpenNew}
            variant="outline"
            className="active:scale-95 transition-transform w-full sm:w-auto shadow-sm"
          >
            <Plus className="mr-2 h-4 w-4" /> Novo Procedimento
          </Button>
        </div>
      </div>

      <ProcedureFilters
        search={search}
        setSearch={setSearch}
        priorityFilter={priorityFilter}
        setPriorityFilter={setPriorityFilter}
      />

      {showEmptyState ? (
        <EmptyState onAction={handleOpenNew} />
      ) : (
        <>
          <ProcedureTable
            procedures={filteredAndSorted}
            isLoading={isLoading}
            sortField={sortField}
            sortDirection={sortDirection}
            onSort={toggleSort}
            onEdit={handleOpenEdit}
            onDelete={confirmDelete}
          />

          <ProcedureCards
            procedures={filteredAndSorted}
            isLoading={isLoading}
            onEdit={handleOpenEdit}
            onDelete={confirmDelete}
          />
        </>
      )}

      <ProcedureFormDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        initialData={editingProcedure}
        onSubmit={handleSave}
      />

      <SurgicalRequestForm open={requestDialogOpen} onOpenChange={setRequestDialogOpen} />

      <AlertDialog
        open={!!procedureToDelete}
        onOpenChange={(open) => !open && !isDeleting && setProcedureToDelete(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Excluir Procedimento</AlertDialogTitle>
            <AlertDialogDescription>
              Tem certeza que deseja excluir este procedimento? Esta ação não pode ser desfeita.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={isDeleting}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {isDeleting ? 'Excluindo...' : 'Excluir'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

export default ProceduresPage
