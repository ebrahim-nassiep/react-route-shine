// Common types for the Uhuru Tourism Platform

export interface User {
  id: string
  email: string
  username: string
  firstName: string
  lastName: string
  enabled: boolean
  roles: UserRole[]
  createdAt: string
  updatedAt: string
}

export interface UserRole {
  id: string
  name: string
  description?: string
}

export interface Partner {
  id: string
  name: string
  email: string
  phone?: string
  address?: string
  status: 'ACTIVE' | 'INACTIVE' | 'PENDING'
  createdAt: string
  updatedAt: string
}

export interface Agent {
  id: string
  agentName: string
  firstName: string
  surname: string
  email: string
  contactNumber?: string
  partnerId: string
  partnerName?: string
  status: 'ACTIVE' | 'INACTIVE' | 'PENDING'
  createdAt: string
  updatedAt: string
}

export interface Product {
  id: string
  name: string
  description: string
  category: ProductCategory
  price: number
  currency: string
  duration: number
  maxCapacity: number
  location: Location
  status: 'ACTIVE' | 'INACTIVE' | 'DRAFT'
  createdAt: string
  updatedAt: string
}

export interface ProductCategory {
  id: string
  name: string
  description?: string
}

export interface Location {
  id: string
  name: string
  city: City
  region: Region
  latitude?: number
  longitude?: number
}

export interface City {
  id: string
  name: string
  region: Region
  country: string
}

export interface Region {
  id: string
  name: string
  country: string
}

export interface Booking {
  id: string
  bookingReference: string
  product: Product
  customer: Customer
  partner: Partner
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED'
  bookingDate: string
  travelDate: string
  numberOfPeople: number
  totalAmount: number
  currency: string
  createdAt: string
  updatedAt: string
}

export interface Customer {
  id: string
  firstName: string
  lastName: string
  email: string
  phone?: string
  nationality?: string
}

export interface FieldStaff {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  role: 'GUIDE' | 'DRIVER' | 'COORDINATOR'
  status: 'ACTIVE' | 'INACTIVE'
  location: Location
}

export interface Vehicle {
  id: string
  make: string
  model: string
  year: number
  licensePlate: string
  capacity: number
  type: 'BUS' | 'VAN' | 'CAR' | 'TRUCK'
  status: 'AVAILABLE' | 'IN_USE' | 'MAINTENANCE'
  location: Location
}

export interface StaffPricing {
  id: string
  role: string
  hourlyRate: number
  dailyRate: number
  currency: string
  location: Location
}

export interface VehiclePricing {
  id: string
  vehicleType: string
  hourlyRate: number
  dailyRate: number
  fuelCostPerKm: number
  currency: string
  location: Location
}

// API Response types
export interface ApiResponse<T> {
  data: T
  message?: string
  status: number
}

export interface PaginatedResponse<T> {
  content: T[]
  totalElements: number
  totalPages: number
  size: number
  number: number
  first: boolean
  last: boolean
}

// Form types
export interface LoginForm {
  username: string
  password: string
}

export interface BookingForm {
  productId: string
  customerId: string
  travelDate: string
  numberOfPeople: number
  specialRequests?: string
}

export interface PartnerForm {
  name: string
  email: string
  phone?: string
  address?: string
  sector?: string
}

export interface ProductForm {
  name: string
  description: string
  categoryId: string
  price: number
  currency: string
  duration: number
  maxCapacity: number
  locationId: string
}
