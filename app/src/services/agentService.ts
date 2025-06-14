import type { Agent, CreateAgentRequest, UpdateAgentRequest, AgentStats } from '@/types/agent'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8150/api'

// Mock data for fallback
const mockAgents: Agent[] = [
  {
    id: '1',
    agentName: 'Kensington Tours',
    firstName: 'John',
    surname: 'Smith',
    email: 'john.smith@kensingtontours.co.za',
    contactNumber: '0821234567',
    partnerId: '1',
    partnerName: 'Southern Africa 360 Luxury Holidays',
    status: 'ACTIVE',
    createdAt: '2025-01-14T10:00:00Z',
    updatedAt: '2025-01-14T10:00:00Z'
  },
  {
    id: '2',
    agentName: 'Affordable Luxury Holidays',
    firstName: 'Patricia',
    surname: 'Johnson',
    email: 'patricia.johnson@affordableluxury.co.za',
    contactNumber: '0827654321',
    partnerId: '2',
    partnerName: 'New Frontiers Tours and Travel',
    status: 'ACTIVE',
    createdAt: '2025-01-14T10:00:00Z',
    updatedAt: '2025-01-14T10:00:00Z'
  },
  {
    id: '3',
    agentName: 'Audley Travel',
    firstName: 'Sarah',
    surname: 'Harshman',
    email: 'sarah.harshman@audleytravel.com',
    contactNumber: '0823456789',
    partnerId: '3',
    partnerName: 'ABC Tours',
    status: 'ACTIVE',
    createdAt: '2025-01-14T10:00:00Z',
    updatedAt: '2025-01-14T10:00:00Z'
  }
]

const mockStats: AgentStats = {
  totalAgents: 3,
  activeAgents: 3,
  inactiveAgents: 0,
  newAgentsThisMonth: 1
}

class AgentService {
  private async fetchWithFallback<T>(
    endpoint: string,
    options: RequestInit = {},
    fallbackData: T
  ): Promise<T> {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      return await response.json()
    } catch (error) {
      console.warn(`API call failed for ${endpoint}, using fallback data:`, error)
      return fallbackData
    }
  }

  async getAllAgents(): Promise<Agent[]> {
    return this.fetchWithFallback('/agents', {}, mockAgents)
  }

  async getAgentById(id: string): Promise<Agent | null> {
    const agent = mockAgents.find(a => a.id === id)
    return this.fetchWithFallback(`/agents/${id}`, {}, agent || null)
  }

  async createAgent(agentData: CreateAgentRequest): Promise<Agent> {
    // For mock data, we need to find the partner name
    const partners = [
      { id: '1', name: 'Southern Africa 360 Luxury Holidays' },
      { id: '2', name: 'New Frontiers Tours and Travel' },
      { id: '3', name: 'ABC Tours' }
    ]
    const partner = partners.find(p => p.id === agentData.partnerId)

    const newAgent: Agent = {
      id: Date.now().toString(),
      ...agentData,
      partnerName: partner?.name,
      status: agentData.status || 'PENDING',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    return this.fetchWithFallback(
      '/agents',
      {
        method: 'POST',
        body: JSON.stringify(agentData),
      },
      newAgent
    )
  }

  async updateAgent(agentData: UpdateAgentRequest): Promise<Agent> {
    const existingAgent = mockAgents.find(a => a.id === agentData.id)

    // For mock data, we need to find the partner name if partnerId is being updated
    let partnerName = existingAgent?.partnerName
    if (agentData.partnerId && agentData.partnerId !== existingAgent?.partnerId) {
      const partners = [
        { id: '1', name: 'Southern Africa 360 Luxury Holidays' },
        { id: '2', name: 'New Frontiers Tours and Travel' },
        { id: '3', name: 'ABC Tours' }
      ]
      const partner = partners.find(p => p.id === agentData.partnerId)
      partnerName = partner?.name
    }

    const updatedAgent: Agent = {
      ...existingAgent!,
      ...agentData,
      partnerName,
      updatedAt: new Date().toISOString()
    }

    return this.fetchWithFallback(
      `/agents/${agentData.id}`,
      {
        method: 'PUT',
        body: JSON.stringify(agentData),
      },
      updatedAgent
    )
  }

  async deleteAgent(id: string): Promise<void> {
    return this.fetchWithFallback(
      `/agents/${id}`,
      {
        method: 'DELETE',
      },
      undefined
    )
  }

  async getAgentStats(): Promise<AgentStats> {
    return this.fetchWithFallback('/agents/stats', {}, mockStats)
  }

  async searchAgents(query: string): Promise<Agent[]> {
    const filtered = mockAgents.filter(agent =>
      agent.agentName.toLowerCase().includes(query.toLowerCase()) ||
      agent.firstName.toLowerCase().includes(query.toLowerCase()) ||
      agent.surname.toLowerCase().includes(query.toLowerCase()) ||
      agent.email.toLowerCase().includes(query.toLowerCase()) ||
      (agent.partnerName && agent.partnerName.toLowerCase().includes(query.toLowerCase()))
    )
    
    return this.fetchWithFallback(
      `/agents/search?q=${encodeURIComponent(query)}`,
      {},
      filtered
    )
  }

  async getAgentsByPartnerId(partnerId: string): Promise<Agent[]> {
    const filtered = mockAgents.filter(agent => agent.partnerId === partnerId)
    return this.fetchWithFallback(`/partners/${partnerId}/agents`, {}, filtered)
  }
}

export const agentService = new AgentService()
