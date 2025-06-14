import { apiService } from './api'
import type { Operator, CreateOperatorRequest, UpdateOperatorRequest, OperatorStats } from '@/types/operator'

// Mock data for fallback
const mockOperators: Operator[] = [
  {
    id: '1',
    operatorName: 'Safari Adventures Kenya',
    email: 'info@safariadventures.ke',
    contactNumber: '+254712345678',
    contactPerson: 'James Mwangi',
    // Address Information
    country: 'Kenya',
    city: 'Nairobi',
    postalAddress: 'P.O. Box 12345, Nairobi 00100, Kenya',
    officeAddress: '123 Safari Street, Westlands, Nairobi',
    // Financial Details
    vatNumber: 'VAT001234567',
    accountUser: 'james.mwangi@safariadventures.ke',
    paymentType: 'ACCOUNT',
    receiveBookingConfirmation: true,
    // Cities of Operation
    citiesOfOperation: ['Nairobi', 'Mombasa', 'Nakuru', 'Arusha', 'Zanzibar'],
    status: 'ACTIVE',
    createdAt: '2025-01-14T10:00:00Z',
    updatedAt: '2025-01-14T10:00:00Z'
  },
  {
    id: '2',
    operatorName: 'Kilimanjaro Expeditions',
    email: 'bookings@kiliexpeditions.tz',
    contactNumber: '+255789123456',
    contactPerson: 'Maria Temba',
    // Address Information
    country: 'Tanzania',
    city: 'Arusha',
    postalAddress: 'P.O. Box 5678, Arusha, Tanzania',
    officeAddress: '456 Mountain View Road, Arusha',
    // Financial Details
    vatNumber: 'VAT987654321',
    accountUser: 'maria.temba@kiliexpeditions.tz',
    paymentType: 'PREPAID',
    receiveBookingConfirmation: false,
    // Cities of Operation
    citiesOfOperation: ['Arusha', 'Dar es Salaam', 'Mwanza', 'Dodoma'],
    status: 'ACTIVE',
    createdAt: '2025-01-12T10:00:00Z',
    updatedAt: '2025-01-12T10:00:00Z'
  },
  {
    id: '3',
    operatorName: 'Gorilla Trekking Uganda',
    email: 'contact@gorillatrekking.ug',
    contactNumber: '+256701234567',
    contactPerson: 'Robert Ssemakula',
    // Address Information
    country: 'Uganda',
    city: 'Kampala',
    postalAddress: 'P.O. Box 9876, Kampala, Uganda',
    officeAddress: '789 Wildlife Avenue, Kampala',
    // Financial Details
    vatNumber: 'VAT555666777',
    accountUser: 'robert.ssemakula@gorillatrekking.ug',
    paymentType: 'ACCOUNT',
    receiveBookingConfirmation: true,
    // Cities of Operation
    citiesOfOperation: ['Kampala', 'Entebbe', 'Jinja', 'Mbarara'],
    status: 'ACTIVE',
    createdAt: '2025-01-10T10:00:00Z',
    updatedAt: '2025-01-10T10:00:00Z'
  },
  {
    id: '4',
    operatorName: 'Cape Town Adventures',
    email: 'info@capetownadventures.co.za',
    contactNumber: '+27821234567',
    contactPerson: 'Sarah van der Merwe',
    // Address Information
    country: 'South Africa',
    city: 'Cape Town',
    postalAddress: 'P.O. Box 4321, Cape Town 8000, South Africa',
    officeAddress: '321 Table Mountain Road, Cape Town',
    // Financial Details
    vatNumber: 'VAT888999000',
    accountUser: 'sarah.vandermerwe@capetownadventures.co.za',
    paymentType: 'PREPAID',
    receiveBookingConfirmation: true,
    // Cities of Operation
    citiesOfOperation: ['Cape Town', 'Johannesburg', 'Durban', 'Port Elizabeth'],
    status: 'PENDING',
    createdAt: '2025-01-08T10:00:00Z',
    updatedAt: '2025-01-08T10:00:00Z'
  },
  {
    id: '5',
    operatorName: 'Rwanda Eco Tours',
    email: 'tours@rwandaeco.rw',
    contactNumber: '+250788123456',
    contactPerson: 'Jean Baptiste Uwimana',
    // Address Information
    country: 'Rwanda',
    city: 'Kigali',
    postalAddress: 'P.O. Box 1111, Kigali, Rwanda',
    officeAddress: '111 Eco Street, Kigali',
    // Financial Details
    vatNumber: 'VAT111222333',
    accountUser: 'jean.uwimana@rwandaeco.rw',
    paymentType: 'ACCOUNT',
    receiveBookingConfirmation: false,
    // Cities of Operation
    citiesOfOperation: ['Kigali', 'Butare', 'Gisenyi'],
    status: 'INACTIVE',
    createdAt: '2024-12-15T10:00:00Z',
    updatedAt: '2024-12-15T10:00:00Z'
  },
  {
    id: '6',
    operatorName: 'Desert Safaris Namibia',
    email: 'safaris@desertsafaris.na',
    contactNumber: '+264811234567',
    contactPerson: 'Hans Mueller',
    // Address Information
    country: 'Namibia',
    city: 'Windhoek',
    postalAddress: 'P.O. Box 7777, Windhoek, Namibia',
    officeAddress: '777 Desert Road, Windhoek',
    // Financial Details
    vatNumber: 'VAT444555666',
    accountUser: 'hans.mueller@desertsafaris.na',
    paymentType: 'PREPAID',
    receiveBookingConfirmation: true,
    // Cities of Operation
    citiesOfOperation: ['Windhoek'],
    status: 'ACTIVE',
    createdAt: '2025-01-05T10:00:00Z',
    updatedAt: '2025-01-05T10:00:00Z'
  }
]

