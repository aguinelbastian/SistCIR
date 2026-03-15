import { useState, useMemo } from 'react'
import { Procedure } from '@/types/procedure'

export type SortField = 'name' | 'priority_weight'
export type SortDirection = 'asc' | 'desc'
export type PriorityFilter = 'all' | 'high' | 'medium' | 'low'

export function useFilteredProcedures(procedures: Procedure[]) {
  const [search, setSearch] = useState('')
  const [priorityFilter, setPriorityFilter] = useState<PriorityFilter>('all')
  const [sortField, setSortField] = useState<SortField>('name')
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc')

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortField(field)
      setSortDirection('asc')
    }
  }

  const filteredAndSorted = useMemo(() => {
    let result = [...procedures]

    // Search
    if (search) {
      const lowerSearch = search.toLowerCase()
      result = result.filter((p) => p.name.toLowerCase().includes(lowerSearch))
    }

    // Filter Priority
    if (priorityFilter !== 'all') {
      result = result.filter((p) => {
        if (priorityFilter === 'high') return p.priority_weight >= 8
        if (priorityFilter === 'medium') return p.priority_weight >= 4 && p.priority_weight <= 7
        if (priorityFilter === 'low') return p.priority_weight <= 3
        return true
      })
    }

    // Sort
    result.sort((a, b) => {
      let comparison = 0
      if (sortField === 'name') {
        comparison = a.name.localeCompare(b.name)
      } else if (sortField === 'priority_weight') {
        comparison = a.priority_weight - b.priority_weight
      }
      return sortDirection === 'asc' ? comparison : -comparison
    })

    return result
  }, [procedures, search, priorityFilter, sortField, sortDirection])

  return {
    search,
    setSearch,
    priorityFilter,
    setPriorityFilter,
    sortField,
    sortDirection,
    toggleSort,
    filteredAndSorted,
  }
}
