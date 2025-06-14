import { useState, useEffect, useCallback } from 'react'
import type { Agent, AgentStats } from '@/types/agent'
import { agentService } from '@/services/agentService'
import { useToast } from '@/context/ToastContext'

export function useAgentsData() {
  const [agents, setAgents] = useState<Agent[]>([])
  const [stats, setStats] = useState<AgentStats>({
    totalAgents: 0,
    activeAgents: 0,
    inactiveAgents: 0,
    newAgentsThisMonth: 0
  })
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const toast = useToast()

  const loadAgents = useCallback(async () => {
    try {
      setLoading(true)
      const agentData = await agentService.getAllAgents()
      setAgents(agentData)
    } catch (error) {
      console.error('Failed to load agents:', error)
      toast.error('Failed to load agents. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [toast])

  const loadStats = useCallback(async () => {
    try {
      const statsData = await agentService.getAgentStats()
      setStats(statsData)
    } catch (error) {
      console.error('Failed to load stats:', error)
      toast.error('Failed to load agent statistics.')
    }
  }, [toast])

  const handleSearch = useCallback(async (query: string) => {
    setSearchQuery(query)
    if (query.trim()) {
      try {
        const searchResults = await agentService.searchAgents(query)
        setAgents(searchResults)
      } catch (error) {
        console.error('Search failed:', error)
        toast.error('Search failed. Please try again.')
      }
    } else {
      loadAgents()
    }
  }, [loadAgents, toast])

  const handleDeleteAgent = useCallback(async (agentId: string) => {
    const agent = agents.find(a => a.id === agentId)
    const agentName = agent ? agent.agentName : 'Agent'

    if (window.confirm(`Are you sure you want to delete ${agentName}? This action cannot be undone.`)) {
      try {
        await agentService.deleteAgent(agentId)
        toast.success(`${agentName} has been deleted successfully.`)
        loadAgents()
        loadStats()
      } catch (error) {
        console.error('Failed to delete agent:', error)
        toast.error(`Failed to delete ${agentName}. Please try again.`)
      }
    }
  }, [agents, loadAgents, loadStats, toast])

  const refreshData = useCallback(() => {
    loadAgents()
    loadStats()
    toast.info('Agent list refreshed')
  }, [loadAgents, loadStats, toast])

  useEffect(() => {
    loadAgents()
    loadStats()
  }, [loadAgents, loadStats])

  return {
    agents,
    stats,
    loading,
    searchQuery,
    handleSearch,
    handleDeleteAgent,
    refreshData,
    loadAgents,
    loadStats
  }
}
