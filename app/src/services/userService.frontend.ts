import type { User, CreateUserRequest, UpdateUserRequest, UserStats } from '@/types/user'

const API_BASE_URL = 'http://localhost:8150/api/v1'

// Mock data for development
const mockUsers: User[] = [
  {
    id: '1',
    name: 'Nezaam Sydow',
    email: 'nezaam@capeka.com',
    username: 'nezaam',
    firstName: 'Nezaam',
    lastName: 'Sydow',
    enabled: true,
    roles: [{ id: '1', name: 'FIELD', description: 'Field Agent' }],
    updatedAt: '2025-01-14T00:00:00Z',
    mobileNumber: '+27123456789',
    role: 'field',
    status: 'Active',
    createdAt: '1/14/2025',
    title: 'mr',
    dateOfBirth: '1990-05-15',
    placeOfBirth: 'Cape Town',
    homeLanguage: 'english',
    idNumber: '9005155555555',
    passportNumber: 'A12345678',
    taxReferenceNumber: '1234567890',
    taxOffice: 'Cape Town',
    race: 'Coloured',
    nationality: 'south_africa'
  },
  {
    id: '2',
    name: 'ops user',
    email: 'ops@heloafrica.com',
    username: 'ops',
    firstName: 'ops',
    lastName: 'user',
    enabled: true,
    roles: [{ id: '2', name: 'OPERATIONS', description: 'Operations' }],
    updatedAt: '2025-01-14T00:00:00Z',
    mobileNumber: '+27987654321',
    role: 'operations',
    status: 'Active',
    createdAt: '1/14/2025',
    title: 'ms',
    dateOfBirth: '1985-08-22',
    placeOfBirth: 'Johannesburg',
    homeLanguage: 'afrikaans',
    idNumber: '8508225555555',
    passportNumber: 'B87654321',
    taxReferenceNumber: '2345678901',
    taxOffice: 'Johannesburg',
    race: 'African',
    nationality: 'south_africa'
  },
  {
    id: '3',
    name: 'admin super',
    email: 'admin@heloafrica.online',
    username: 'admin',
    firstName: 'admin',
    lastName: 'super',
    enabled: true,
    roles: [{ id: '3', name: 'SUPER_ADMIN', description: 'Super Admin' }],
    updatedAt: '2025-01-14T00:00:00Z',
    mobileNumber: '+27555666777',
    role: 'super_admin',
    status: 'Active',
    createdAt: '1/14/2025',
    title: 'dr',
    dateOfBirth: '1980-03-10',
    placeOfBirth: 'Durban',
    homeLanguage: 'english',
    idNumber: '8003105555555',
    passportNumber: 'C98765432',
    taxReferenceNumber: '3456789012',
    taxOffice: 'Durban',
    race: 'Indian',
    nationality: 'south_africa'
  },
  {
    id: '4',
    name: 'sales user',
    email: 'sales@heloafrica.com',
    username: 'sales',
    firstName: 'sales',
    lastName: 'user',
    enabled: true,
    roles: [{ id: '4', name: 'SALES', description: 'Sales' }],
    updatedAt: '2025-01-14T00:00:00Z',
    mobileNumber: '+27444555666',
    role: 'sales',
    status: 'Active',
    createdAt: '1/14/2025',
    title: 'mrs',
    dateOfBirth: '1992-11-28',
    placeOfBirth: 'Port Elizabeth',
    homeLanguage: 'xhosa',
    idNumber: '9211285555555',
    passportNumber: 'D11223344',
    taxReferenceNumber: '4567890123',
    taxOffice: 'Port Elizabeth',
    race: 'African',
    nationality: 'south_africa'
  },
  {
    id: '5',
    name: 'Mohamed Baba',
    email: 'moh1974.baba@gmail.com',
    username: 'mohamed',
    firstName: 'Mohamed',
    lastName: 'Baba',
    enabled: true,
    roles: [{ id: '3', name: 'SUPER_ADMIN', description: 'Super Admin' }],
    updatedAt: '2025-01-13T00:00:00Z',
    mobileNumber: '+27333444555',
    role: 'super_admin',
    status: 'Active',
    createdAt: '1/13/2025',
    title: 'mr',
    dateOfBirth: '1974-07-12',
    placeOfBirth: 'Cape Town',
    homeLanguage: 'english',
    idNumber: '7407125555555',
    passportNumber: 'E55667788',
    taxReferenceNumber: '5678901234',
    taxOffice: 'Cape Town',
    race: 'Coloured',
    nationality: 'south_africa'
  },
  {
    id: '6',
    name: 'Ebrahim Nassiep',
    email: 'ebrahim.nassiep@gmail.com',
    username: 'ebrahim',
    firstName: 'Ebrahim',
    lastName: 'Nassiep',
    enabled: true,
    roles: [{ id: '3', name: 'SUPER_ADMIN', description: 'Super Admin' }],
    updatedAt: '2025-01-12T00:00:00Z',
    mobileNumber: '+27222333444',
    role: 'super_admin',
    status: 'Active',
    createdAt: '1/12/2025',
    title: 'prof',
    dateOfBirth: '1978-09-05',
    placeOfBirth: 'Pretoria',
    homeLanguage: 'afrikaans',
    idNumber: '7809055555555',
    passportNumber: 'F99887766',
    taxReferenceNumber: '6789012345',
    taxOffice: 'Pretoria',
    race: 'Coloured',
    nationality: 'south_africa'
  }
]

