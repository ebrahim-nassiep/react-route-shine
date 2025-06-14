export interface Operator {
  id: string
  operatorName: string
  email: string
  contactNumber?: string
  contactPerson?: string
  // Address Information
  country?: string
  city?: string
  postalAddress?: string
  officeAddress?: string
  // Financial Details
  vatNumber?: string
  accountUser?: string
  paymentType: 'PREPAID' | 'ACCOUNT'
  receiveBookingConfirmation: boolean
  // Cities of Operation
  citiesOfOperation: string[]
  status: 'ACTIVE' | 'INACTIVE' | 'PENDING'
  createdAt: string
  updatedAt: string
}

export interface CreateOperatorRequest {
  operatorName: string
  email: string
  contactNumber?: string
  contactPerson?: string
  // Address Information
  country?: string
  city?: string
  postalAddress?: string
  officeAddress?: string
  // Financial Details
  vatNumber?: string
  accountUser?: string
  paymentType: 'PREPAID' | 'ACCOUNT'
  receiveBookingConfirmation: boolean
  // Cities of Operation
  citiesOfOperation: string[]
}

export interface UpdateOperatorRequest extends CreateOperatorRequest {
  id: string
}

export interface OperatorStats {
  totalOperators: number
  activeOperators: number
  inactiveOperators: number
  newOperatorsThisMonth: number
}
