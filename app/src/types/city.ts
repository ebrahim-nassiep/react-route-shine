export interface City {
  id: string
  name: string
  country: string
  province?: string
  population?: number
  timezone: string
  coordinates?: {
    latitude: number
    longitude: number
  }
  description?: string
  tourismHighlights?: string[]
  status: 'ACTIVE' | 'INACTIVE'
  createdAt: string
  updatedAt: string
}

export interface CreateCityRequest {
  name: string
  country: string
  province?: string
  population?: number
  timezone: string
  coordinates?: {
    latitude: number
    longitude: number
  }
  description?: string
  tourismHighlights?: string[]
}

export interface UpdateCityRequest {
  id: string
  name?: string
  country?: string
  province?: string
  population?: number
  timezone?: string
  coordinates?: {
    latitude: number
    longitude: number
  }
  description?: string
  tourismHighlights?: string[]
  status?: 'ACTIVE' | 'INACTIVE'
}

export interface CityStats {
  totalCities: number
  activeCities: number
  inactiveCities: number
  countriesCount: number
}