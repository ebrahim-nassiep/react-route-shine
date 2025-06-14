import type { PartnerUser, CreatePartnerUserRequest, UpdatePartnerUserRequest, PartnerUserStats } from '@/types/partnerUser'

const API_BASE_URL = 'http://localhost:8150/api'

// Mock data for fallback
const mockPartnerUsers: PartnerUser[] = [
  {
    id: '1',
    firstName: 'Alethia',
    lastName: 'Jacobs',
    email: 'alethia.jacobs@sa360luxury.com',
    phone: '+27123456789',
    role: 'ADMIN',
    status: 'ACTIVE',
    partnerId: '1',
    partnerName: 'Southern Africa 360 Luxury Holidays',
    createdAt: '2025-01-14T10:00:00Z',
    updatedAt: '2025-01-14T10:00:00Z',
    lastLoginAt: '2025-01-14T15:30:00Z'
  },
  {
    id: '2',
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.johnson@newfrontiers.co.za',
    phone: '+27987654321',
    role: 'USER',
    status: 'ACTIVE',
    partnerId: '2',
    partnerName: 'New Frontiers Tours and Travel',
    createdAt: '2025-01-14T10:00:00Z',
    updatedAt: '2025-01-14T10:00:00Z',
    lastLoginAt: '2025-01-14T14:20:00Z'
  },
  {
    id: '3',
    firstName: 'Mike',
    lastName: 'Wilson',
    email: 'mike.wilson@abctours.co.za',
    phone: '+27555123456',
    role: 'ADMIN',
    status: 'ACTIVE',
    partnerId: '3',
    partnerName: 'ABC Tours',
    createdAt: '2025-01-14T10:00:00Z',
    updatedAt: '2025-01-14T10:00:00Z',
    lastLoginAt: '2025-01-13T16:45:00Z'
  },
  {
    id: '4',
    firstName: 'Lisa',
    lastName: 'Brown',
    email: 'lisa.brown@coastaladventures.com',
    phone: '+27444567890',
    role: 'USER',
    status: 'PENDING',
    partnerId: '4',
    partnerName: 'Coastal Adventures',
    createdAt: '2025-01-10T10:00:00Z',
    updatedAt: '2025-01-10T10:00:00Z'
  },
  {
    id: '5',
    firstName: 'David',
    lastName: 'Clark',
    email: 'david.clark@mountainpeak.co.za',
    phone: '+27333789012',
    role: 'VIEWER',
    status: 'INACTIVE',
    partnerId: '5',
    partnerName: 'Mountain Peak Expeditions',
    createdAt: '2024-12-01T10:00:00Z',
    updatedAt: '2024-12-01T10:00:00Z',
    lastLoginAt: '2024-12-15T09:30:00Z'
  }
]

const mockStats: PartnerUserStats = {
  totalUsers: 5,
  activeUsers: 3,
  inactiveUsers: 1,
  newUsersThisMonth: 2
}

class PartnerUserService {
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

  async getAllPartnerUsers(): Promise<PartnerUser[]> {
    return this.fetchWithFallback('/partner-users', {}, mockPartnerUsers)
  }

  async getPartnerUsersByPartnerId(partnerId: string): Promise<PartnerUser[]> {
    const filtered = mockPartnerUsers.filter(user => user.partnerId === partnerId)
    return this.fetchWithFallback(`/partners/${partnerId}/users`, {}, filtered)
  }

  async getPartnerUserById(id: string): Promise<PartnerUser | null> {
    const user = mockPartnerUsers.find(u => u.id === id)
    return this.fetchWithFallback(`/partner-users/${id}`, {}, user || null)
  }

  async createPartnerUser(userData: CreatePartnerUserRequest): Promise<PartnerUser> {
    const newUser: PartnerUser = {
      id: Date.now().toString(),
      ...userData,
      status: userData.status || 'PENDING',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    return this.fetchWithFallback(
      '/partner-users',
      {
        method: 'POST',
        body: JSON.stringify(userData),
      },
      newUser
    )
  }

  async updatePartnerUser(userData: UpdatePartnerUserRequest): Promise<PartnerUser> {
    const existingUser = mockPartnerUsers.find(u => u.id === userData.id)
    const updatedUser: PartnerUser = {
      ...existingUser!,
      ...userData,
      updatedAt: new Date().toISOString()
    }

    return this.fetchWithFallback(
      `/partner-users/${userData.id}`,
      {
        method: 'PUT',
        body: JSON.stringify(userData),
      },
      updatedUser
    )
  }

  async deletePartnerUser(id: string): Promise<void> {
    return this.fetchWithFallback(
      `/partner-users/${id}`,
      {
        method: 'DELETE',
      },
      undefined
    )
  }

  async getPartnerUserStats(partnerId?: string): Promise<PartnerUserStats> {
    if (partnerId) {
      const partnerUsers = mockPartnerUsers.filter(user => user.partnerId === partnerId)
      const stats = {
        totalUsers: partnerUsers.length,
        activeUsers: partnerUsers.filter(user => user.status === 'ACTIVE').length,
        inactiveUsers: partnerUsers.filter(user => user.status === 'INACTIVE').length,
        newUsersThisMonth: partnerUsers.filter(user => {
          const createdDate = new Date(user.createdAt)
          const now = new Date()
          return createdDate.getMonth() === now.getMonth() && createdDate.getFullYear() === now.getFullYear()
        }).length
      }
      return this.fetchWithFallback(`/partners/${partnerId}/users/stats`, {}, stats)
    }
    return this.fetchWithFallback('/partner-users/stats', {}, mockStats)
  }

  async searchPartnerUsers(query: string, partnerId?: string): Promise<PartnerUser[]> {
    let usersToSearch = mockPartnerUsers
    if (partnerId) {
      usersToSearch = mockPartnerUsers.filter(user => user.partnerId === partnerId)
    }

    const filtered = usersToSearch.filter(user =>
      user.firstName.toLowerCase().includes(query.toLowerCase()) ||
      user.lastName.toLowerCase().includes(query.toLowerCase()) ||
      user.email.toLowerCase().includes(query.toLowerCase()) ||
      user.role.toLowerCase().includes(query.toLowerCase()) ||
      (user.partnerName && user.partnerName.toLowerCase().includes(query.toLowerCase()))
    )
    
    const endpoint = partnerId 
      ? `/partners/${partnerId}/users/search?q=${encodeURIComponent(query)}`
      : `/partner-users/search?q=${encodeURIComponent(query)}`
    
    return this.fetchWithFallback(endpoint, {}, filtered)
  }
}

export const partnerUserService = new PartnerUserService()
