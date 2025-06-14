import { useState, useEffect, useCallback } from 'react'
import type { Partner, PartnerStats } from '@/types/partner'
import { partnerService } from '@/services/partnerService'
import { useToast } from '@/context/ToastContext'

export function usePartnersData() {
  const [partners, setPartners] = useState<Partner[]>([])
  const [stats, setStats] = useState<PartnerStats>({
    totalPartners: 0,
    activePartners: 0,
    inactivePartners: 0,
    newPartnersThisMonth: 0
  })
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const toast = useToast()

  const loadPartners = useCallback(async () => {
    try {
      setLoading(true)
      const partnersData = await partnerService.getAllPartners()
      setPartners(partnersData)
    } catch (error) {
      console.error('Failed to load partners:', error)
      toast.error('Failed to load partners. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [toast])

  const loadStats = useCallback(async () => {
    try {
      const statsData = await partnerService.getPartnerStats()
      setStats(statsData)
    } catch (error) {
      console.error('Failed to load partner stats:', error)
      toast.error('Failed to load partner statistics.')
    }
  }, [toast])

  const handleSearch = useCallback(async (query: string) => {
    setSearchQuery(query)
    if (query.trim()) {
      try {
        const results = await partnerService.searchPartners(query)
        setPartners(results)
      } catch (error) {
        console.error('Search failed:', error)
        toast.error('Search failed. Please try again.')
      }
    } else {
      loadPartners()
    }
  }, [loadPartners, toast])

  const handleDeletePartner = useCallback(async (id: string) => {
    if (window.confirm('Are you sure you want to delete this partner?')) {
      try {
        await partnerService.deletePartner(id)
        toast.success('Partner deleted successfully')
        loadPartners()
        loadStats()
      } catch (error) {
        console.error('Failed to delete partner:', error)
        toast.error('Failed to delete partner. Please try again.')
      }
    }
  }, [loadPartners, loadStats, toast])

  const refreshData = useCallback(() => {
    loadPartners()
    loadStats()
    toast.info('Partner list refreshed')
  }, [loadPartners, loadStats, toast])

  useEffect(() => {
    loadPartners()
    loadStats()
  }, [loadPartners, loadStats])

  return {
    partners,
    stats,
    loading,
    searchQuery,
    handleSearch,
    handleDeletePartner,
    refreshData,
    loadPartners,
    loadStats
  }
}
