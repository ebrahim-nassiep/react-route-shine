import type { Agent as BaseAgent } from '@/types'

export interface Agent extends BaseAgent {
  // Additional agent-specific fields can be added here if needed
}

export interface CreateAgentRequest {
  agentName: string
  firstName: string
  surname: string
  email: string
  contactNumber?: string
  partnerId: string
  status?: 'ACTIVE' | 'INACTIVE' | 'PENDING'
}

export interface UpdateAgentRequest {
  id: string
  agentName?: string
  firstName?: string
  surname?: string
  email?: string
  contactNumber?: string
  partnerId?: string
  status?: 'ACTIVE' | 'INACTIVE' | 'PENDING'
}

export interface AgentFilters {
  search?: string
  partnerId?: string
  status?: string
}

export interface AgentStats {
  totalAgents: number
  activeAgents: number
  inactiveAgents: number
  newAgentsThisMonth: number
}
