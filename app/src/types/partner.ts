import type { Partner as BasePartner } from '@/types'

export interface Partner extends BasePartner {
  contactNumber?: string
  address?: string
  website?: string
  description?: string
  contactPerson?: string
  businessRegistrationNumber?: string
  taxNumber?: string
  bankDetails?: string
  commissionRate?: number
  contractStartDate?: string
  contractEndDate?: string
  // New fields for reorganized form
  partOfGroup?: string
  sector?: string
  vatNumber?: string
  partnerRate?: number
  accountingNumber?: string
  accountUser?: string
  paymentType?: 'PREPAID' | 'ACCOUNT'
  receiveBookingConfirmation?: boolean
}

export interface CreatePartnerRequest {
  name: string
  email: string
  phone?: string
  address?: string
  website?: string
  description?: string
  contactPerson?: string
  businessRegistrationNumber?: string
  taxNumber?: string
  bankDetails?: string
  commissionRate?: number
  contractStartDate?: string
  contractEndDate?: string
  // New fields for reorganized form
  partOfGroup?: string
  sector?: string
  vatNumber?: string
  partnerRate?: number
  accountingNumber?: string
  accountUser?: string
  paymentType?: 'PREPAID' | 'ACCOUNT'
  receiveBookingConfirmation?: boolean
}

export interface UpdatePartnerRequest {
  id: string
  name?: string
  email?: string
  phone?: string
  address?: string
  website?: string
  description?: string
  contactPerson?: string
  status?: 'ACTIVE' | 'INACTIVE' | 'PENDING'
  businessRegistrationNumber?: string
  taxNumber?: string
  bankDetails?: string
  commissionRate?: number
  contractStartDate?: string
  contractEndDate?: string
  // New fields for reorganized form
  partOfGroup?: string
  sector?: string
  vatNumber?: string
  partnerRate?: number
  accountingNumber?: string
  accountUser?: string
  paymentType?: 'PREPAID' | 'ACCOUNT'
  receiveBookingConfirmation?: boolean
}

export interface PartnerFilters {
  search?: string
  type?: string
  status?: string
}

export interface PartnerStats {
  totalPartners: number
  activePartners: number
  inactivePartners: number
  newPartnersThisMonth: number
}
