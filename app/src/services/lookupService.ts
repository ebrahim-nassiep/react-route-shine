import { apiService } from './api';

// Types for Lookup Service
export interface City {
  id: number;
  name: string;
  countryCode: string;
  regionId: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Region {
  id: number;
  name: string;
  countryCode: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Location {
  id: number;
  name: string;
  description?: string;
  address?: string;
  latitude?: number;
  longitude?: number;
  cityId: number;
  locationTypeId: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Currency {
  id: number;
  code: string;
  name: string;
  symbol: string;
  exchangeRate: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface LocationType {
  id: number;
  name: string;
  description?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// API Response wrapper
interface ApiResponse<T> {
  data: T;
  message?: string;
  status: string;
}

// Lookup Service Class
export class LookupService {
  private readonly baseUrl = '/api/v1';

  // Cities
  async getAllCities(): Promise<City[]> {
    try {
      const response = await apiService.get<City[]>(`${this.baseUrl}/cities`);
      return response;
    } catch (error) {
      console.error('Failed to fetch cities:', error);
      throw new Error('Failed to fetch cities');
    }
  }

  async getCityById(id: number): Promise<City> {
    try {
      const response = await apiService.get<City>(`${this.baseUrl}/cities/${id}`);
      return response;
    } catch (error) {
      console.error(`Failed to fetch city ${id}:`, error);
      throw new Error(`Failed to fetch city ${id}`);
    }
  }

  async createCity(city: Omit<City, 'id' | 'createdAt' | 'updatedAt'>): Promise<City> {
    try {
      const response = await apiService.post<City>(`${this.baseUrl}/cities`, city);
      return response;
    } catch (error) {
      console.error('Failed to create city:', error);
      throw new Error('Failed to create city');
    }
  }

  async updateCity(id: number, city: Partial<Omit<City, 'id' | 'createdAt' | 'updatedAt'>>): Promise<City> {
    try {
      const response = await apiService.put<City>(`${this.baseUrl}/cities/${id}`, city);
      return response;
    } catch (error) {
      console.error(`Failed to update city ${id}:`, error);
      throw new Error(`Failed to update city ${id}`);
    }
  }

  async deleteCity(id: number): Promise<void> {
    try {
      await apiService.delete(`${this.baseUrl}/cities/${id}`);
    } catch (error) {
      console.error(`Failed to delete city ${id}:`, error);
      throw new Error(`Failed to delete city ${id}`);
    }
  }

  // Regions
  async getAllRegions(): Promise<Region[]> {
    try {
      const response = await apiService.get<Region[]>(`${this.baseUrl}/regions`);
      return response;
    } catch (error) {
      console.error('Failed to fetch regions:', error);
      throw new Error('Failed to fetch regions');
    }
  }

  async getRegionById(id: number): Promise<Region> {
    try {
      const response = await apiService.get<Region>(`${this.baseUrl}/regions/${id}`);
      return response;
    } catch (error) {
      console.error(`Failed to fetch region ${id}:`, error);
      throw new Error(`Failed to fetch region ${id}`);
    }
  }

  async createRegion(region: Omit<Region, 'id' | 'createdAt' | 'updatedAt'>): Promise<Region> {
    try {
      const response = await apiService.post<Region>(`${this.baseUrl}/regions`, region);
      return response;
    } catch (error) {
      console.error('Failed to create region:', error);
      throw new Error('Failed to create region');
    }
  }

  async updateRegion(id: number, region: Partial<Omit<Region, 'id' | 'createdAt' | 'updatedAt'>>): Promise<Region> {
    try {
      const response = await apiService.put<Region>(`${this.baseUrl}/regions/${id}`, region);
      return response;
    } catch (error) {
      console.error(`Failed to update region ${id}:`, error);
      throw new Error(`Failed to update region ${id}`);
    }
  }

  async deleteRegion(id: number): Promise<void> {
    try {
      await apiService.delete(`${this.baseUrl}/regions/${id}`);
    } catch (error) {
      console.error(`Failed to delete region ${id}:`, error);
      throw new Error(`Failed to delete region ${id}`);
    }
  }

  // Locations
  async getAllLocations(): Promise<Location[]> {
    try {
      const response = await apiService.get<Location[]>(`${this.baseUrl}/locations`);
      return response;
    } catch (error) {
      console.error('Failed to fetch locations:', error);
      throw new Error('Failed to fetch locations');
    }
  }

  async getLocationById(id: number): Promise<Location> {
    try {
      const response = await apiService.get<Location>(`${this.baseUrl}/locations/${id}`);
      return response;
    } catch (error) {
      console.error(`Failed to fetch location ${id}:`, error);
      throw new Error(`Failed to fetch location ${id}`);
    }
  }

  async createLocation(location: Omit<Location, 'id' | 'createdAt' | 'updatedAt'>): Promise<Location> {
    try {
      const response = await apiService.post<Location>(`${this.baseUrl}/locations`, location);
      return response;
    } catch (error) {
      console.error('Failed to create location:', error);
      throw new Error('Failed to create location');
    }
  }

  async updateLocation(id: number, location: Partial<Omit<Location, 'id' | 'createdAt' | 'updatedAt'>>): Promise<Location> {
    try {
      const response = await apiService.put<Location>(`${this.baseUrl}/locations/${id}`, location);
      return response;
    } catch (error) {
      console.error(`Failed to update location ${id}:`, error);
      throw new Error(`Failed to update location ${id}`);
    }
  }

  async deleteLocation(id: number): Promise<void> {
    try {
      await apiService.delete(`${this.baseUrl}/locations/${id}`);
    } catch (error) {
      console.error(`Failed to delete location ${id}:`, error);
      throw new Error(`Failed to delete location ${id}`);
    }
  }

  // Currencies
  async getAllCurrencies(): Promise<Currency[]> {
    try {
      const response = await apiService.get<Currency[]>(`${this.baseUrl}/currencies`);
      return response;
    } catch (error) {
      console.error('Failed to fetch currencies:', error);
      throw new Error('Failed to fetch currencies');
    }
  }

  async getCurrencyById(id: number): Promise<Currency> {
    try {
      const response = await apiService.get<Currency>(`${this.baseUrl}/currencies/${id}`);
      return response;
    } catch (error) {
      console.error(`Failed to fetch currency ${id}:`, error);
      throw new Error(`Failed to fetch currency ${id}`);
    }
  }

  // Location Types
  async getAllLocationTypes(): Promise<LocationType[]> {
    try {
      const response = await apiService.get<LocationType[]>(`${this.baseUrl}/location-types`);
      return response;
    } catch (error) {
      console.error('Failed to fetch location types:', error);
      throw new Error('Failed to fetch location types');
    }
  }

  async getLocationTypeById(id: number): Promise<LocationType> {
    try {
      const response = await apiService.get<LocationType>(`${this.baseUrl}/location-types/${id}`);
      return response;
    } catch (error) {
      console.error(`Failed to fetch location type ${id}:`, error);
      throw new Error(`Failed to fetch location type ${id}`);
    }
  }

  // Health check
  async healthCheck(): Promise<boolean> {
    return await apiService.healthCheck('lookup-service');
  }
}

// Export singleton instance
export const lookupService = new LookupService();
