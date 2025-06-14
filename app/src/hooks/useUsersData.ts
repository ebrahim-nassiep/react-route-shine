import { useState, useEffect, useCallback } from 'react'
import type { User, UserStats } from '@/services/userService'
import { userService } from '@/services/userService'
import { useToast } from '@/context/ToastContext'

export function useUsersData() {
  const [users, setUsers] = useState<User[]>([])
  const [stats, setStats] = useState<UserStats>({
    totalUsers: 0,
    activeUsers: 0,
    inactiveUsers: 0,
    newUsersThisMonth: 0
  })
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const toast = useToast()

  const loadUsers = useCallback(async () => {
    try {
      setLoading(true)
      const usersData = await userService.getAllUsers()
      setUsers(usersData)
    } catch (error) {
      console.error('Failed to load users:', error)
      toast.error('Failed to load users. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [toast])

  const loadStats = useCallback(async () => {
    try {
      const statsData = await userService.getUserStats()
      setStats(statsData)
    } catch (error) {
      console.error('Failed to load stats:', error)
      toast.error('Failed to load user statistics.')
    }
  }, [toast])

  const handleSearch = useCallback(async (query: string) => {
    setSearchQuery(query)
    if (query.trim()) {
      try {
        const searchResults = await userService.searchUsers(query)
        setUsers(searchResults)
      } catch (error) {
        console.error('Search failed:', error)
        toast.error('Search failed. Please try again.')
      }
    } else {
      loadUsers()
    }
  }, [loadUsers, toast])

  const handleDeleteUser = useCallback(async (userId: string) => {
    const user = users.find(u => u.id === userId)
    const userName = user ? (user.fullName || `${user.firstName} ${user.lastName}`) : 'User'

    if (window.confirm(`Are you sure you want to delete ${userName}? This action cannot be undone.`)) {
      try {
        await userService.deleteUser(Number(userId))
        toast.success(`${userName} has been deleted successfully`)
        loadUsers()
        loadStats()
      } catch (error) {
        console.error('Failed to delete user:', error)
        toast.error(`Failed to delete ${userName}. Please try again.`)
      }
    }
  }, [users, loadUsers, loadStats, toast])

  const refreshData = useCallback(() => {
    loadUsers()
    loadStats()
    toast.info('User list refreshed')
  }, [loadUsers, loadStats, toast])

  useEffect(() => {
    loadUsers()
    loadStats()
  }, [loadUsers, loadStats])

  return {
    users,
    stats,
    loading,
    searchQuery,
    handleSearch,
    handleDeleteUser,
    refreshData,
    loadUsers,
    loadStats
  }
}
