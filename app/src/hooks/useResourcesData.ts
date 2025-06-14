import { useState, useEffect, useCallback } from 'react'
import type { Resource, ResourceStats } from '@/types/resource'
import { resourceService } from '@/services/resourceService'
import { useToast } from '@/context/ToastContext'

export function useResourcesData() {
  const [resources, setResources] = useState<Resource[]>([])
  const [stats, setStats] = useState<ResourceStats>({
    totalResources: 0,
    availableResources: 0,
    inUseResources: 0,
    maintenanceResources: 0,
    totalValue: 0
  })
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const toast = useToast()

  const loadResources = useCallback(async () => {
    try {
      setLoading(true)
      const resourcesData = await resourceService.getAllResources()
      setResources(resourcesData)
    } catch (error) {
      console.error('Failed to load resources:', error)
      toast.error('Failed to load resources. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [toast])

  const loadStats = useCallback(async () => {
    try {
      const statsData = await resourceService.getResourceStats()
      setStats(statsData)
    } catch (error) {
      console.error('Failed to load resource stats:', error)
      toast.error('Failed to load resource statistics.')
    }
  }, [toast])

  const handleSearch = useCallback(async (query: string) => {
    setSearchQuery(query)
    if (query.trim()) {
      try {
        const results = await resourceService.searchResources(query)
        setResources(results)
      } catch (error) {
        console.error('Search failed:', error)
        toast.error('Search failed. Please try again.')
      }
    } else {
      loadResources()
    }
  }, [loadResources, toast])

  const handleDeleteResource = useCallback(async (id: string) => {
    if (window.confirm('Are you sure you want to delete this resource?')) {
      try {
        await resourceService.deleteResource(id)
        toast.success('Resource deleted successfully')
        loadResources()
        loadStats()
      } catch (error) {
        console.error('Failed to delete resource:', error)
        toast.error('Failed to delete resource. Please try again.')
      }
    }
  }, [loadResources, loadStats, toast])

  const refreshData = useCallback(() => {
    loadResources()
    loadStats()
    toast.info('Resource list refreshed')
  }, [loadResources, loadStats, toast])

  useEffect(() => {
    loadResources()
    loadStats()
  }, [loadResources, loadStats])

  return {
    resources,
    stats,
    loading,
    searchQuery,
    handleSearch,
    handleDeleteResource,
    refreshData,
    loadResources,
    loadStats
  }
}