const mockStats: OperatorStats = {
  totalOperators: 6,
  activeOperators: 4,
  inactiveOperators: 1,
  newOperatorsThisMonth: 3
}

class OperatorService {
  private async fetchWithFallback<T>(
    apiCall: () => Promise<any>,
    fallbackData: T,
    errorMessage: string
  ): Promise<T> {
    try {
      const response = await apiCall()
      return response.data || fallbackData
    } catch (error) {
      console.warn(`${errorMessage}, using fallback data:`, error)
      return fallbackData
    }
  }

  async getOperators(): Promise<Operator[]> {
    return this.fetchWithFallback(
      () => apiService.operators.getAll(),
      mockOperators,
      'API call failed for operators'
    )
  }

  async getOperatorById(id: string): Promise<Operator> {
    const fallbackOperator = mockOperators.find(op => op.id === id)
    if (!fallbackOperator) {
      throw new Error(`Operator with id ${id} not found`)
    }

    return this.fetchWithFallback(
      () => apiService.operators.getById(id),
      fallbackOperator,
      `API call failed for operator ${id}`
    )
  }

  async createOperator(operatorData: CreateOperatorRequest): Promise<Operator> {
    const newOperator: Operator = {
      id: Date.now().toString(),
      ...operatorData,
      status: 'PENDING',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    return this.fetchWithFallback(
      () => apiService.operators.create(operatorData),
      newOperator,
      'API call failed for creating operator'
    )
  }

  async updateOperator(operatorData: UpdateOperatorRequest): Promise<Operator> {
    const existingOperator = mockOperators.find(op => op.id === operatorData.id)
    const updatedOperator: Operator = {
      ...existingOperator!,
      ...operatorData,
      updatedAt: new Date().toISOString()
    }

    return this.fetchWithFallback(
      () => apiService.operators.update(operatorData.id, operatorData),
      updatedOperator,
      `API call failed for updating operator ${operatorData.id}`
    )
  }

  async deleteOperator(id: string): Promise<void> {
    return this.fetchWithFallback(
      () => apiService.operators.delete(id),
      undefined,
      `API call failed for deleting operator ${id}`
    )
  }

  async getOperatorStats(): Promise<OperatorStats> {
    return this.fetchWithFallback(
      () => apiService.operators.getStats(),
      mockStats,
      'API call failed for operator stats'
    )
  }

  async searchOperators(query: string): Promise<Operator[]> {
    const filtered = mockOperators.filter(operator =>
      operator.operatorName.toLowerCase().includes(query.toLowerCase()) ||
      operator.email.toLowerCase().includes(query.toLowerCase()) ||
      (operator.contactPerson && operator.contactPerson.toLowerCase().includes(query.toLowerCase())) ||
      (operator.country && operator.country.toLowerCase().includes(query.toLowerCase())) ||
      (operator.city && operator.city.toLowerCase().includes(query.toLowerCase())) ||
      operator.citiesOfOperation.some(city => city.toLowerCase().includes(query.toLowerCase()))
    )

    // For now, just return filtered mock data since search endpoint doesn't exist yet
    return Promise.resolve(filtered)
  }
}

export const operatorService = new OperatorService()
