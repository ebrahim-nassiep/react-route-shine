import { useState, useEffect, useCallback } from 'react'
import type { Operator, OperatorStats } from '@/types/operator'
import { operatorService } from '@/services/operatorService'
import { useToast } from '@/context/ToastContext'

export function useOperatorsData() {
  const [operators, setOperators] = useState<Operator[]>([])
  const [allOperators, setAllOperators] = useState<Operator[]>([])
  const [stats, setStats] = useState<OperatorStats>({
    totalOperators: 0,
    activeOperators: 0,
    inactiveOperators: 0,
    newOperatorsThisMonth: 0
  })
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const toast = useToast()

  // Load operators
  const loadOperators = useCallback(async () => {
    try {
      setLoading(true)
      const data = await operatorService.getOperators()
      setOperators(data)
      setAllOperators(data)
    } catch (error) {
      console.error('Error loading operators:', error)
      toast.error('Failed to load operators')
      setOperators([])
      setAllOperators([])
    } finally {
      setLoading(false)
    }
  }, [toast])

  // Load statistics
  const loadStats = useCallback(async () => {
    try {
      const statsData = await operatorService.getOperatorStats()
      setStats(statsData)
    } catch (error) {
      console.error('Error loading operator stats:', error)
      // Keep default stats on error
    }
  }, [])

  // Initial data load
  useEffect(() => {
    loadOperators()
    loadStats()
  }, [loadOperators, loadStats])

  // Handle search
  const handleSearch = useCallback(async (query: string) => {
    setSearchQuery(query)
    if (query.trim()) {
      try {
        const results = await operatorService.searchOperators(query)
        setOperators(results)
      } catch (error) {
        console.error('Search failed:', error)
        toast.error('Search failed. Please try again.')
      }
    } else {
      setOperators(allOperators)
    }
  }, [allOperators, toast])

  // Handle delete operator
  const handleDeleteOperator = useCallback(async (operatorId: string) => {
    if (!window.confirm('Are you sure you want to delete this operator?')) {
      return
    }

    try {
      await operatorService.deleteOperator(operatorId)
      toast.success('Operator deleted successfully')
      loadOperators()
      loadStats()
    } catch (error) {
      console.error('Error deleting operator:', error)
      toast.error('Failed to delete operator')
    }
  }, [loadOperators, loadStats, toast])

  // Refresh all data
  const refreshData = useCallback(() => {
    loadOperators()
    loadStats()
    toast.info('Operator list refreshed')
  }, [loadOperators, loadStats, toast])

  return {
    operators,
    stats,
    loading,
    searchQuery,
    handleSearch,
    handleDeleteOperator,
    refreshData,
    loadOperators,
    loadStats
  }
}
