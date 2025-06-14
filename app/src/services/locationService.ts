import { apiService } from './api';
import type {
  City,
  Region,
  Location,
  LocationType,
  Currency,
  LocationFilters,
  CreateLocationRequest,
  UpdateLocationRequest
} from '../types/location';
import {
  mockCities,
  mockRegions,
  mockLocations,
  mockLocationTypes,
  mockCurrencies
} from '../types/location';

// All database operations now go through Spring Boot microservices

// Enhanced Location Service with real API integration for Nabiel's workflow
// Connects to existing lookup-service backend (port 8100) via API Gateway (port 8080)

// Enhanced Location Service with real API integration for Nabiel's workflow
export const locationService = {
  // Health check for API availability
  checkApiHealth: async (): Promise<boolean> => {
    try {
      await apiService.get('/actuator/health');
      return true;
    } catch (error) {
      console.warn('Location service health check failed, using fallback');
      return false;
    }
  },

  // Enhanced location search with fuzzy matching for Nabiel's workflow
  searchLocations: async (searchTerm: string, filters?: LocationFilters): Promise<Location[]> => {
    try {
      const params = {
        search: searchTerm,
        ...filters
      };
      const locations = await apiService.get<Location[]>('/api/v1/locations', params);
      console.log(`Found ${locations.length} locations matching "${searchTerm}"`);
      return locations;
    } catch (error) {
      console.warn('Location search API unavailable, using mock data');
      // Fallback to mock data with client-side filtering
      return mockLocations.filter(location =>
        location.locationName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        location.cityName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        location.regionName?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
  },

  // Get location suggestions for autocomplete (for Nabiel's quick search)
  getLocationSuggestions: async (partialName: string, maxResults: number = 5): Promise<Location[]> => {
    try {
      const params = {
        search: partialName,
        limit: maxResults
      };
      return await apiService.get<Location[]>('/api/v1/locations/suggestions', params);
    } catch (error) {
      console.warn('Location suggestions API unavailable, using mock data');
      // Fallback to mock data
      return mockLocations
        .filter(location =>
          location.locationName.toLowerCase().startsWith(partialName.toLowerCase())
        )
        .slice(0, maxResults);
    }
  },

  // Location CRUD operations
  getAllLocations: async (filters?: LocationFilters): Promise<Location[]> => {
    try {
      const params = filters ? { ...filters } : {};
      return await apiService.get<Location[]>('/api/v1/locations', params);
    } catch (error) {
      console.warn('Location API unavailable, using mock data');
      let locations = [...mockLocations];

      if (filters) {
        if (filters.cityId) {
          locations = locations.filter(l => l.cityId === filters.cityId);
        }
        if (filters.locationTypeId) {
          locations = locations.filter(l => l.locationTypeId === filters.locationTypeId);
        }
        if (filters.active !== undefined) {
          locations = locations.filter(l => l.active === filters.active);
        }
        if (filters.search) {
          const searchLower = filters.search.toLowerCase();
          locations = locations.filter(l =>
            l.locationName.toLowerCase().includes(searchLower) ||
            l.description?.toLowerCase().includes(searchLower) ||
            l.cityName?.toLowerCase().includes(searchLower)
          );
        }
        if (filters.hasProducts) {
          locations = locations.filter(l => l.productCount && l.productCount > 0);
        }
      }

      return locations;
    }
  },

  getLocationById: async (id: number | string): Promise<Location> => {
    try {
      return await apiService.get<Location>(`/api/v1/locations/${id}`);
    } catch (error) {
      console.warn('API unavailable, using mock data for location');
      const location = mockLocations.find(l => l.id === Number(id));
      if (!location) {
        throw new Error(`Location with id ${id} not found`);
      }
      return location;
    }
  },

  createLocation: async (location: CreateLocationRequest): Promise<Location> => {
    try {
      return await apiService.post<Location>('/api/v1/locations', location);
    } catch (error) {
      console.warn('API unavailable, simulating location creation');
      const city = mockCities.find(c => c.id === location.cityId);
      const locationType = mockLocationTypes.find(lt => lt.id === location.locationTypeId);

      const newLocation: Location = {
        id: Math.max(...mockLocations.map(l => l.id || 0)) + 1,
        ...location,
        active: true,
        cityName: city?.cityName,
        regionName: city?.regionName,
        locationTypeName: locationType?.typeName,
        productCount: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      mockLocations.push(newLocation);
      return newLocation;
    }
  },

  updateLocation: async (id: number | string, location: UpdateLocationRequest): Promise<Location> => {
    try {
      return await apiService.put<Location>(`/api/v1/locations/${id}`, location);
    } catch (error) {
      console.warn('API unavailable, simulating location update');
      const index = mockLocations.findIndex(l => l.id === Number(id));
      if (index === -1) {
        throw new Error(`Location with id ${id} not found`);
      }
      mockLocations[index] = {
        ...mockLocations[index],
        ...location,
        updatedAt: new Date().toISOString()
      };
      return mockLocations[index];
    }
  },

  deleteLocation: async (id: number | string): Promise<void> => {
    try {
      await apiService.delete(`/api/v1/locations/${id}`);
    } catch (error) {
      console.warn('API unavailable, simulating location deletion');
      const index = mockLocations.findIndex(l => l.id === Number(id));
      if (index === -1) {
        throw new Error(`Location with id ${id} not found`);
      }
      mockLocations.splice(index, 1);
    }
  },

  // Get locations by city (for Nabiel's city-specific searches)
  getLocationsByCity: async (cityId: number): Promise<Location[]> => {
    const filters: LocationFilters = { cityId };
    return locationService.getAllLocations(filters);
  },

  // Get locations by type (for Nabiel's type-specific filtering)
  getLocationsByType: async (locationTypeId: number): Promise<Location[]> => {
    const filters: LocationFilters = { locationTypeId };
    return locationService.getAllLocations(filters);
  },

  // Get popular locations for quick access
  getPopularLocations: async (regionId?: number, limit: number = 10): Promise<Location[]> => {
    try {
      const params = {
        popular: true,
        regionId,
        limit
      };
      return await apiService.get<Location[]>('/api/v1/locations/popular', params);
    } catch (error) {
      console.warn('Popular locations API unavailable, using mock data');
      // Return top locations from mock data
      return mockLocations
        .filter(location => !regionId || location.cityId === regionId)
        .sort((a, b) => (b.productCount || 0) - (a.productCount || 0))
        .slice(0, limit);
    }
  }
};

// Enhanced City Service with real API integration for Nabiel's workflow
export const cityService = {
  // Get all cities with enhanced error handling
  getAllCities: async (): Promise<City[]> => {
    try {
      const cities = await apiService.get<City[]>('/api/v1/cities');
      console.log(`Loaded ${cities.length} cities from backend`);
      return cities;
    } catch (error) {
      console.warn('Cities API unavailable, using mock data');
      return mockCities;
    }
  },

  // Get city by ID with detailed logging for Nabiel's debugging
  getCityById: async (id: number): Promise<City> => {
    try {
      const city = await apiService.get<City>(`/api/v1/cities/${id}`);
      console.log(`Loaded city: ${city.cityName} from backend`);
      return city;
    } catch (error) {
      console.warn(`City API unavailable for ID ${id}, using mock data`);
      const city = mockCities.find(c => c.id === id);
      if (!city) {
        throw new Error(`City with id ${id} not found`);
      }
      return city;
    }
  },

  // Search cities by name (for Nabiel's city search functionality)
  searchCities: async (searchTerm: string): Promise<City[]> => {
    try {
      const params = { search: searchTerm };
      const cities = await apiService.get<City[]>('/api/v1/cities', params);
      console.log(`Found ${cities.length} cities matching "${searchTerm}"`);
      return cities;
    } catch (error) {
      console.warn('City search API unavailable, using mock data');
      return mockCities.filter(city =>
        city.cityName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        city.regionName?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
  },

  getCitiesByRegion: async (regionId: number): Promise<City[]> => {
    try {
      return await apiService.get<City[]>(`/api/v1/regions/${regionId}/cities`);
    } catch (error) {
      console.warn('API unavailable, using mock data for cities by region');
      return mockCities.filter(c => c.regionId === regionId);
    }
  },

  getCitiesByCountry: async (countryCode: string): Promise<City[]> => {
    try {
      return await apiService.get<City[]>('/api/v1/cities', { countryCode });
    } catch (error) {
      console.warn('API unavailable, using mock data for cities by country');
      return mockCities.filter(c => c.countryCode === countryCode);
    }
  },

  createCity: async (city: Omit<City, 'id' | 'createdAt' | 'updatedAt' | 'regionName' | 'countryName' | 'locationCount' | 'productCount'>): Promise<City> => {
    try {
      return await apiService.post<City>('/api/v1/cities', city);
    } catch (error) {
      console.warn('API unavailable, simulating city creation');
      const region = mockRegions.find(r => r.id === city.regionId);
      const newCity: City = {
        id: Math.max(...mockCities.map(c => c.id || 0)) + 1,
        ...city,
        regionName: region?.regionName,
        countryName: region?.countryName,
        locationCount: 0,
        productCount: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      mockCities.push(newCity);
      return newCity;
    }
  }
};

// Region Service
export const regionService = {
  getAllRegions: async (): Promise<Region[]> => {
    try {
      return await apiService.get<Region[]>('/api/v1/regions');
    } catch (error) {
      console.warn('API unavailable, using mock data for regions');
      return mockRegions;
    }
  },

  getRegionById: async (id: number): Promise<Region> => {
    try {
      return await apiService.get<Region>(`/api/v1/regions/${id}`);
    } catch (error) {
      console.warn('API unavailable, using mock data for region');
      const region = mockRegions.find(r => r.id === id);
      if (!region) {
        throw new Error(`Region with id ${id} not found`);
      }
      return region;
    }
  },

  getRegionsByCountry: async (countryCode: string): Promise<Region[]> => {
    try {
      return await apiService.get<Region[]>('/api/v1/regions', { countryCode });
    } catch (error) {
      console.warn('API unavailable, using mock data for regions by country');
      return mockRegions.filter(r => r.countryCode === countryCode);
    }
  }
};

// Location Type Service
export const locationTypeService = {
  getAllLocationTypes: async (): Promise<LocationType[]> => {
    try {
      return await apiService.get<LocationType[]>('/api/v1/location-types');
    } catch (error) {
      console.warn('API unavailable, using mock data for location types');
      return mockLocationTypes;
    }
  },

  getLocationTypeById: async (id: number): Promise<LocationType> => {
    try {
      return await apiService.get<LocationType>(`/api/v1/location-types/${id}`);
    } catch (error) {
      console.warn('API unavailable, using mock data for location type');
      const locationType = mockLocationTypes.find(lt => lt.id === id);
      if (!locationType) {
        throw new Error(`Location type with id ${id} not found`);
      }
      return locationType;
    }
  },

  createLocationType: async (locationType: Omit<LocationType, 'id' | 'createdAt' | 'updatedAt' | 'locationCount'>): Promise<LocationType> => {
    try {
      return await apiService.post<LocationType>('/api/v1/location-types', locationType);
    } catch (error) {
      console.warn('API unavailable, simulating location type creation');
      const newLocationType: LocationType = {
        id: Math.max(...mockLocationTypes.map(lt => lt.id || 0)) + 1,
        ...locationType,
        locationCount: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      mockLocationTypes.push(newLocationType);
      return newLocationType;
    }
  }
};

// Currency Service
export const currencyService = {
  getAllCurrencies: async (): Promise<Currency[]> => {
    try {
      return await apiService.get<Currency[]>('/api/v1/currencies');
    } catch (error) {
      console.warn('API unavailable, using mock data for currencies');
      return mockCurrencies;
    }
  },

  getCurrencyByCode: async (currencyCode: string): Promise<Currency> => {
    try {
      return await apiService.get<Currency>(`/api/v1/currencies/${currencyCode}`);
    } catch (error) {
      console.warn('API unavailable, using mock data for currency');
      const currency = mockCurrencies.find(c => c.currencyCode === currencyCode);
      if (!currency) {
        throw new Error(`Currency with code ${currencyCode} not found`);
      }
      return currency;
    }
  },

  getActiveCurrencies: async (): Promise<Currency[]> => {
    try {
      return await apiService.get<Currency[]>('/api/v1/currencies', { active: true });
    } catch (error) {
      console.warn('API unavailable, using mock data for active currencies');
      return mockCurrencies.filter(c => c.active);
    }
  }
};