const mockStats: UserStats = {
  totalUsers: 6,
  activeUsers: 6,
  inactiveUsers: 0,
  newUsersThisMonth: 3
}

class UserService {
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

  async getAllUsers(): Promise<User[]> {
    return this.fetchWithFallback('/users', {}, mockUsers)
  }

  async getUserById(id: string): Promise<User | null> {
    const user = mockUsers.find(u => u.id === id)
    return this.fetchWithFallback(`/users/${id}`, {}, user || null)
  }

  async createUser(userData: CreateUserRequest): Promise<User> {
    const newUser: User = {
      id: Date.now().toString(),
      name: `${userData.firstName} ${userData.lastName}`,
      email: userData.email,
      username: userData.username,
      firstName: userData.firstName,
      lastName: userData.lastName,
      enabled: true,
      roles: [{ id: '1', name: userData.role.toUpperCase(), description: userData.role }],
      updatedAt: new Date().toISOString(),
      mobileNumber: userData.phoneNumber,
      role: userData.role,
      status: 'Active',
      createdAt: new Date().toLocaleDateString(),
      // Additional optional fields
      title: userData.title,
      dateOfBirth: userData.dateOfBirth,
      placeOfBirth: userData.placeOfBirth,
      homeLanguage: userData.homeLanguage,
      idNumber: userData.idNumber,
      passportNumber: userData.passportNumber,
      taxReferenceNumber: userData.taxReferenceNumber,
      taxOffice: userData.taxOffice,
      race: userData.race,
      nationality: userData.nationality
    }

    return this.fetchWithFallback(
      '/users',
      {
        method: 'POST',
        body: JSON.stringify(userData),
      },
      newUser
    )
  }

  async updateUser(userData: UpdateUserRequest): Promise<User> {
    const existingUser = mockUsers.find(u => u.id === userData.id)
    const updatedUser: User = {
      ...existingUser!,
      ...userData,
      name: userData.firstName && userData.lastName 
        ? `${userData.firstName} ${userData.lastName}` 
        : existingUser?.name || ''
    }

    return this.fetchWithFallback(
      `/users/${userData.id}`,
      {
        method: 'PUT',
        body: JSON.stringify(userData),
      },
      updatedUser
    )
  }

  async deleteUser(id: string): Promise<void> {
    return this.fetchWithFallback(
      `/users/${id}`,
      {
        method: 'DELETE',
      },
      undefined
    )
  }

  async getUserStats(): Promise<UserStats> {
    return this.fetchWithFallback('/users/stats', {}, mockStats)
  }

  async searchUsers(query: string): Promise<User[]> {
    const filtered = mockUsers.filter(user =>
      user.name.toLowerCase().includes(query.toLowerCase()) ||
      user.email.toLowerCase().includes(query.toLowerCase()) ||
      user.role.toLowerCase().includes(query.toLowerCase())
    )
    
    return this.fetchWithFallback(
      `/users/search?q=${encodeURIComponent(query)}`,
      {},
      filtered
    )
  }
}

export const userService = new UserService()
