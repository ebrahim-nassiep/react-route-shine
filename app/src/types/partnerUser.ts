export interface PartnerUser {
  id: string
  firstName: string
  lastName: string
  email: string
  phone?: string
  role: 'ADMIN' | 'USER' | 'VIEWER'
  status: 'ACTIVE' | 'INACTIVE' | 'PENDING'
  partnerId: string
  partnerName?: string
  createdAt: string
  updatedAt: string
  lastLoginAt?: string
}

export interface CreatePartnerUserRequest {
  firstName: string
  lastName: string
  email: string
  phone?: string
  role: 'ADMIN' | 'USER' | 'VIEWER'
  partnerId: string
  status?: 'ACTIVE' | 'INACTIVE' | 'PENDING'
}

export interface UpdatePartnerUserRequest {
  id: string
  firstName?: string
  lastName?: string
  email?: string
  phone?: string
  role?: 'ADMIN' | 'USER' | 'VIEWER'
  status?: 'ACTIVE' | 'INACTIVE' | 'PENDING'
}

export interface PartnerUserStats {
  totalUsers: number
  activeUsers: number
  inactiveUsers: number
  newUsersThisMonth: number
}

export interface PartnerUserFilters {
  search?: string
  role?: string
  status?: string
  partnerId?: string
}
