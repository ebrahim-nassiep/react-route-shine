import type { Partner, CreatePartnerRequest, UpdatePartnerRequest, PartnerStats } from '@/types/partner'
import { apiService } from './api'

const API_BASE_URL = 'http://localhost:8150/api'

// Mock data for fallback
const mockPartners: Partner[] = [
  {
    id: '1',
    name: 'Southern Africa 360 Luxury Holidays',
    email: 'info@sa360luxury.com',
    phone: '+27123456789',
    address: '123 Tourism Street, Cape Town, South Africa',
    status: 'ACTIVE',
    createdAt: '2025-01-14T10:00:00Z',
    updatedAt: '2025-01-14T10:00:00Z',
    contactPerson: 'John Smith',
    website: 'https://sa360luxury.com',
    description: 'Luxury tour operator specializing in Southern African destinations',
    businessRegistrationNumber: 'REG123456',
    commissionRate: 15,
    // New fields for testing
    partOfGroup: 'SA360 Group',
    sector: 'Luxury Tourism',
    vatNumber: 'VAT123456789',
    partnerRate: 15,
    accountingNumber: 'ACC001',
    accountUser: 'john.smith@sa360luxury.com',
    paymentType: 'ACCOUNT',
    receiveBookingConfirmation: true
  },
  {
    id: '2',
    name: 'New Frontiers Tours and Travel',
    email: 'bookings@newfrontiers.co.za',
    phone: '+27987654321',
    address: '456 Adventure Avenue, Johannesburg, South Africa',
    status: 'ACTIVE',
    createdAt: '2025-01-14T10:00:00Z',
    updatedAt: '2025-01-14T10:00:00Z',
    contactPerson: 'Sarah Johnson',
    website: 'https://newfrontiers.co.za',
    description: 'Full-service travel agency with focus on African adventures',
    businessRegistrationNumber: 'REG789012',
    commissionRate: 12,
    // New fields for testing
    partOfGroup: '',
    sector: 'Travel Agency',
    vatNumber: 'VAT987654321',
    partnerRate: 12,
    accountingNumber: 'ACC002',
    accountUser: 'sarah.johnson@newfrontiers.co.za',
    paymentType: 'PREPAID',
    receiveBookingConfirmation: false
  },
  {
    id: '3',
    name: 'ABC Tours',
    email: 'contact@abctours.co.za',
    phone: '+27555123456',
    address: '789 Safari Road, Kruger Park, South Africa',
    status: 'ACTIVE',
    createdAt: '2025-01-14T10:00:00Z',
    updatedAt: '2025-01-14T10:00:00Z',
    contactPerson: 'Mike Wilson',
    website: 'https://abctours.co.za',
    description: 'Safari and wildlife tour specialist',
    businessRegistrationNumber: 'REG345678',
    commissionRate: 10,
    // New fields for testing
    partOfGroup: '',
    sector: 'Hotel & Accommodation',
    vatNumber: 'VAT555123456',
    partnerRate: 10,
    accountingNumber: 'ACC003',
    accountUser: 'mike.wilson@abctours.co.za',
    paymentType: 'ACCOUNT',
    receiveBookingConfirmation: true
  },
  {
    id: '4',
    name: 'Coastal Adventures',
    email: 'info@coastaladventures.com',
    phone: '+27444567890',
    address: '321 Ocean Drive, Durban, South Africa',
    status: 'PENDING',
    createdAt: '2025-01-10T10:00:00Z',
    updatedAt: '2025-01-10T10:00:00Z',
    contactPerson: 'Lisa Brown',
    website: 'https://coastaladventures.com',
    description: 'Marine and coastal tourism experiences',
    businessRegistrationNumber: 'REG901234',
    commissionRate: 8
  },
  {
    id: '5',
    name: 'Mountain Peak Expeditions',
    email: 'expeditions@mountainpeak.co.za',
    phone: '+27333789012',
    address: '654 Highland Street, Drakensberg, South Africa',
    status: 'INACTIVE',
    createdAt: '2024-12-01T10:00:00Z',
    updatedAt: '2024-12-01T10:00:00Z',
    contactPerson: 'David Clark',
    website: 'https://mountainpeak.co.za',
    description: 'Mountain and hiking adventure specialists',
    businessRegistrationNumber: 'REG567890',
    commissionRate: 14
  }
]

const mockStats: PartnerStats = {
  totalPartners: 5,
  activePartners: 3,
  inactivePartners: 1,
  newPartnersThisMonth: 2
}

