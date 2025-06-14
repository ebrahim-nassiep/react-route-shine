import { useState, useEffect, useCallback } from 'react'
import type { PartnerUser, PartnerUserStats } from '@/types/partnerUser'
import type { Partner } from '@/types/partner'
import { partnerUserService } from '@/services/partnerUserService'
import { partnerService } from '@/services/partnerService'
import { useToast } from '@/context/ToastContext'

interface UsePartnerUsersDataProps {
  partnerId: string
}

export function usePartnerUsersData({ partnerId }: UsePartnerUsersDataProps) {
  const [users, setUsers] = useState<PartnerUser[]>([])
  const [partner, setPartner] = useState<Partner | null>(null)
  const [stats, setStats] = useState<PartnerUserStats>({
    totalUsers: 0,
    activeUsers: 0,
    inactiveUsers: 0,
    newUsersThisMonth: 0
  })
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const toast = useToast()

  const loadPartnerUsers = useCallback(async () => {
    try {
      setLoading(true)
      const usersData = await partnerUserService.getPartnerUsersByPartnerId(partnerId)
      setUsers(usersData)
    } catch (error) {
      console.error('Failed to load partner users:', error)
      toast.error('Failed to load partner users. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [partnerId, toast])

  const loadPartner = useCallback(async () => {
    try {
      const partnerData = await partnerService.getPartnerById(partnerId)
      setPartner(partnerData)
    } catch (error) {
      console.error('Failed to load partner:', error)
      toast.error('Failed to load partner information.')
    }
  }, [partnerId, toast])

  const loadStats = useCallback(async () => {
    try {
      const statsData = await partnerUserService.getPartnerUserStats(partnerId)
      setStats(statsData)
    } catch (error) {
      console.error('Failed to load partner user stats:', error)
      toast.error('Failed to load partner user statistics.')
    }
  }, [partnerId, toast])

  const handleSearch = useCallback(async (query: string) => {
    setSearchQuery(query)
    if (query.trim()) {
      try {
        const results = await partnerUserService.searchPartnerUsers(query, partnerId)
        setUsers(results)
      } catch (error) {
        console.error('Search failed:', error)
        toast.error('Search failed. Please try again.')
      }
    } else {
      loadPartnerUsers()
    }
  }, [loadPartnerUsers, partnerId, toast])

  const handleDeleteUser = useCallback(async (id: string) => {
    const user = users.find(u => u.id === id)
    const userName = user ? `${user.firstName} ${user.lastName}` : 'User'

    if (window.confirm(`Are you sure you want to delete ${userName}? This action cannot be undone.`)) {
      try {
        await partnerUserService.deletePartnerUser(id)
        toast.success(`${userName} has been deleted successfully`)
        loadPartnerUsers()
        loadStats()
      } catch (error) {
        console.error('Failed to delete user:', error)
        toast.error(`Failed to delete ${userName}. Please try again.`)
      }
    }
  }, [users, loadPartnerUsers, loadStats, toast])

  const refreshData = useCallback(() => {
    loadPartnerUsers()
    loadStats()
    toast.info('Partner users list refreshed')
  }, [loadPartnerUsers, loadStats, toast])

  useEffect(() => {
    loadPartnerUsers()
    loadPartner()
    loadStats()
  }, [loadPartnerUsers, loadPartner, loadStats])

  return {
    users,
    partner,
    stats,
    loading,
    searchQuery,
    handleSearch,
    handleDeleteUser,
    refreshData,
    loadPartnerUsers,
    loadPartner,
    loadStats
  }
}