class PartnerService {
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

  async getAllPartners(): Promise<Partner[]> {
    return this.fetchWithFallback('/partners', {}, mockPartners)
  }

  async getPartnerById(id: string): Promise<Partner | null> {
    const partner = mockPartners.find(p => p.id === id)
    return this.fetchWithFallback(`/partners/${id}`, {}, partner || null)
  }

  async createPartner(partnerData: CreatePartnerRequest): Promise<Partner> {
    const newPartner: Partner = {
      id: Date.now().toString(),
      ...partnerData,
      status: 'PENDING',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    return this.fetchWithFallback(
      '/partners',
      {
        method: 'POST',
        body: JSON.stringify(partnerData),
      },
      newPartner
    )
  }

  async updatePartner(partnerData: UpdatePartnerRequest): Promise<Partner> {
    const existingPartner = mockPartners.find(p => p.id === partnerData.id)
    const updatedPartner: Partner = {
      ...existingPartner!,
      ...partnerData,
      updatedAt: new Date().toISOString()
    }

    return this.fetchWithFallback(
      `/partners/${partnerData.id}`,
      {
        method: 'PUT',
        body: JSON.stringify(partnerData),
      },
      updatedPartner
    )
  }

  async deletePartner(id: string): Promise<void> {
    return this.fetchWithFallback(
      `/partners/${id}`,
      {
        method: 'DELETE',
      },
      undefined
    )
  }

  async getPartnerStats(): Promise<PartnerStats> {
    return this.fetchWithFallback('/partners/stats', {}, mockStats)
  }

  async searchPartners(query: string): Promise<Partner[]> {
    const filtered = mockPartners.filter(partner =>
      partner.name.toLowerCase().includes(query.toLowerCase()) ||
      partner.email.toLowerCase().includes(query.toLowerCase()) ||
      (partner.contactPerson && partner.contactPerson.toLowerCase().includes(query.toLowerCase())) ||
      ((partner as any).sector && (partner as any).sector.toLowerCase().includes(query.toLowerCase())) ||
      ((partner as any).partOfGroup && (partner as any).partOfGroup.toLowerCase().includes(query.toLowerCase()))
    )

    return this.fetchWithFallback(
      `/partners/search?q=${encodeURIComponent(query)}`,
      {},
      filtered
    )
  }
}

export interface PartnerUser {
  id?: number;
  partnerId: number;
  role: string;
  firstName: string;
  surname: string;
  email: string;
  contactNumber?: string;
  active?: boolean;
  createdAt?: string;
  updatedAt?: string;
  partnerName?: string;
}

export interface Agent {
  id?: number;
  partnerId: number;
  firstName: string;
  surname: string;
  email: string;
  contactNumber?: string;
  agentName: string;
  active?: boolean;
  createdAt?: string;
  updatedAt?: string;
  partnerName?: string;
  staffCode?: string;
}

export const partnerService = new PartnerService()

// Additional Partner API Service
export const partnerApiService = {
  // Partner CRUD operations
  getAllPartners: async (): Promise<Partner[]> => {
    try {
      const response = await apiService.partners.getAll();
      return response.data;
    } catch (error) {
      console.error('Failed to fetch partners:', error);
      throw new Error('Failed to fetch partners');
    }
  },

  getPartnerById: async (id: number): Promise<Partner> => {
    try {
      const response = await apiService.partners.getById(id.toString());
      return response.data;
    } catch (error) {
      console.error(`Failed to fetch partner ${id}:`, error);
      throw new Error(`Failed to fetch partner ${id}`);
    }
  },

  createPartner: async (partner: Omit<Partner, 'id' | 'createdAt' | 'updatedAt'>): Promise<Partner> => {
    try {
      const response = await apiService.partners.create(partner);
      return response.data;
    } catch (error) {
      console.error('Failed to create partner:', error);
      throw new Error('Failed to create partner');
    }
  },

  updatePartner: async (id: number, partner: Omit<Partner, 'id' | 'createdAt' | 'updatedAt'>): Promise<Partner> => {
    try {
      const response = await apiService.partners.update(id.toString(), partner);
      return response.data;
    } catch (error) {
      console.error(`Failed to update partner ${id}:`, error);
      throw new Error(`Failed to update partner ${id}`);
    }
  },

  deletePartner: async (id: number): Promise<void> => {
    try {
      await apiService.partners.delete(id.toString());
    } catch (error) {
      console.error(`Failed to delete partner ${id}:`, error);
      throw new Error(`Failed to delete partner ${id}`);
    }
  },

  searchPartners: async (params: {
    name?: string;
    country?: string;
    sector?: string;
    active?: boolean;
  }): Promise<Partner[]> => {
    // Use the existing partnerService search functionality
    return partnerService.searchPartners(params.name || '');
  },

  getActivePartners: async (): Promise<Partner[]> => {
    const allPartners = await partnerService.getAllPartners();
    return allPartners.filter(partner => partner.status === 'ACTIVE');
  },
};

// Agent Service
export const agentService = {
  getAllAgents: async (): Promise<Agent[]> => {
    try {
      const response = await apiService.get('/api/v1/agents');
      return response.data;
    } catch (error) {
      console.error('Failed to fetch agents:', error);
      throw new Error('Failed to fetch agents');
    }
  },

  getAgentById: async (id: number | string): Promise<Agent> => {
    try {
      const response = await apiService.get(`/api/v1/agents/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Failed to fetch agent ${id}:`, error);
      throw new Error(`Failed to fetch agent ${id}`);
    }
  },

  createAgent: async (agent: Omit<Agent, 'id' | 'createdAt' | 'updatedAt' | 'partnerName'>): Promise<Agent> => {
    try {
      const response = await apiService.post('/api/v1/agents', agent);
      return response.data;
    } catch (error) {
      console.error('Failed to create agent:', error);
      throw new Error('Failed to create agent');
    }
  },

  updateAgent: async (id: number | string, agent: Omit<Agent, 'id' | 'createdAt' | 'updatedAt' | 'partnerName'>): Promise<Agent> => {
    try {
      const response = await apiService.put(`/api/v1/agents/${id}`, agent);
      return response.data;
    } catch (error) {
      console.error(`Failed to update agent ${id}:`, error);
      throw new Error(`Failed to update agent ${id}`);
    }
  },

  deleteAgent: async (id: number | string): Promise<void> => {
    try {
      await apiService.delete(`/api/v1/agents/${id}`);
    } catch (error) {
      console.error(`Failed to delete agent ${id}:`, error);
      throw new Error(`Failed to delete agent ${id}`);
    }
  },

  getAgentsByPartnerId: async (partnerId: number): Promise<Agent[]> => {
    const response = await apiService.get(`/api/v1/agents/partner/${partnerId}`);
    return response.data;
  },

  getAgentByEmail: async (email: string): Promise<Agent> => {
    const response = await apiService.get(`/api/v1/agents/email/${email}`);
    return response.data;
  },

  searchAgents: async (params: {
    partnerId?: number;
    active?: boolean;
  }): Promise<Agent[]> => {
    const response = await apiService.get('/api/v1/agents/search', { params });
    return response.data;
  },
};

// Partner User Service
export const partnerUserService = {
  getAllPartnerUsers: async (): Promise<PartnerUser[]> => {
    const response = await apiService.get('/api/v1/partner-users');
    return response.data;
  },

  getPartnerUserById: async (id: number): Promise<PartnerUser> => {
    const response = await apiService.get(`/api/v1/partner-users/${id}`);
    return response.data;
  },

  createPartnerUser: async (partnerUser: Omit<PartnerUser, 'id' | 'createdAt' | 'updatedAt' | 'partnerName'>): Promise<PartnerUser> => {
    const response = await apiService.post('/api/v1/partner-users', partnerUser);
    return response.data;
  },

  updatePartnerUser: async (id: number, partnerUser: Omit<PartnerUser, 'id' | 'createdAt' | 'updatedAt' | 'partnerName'>): Promise<PartnerUser> => {
    const response = await apiService.put(`/api/v1/partner-users/${id}`, partnerUser);
    return response.data;
  },

  deletePartnerUser: async (id: number): Promise<void> => {
    await apiService.delete(`/api/v1/partner-users/${id}`);
  },

  getPartnerUsersByPartnerId: async (partnerId: number): Promise<PartnerUser[]> => {
    const response = await apiService.get(`/api/v1/partner-users/partner/${partnerId}`);
    return response.data;
  },

  getPartnerUserByEmail: async (email: string): Promise<PartnerUser> => {
    const response = await apiService.get(`/api/v1/partner-users/email/${email}`);
    return response.data;
  },

  searchPartnerUsers: async (params: {
    role?: string;
    active?: boolean;
  }): Promise<PartnerUser[]> => {
    const response = await apiService.get('/api/v1/partner-users/search', { params });
    return response.data;
  },
};
