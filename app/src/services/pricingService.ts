import { apiService } from './api';
import type {
  VehiclePricing,
  StaffPricing,
  ProductPricing,
  PricingRule,
  PricingFilters,
  CreateVehiclePricingRequest,
  CreateStaffPricingRequest
} from '../types/pricing';
import {
  mockVehiclePricing,
  mockStaffPricing,
  mockProductPricing
} from '../types/pricing';

// Vehicle Pricing Service
export const vehiclePricingService = {
  getAllVehiclePricing: async (filters?: PricingFilters): Promise<VehiclePricing[]> => {
    try {
      const params = filters ? { ...filters } : {};
      return await apiService.get<VehiclePricing[]>('/api/vehicle-pricing', params);
    } catch (error) {
      console.warn('API unavailable, using mock data for vehicle pricing');
      let pricing = [...mockVehiclePricing];
      
      if (filters) {
        if (filters.vehicleType) {
          pricing = pricing.filter(p => p.vehicleType.toLowerCase().includes(filters.vehicleType!.toLowerCase()));
        }
        if (filters.active !== undefined) {
          pricing = pricing.filter(p => p.active === filters.active);
        }
        if (filters.search) {
          const searchLower = filters.search.toLowerCase();
          pricing = pricing.filter(p => 
            p.vehicleType.toLowerCase().includes(searchLower) ||
            p.description?.toLowerCase().includes(searchLower)
          );
        }
        if (filters.priceRange) {
          pricing = pricing.filter(p => 
            p.basePrice >= filters.priceRange!.min && 
            p.basePrice <= filters.priceRange!.max
          );
        }
        if (filters.capacity) {
          pricing = pricing.filter(p => 
            p.capacity >= filters.capacity!.min && 
            p.capacity <= filters.capacity!.max
          );
        }
        if (filters.locationId) {
          pricing = pricing.filter(p => 
            p.availableLocations && p.availableLocations.includes(filters.locationId!)
          );
        }
      }
      
      return pricing;
    }
  },

  getVehiclePricingById: async (id: number): Promise<VehiclePricing> => {
    try {
      return await apiService.get<VehiclePricing>(`/api/vehicle-pricing/${id}`);
    } catch (error) {
      console.warn('API unavailable, using mock data for vehicle pricing');
      const pricing = mockVehiclePricing.find(p => p.id === id);
      if (!pricing) {
        throw new Error(`Vehicle pricing with id ${id} not found`);
      }
      return pricing;
    }
  },

  createVehiclePricing: async (pricing: CreateVehiclePricingRequest): Promise<VehiclePricing> => {
    try {
      return await apiService.post<VehiclePricing>('/api/vehicle-pricing', pricing);
    } catch (error) {
      console.warn('API unavailable, simulating vehicle pricing creation');
      const newPricing: VehiclePricing = {
        id: Math.max(...mockVehiclePricing.map(p => p.id || 0)) + 1,
        ...pricing,
        active: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      mockVehiclePricing.push(newPricing);
      return newPricing;
    }
  },

  updateVehiclePricing: async (id: number, pricing: Partial<VehiclePricing>): Promise<VehiclePricing> => {
    try {
      return await apiService.put<VehiclePricing>(`/api/vehicle-pricing/${id}`, pricing);
    } catch (error) {
      console.warn('API unavailable, simulating vehicle pricing update');
      const index = mockVehiclePricing.findIndex(p => p.id === id);
      if (index === -1) {
        throw new Error(`Vehicle pricing with id ${id} not found`);
      }
      mockVehiclePricing[index] = {
        ...mockVehiclePricing[index],
        ...pricing,
        updatedAt: new Date().toISOString()
      };
      return mockVehiclePricing[index];
    }
  },

  deleteVehiclePricing: async (id: number): Promise<void> => {
    try {
      await apiService.delete(`/api/vehicle-pricing/${id}`);
    } catch (error) {
      console.warn('API unavailable, simulating vehicle pricing deletion');
      const index = mockVehiclePricing.findIndex(p => p.id === id);
      if (index === -1) {
        throw new Error(`Vehicle pricing with id ${id} not found`);
      }
      mockVehiclePricing.splice(index, 1);
    }
  },

  getVehicleTypes: async (): Promise<string[]> => {
    try {
      return await apiService.get<string[]>('/api/vehicle-pricing/types');
    } catch (error) {
      console.warn('API unavailable, using mock data for vehicle types');
      return [...new Set(mockVehiclePricing.map(p => p.vehicleType))];
    }
  }
};

// Staff Pricing Service
export const staffPricingService = {
  getAllStaffPricing: async (filters?: PricingFilters): Promise<StaffPricing[]> => {
    try {
      const params = filters ? { ...filters } : {};
      return await apiService.get<StaffPricing[]>('/api/staff-pricing', params);
    } catch (error) {
      console.warn('API unavailable, using mock data for staff pricing');
      let pricing = [...mockStaffPricing];
      
      if (filters) {
        if (filters.staffType) {
          pricing = pricing.filter(p => p.staffType.toLowerCase().includes(filters.staffType!.toLowerCase()));
        }
        if (filters.active !== undefined) {
          pricing = pricing.filter(p => p.active === filters.active);
        }
        if (filters.search) {
          const searchLower = filters.search.toLowerCase();
          pricing = pricing.filter(p => 
            p.staffType.toLowerCase().includes(searchLower) ||
            p.description?.toLowerCase().includes(searchLower)
          );
        }
        if (filters.priceRange) {
          pricing = pricing.filter(p => 
            p.basePrice >= filters.priceRange!.min && 
            p.basePrice <= filters.priceRange!.max
          );
        }
        if (filters.locationId) {
          pricing = pricing.filter(p => 
            p.availableLocations && p.availableLocations.includes(filters.locationId!)
          );
        }
      }
      
      return pricing;
    }
  },

  getStaffPricingById: async (id: number): Promise<StaffPricing> => {
    try {
      return await apiService.get<StaffPricing>(`/api/staff-pricing/${id}`);
    } catch (error) {
      console.warn('API unavailable, using mock data for staff pricing');
      const pricing = mockStaffPricing.find(p => p.id === id);
      if (!pricing) {
        throw new Error(`Staff pricing with id ${id} not found`);
      }
      return pricing;
    }
  },

  createStaffPricing: async (pricing: CreateStaffPricingRequest): Promise<StaffPricing> => {
    try {
      return await apiService.post<StaffPricing>('/api/staff-pricing', pricing);
    } catch (error) {
      console.warn('API unavailable, simulating staff pricing creation');
      const newPricing: StaffPricing = {
        id: Math.max(...mockStaffPricing.map(p => p.id || 0)) + 1,
        ...pricing,
        active: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      mockStaffPricing.push(newPricing);
      return newPricing;
    }
  },

  updateStaffPricing: async (id: number, pricing: Partial<StaffPricing>): Promise<StaffPricing> => {
    try {
      return await apiService.put<StaffPricing>(`/api/staff-pricing/${id}`, pricing);
    } catch (error) {
      console.warn('API unavailable, simulating staff pricing update');
      const index = mockStaffPricing.findIndex(p => p.id === id);
      if (index === -1) {
        throw new Error(`Staff pricing with id ${id} not found`);
      }
      mockStaffPricing[index] = {
        ...mockStaffPricing[index],
        ...pricing,
        updatedAt: new Date().toISOString()
      };
      return mockStaffPricing[index];
    }
  },

  deleteStaffPricing: async (id: number): Promise<void> => {
    try {
      await apiService.delete(`/api/staff-pricing/${id}`);
    } catch (error) {
      console.warn('API unavailable, simulating staff pricing deletion');
      const index = mockStaffPricing.findIndex(p => p.id === id);
      if (index === -1) {
        throw new Error(`Staff pricing with id ${id} not found`);
      }
      mockStaffPricing.splice(index, 1);
    }
  },

  getStaffTypes: async (): Promise<string[]> => {
    try {
      return await apiService.get<string[]>('/api/staff-pricing/types');
    } catch (error) {
      console.warn('API unavailable, using mock data for staff types');
      return [...new Set(mockStaffPricing.map(p => p.staffType))];
    }
  }
};

// Product Pricing Service
export const productPricingService = {
  getAllProductPricing: async (): Promise<ProductPricing[]> => {
    try {
      return await apiService.get<ProductPricing[]>('/api/v1/product-pricing');
    } catch (error) {
      console.warn('API unavailable, using mock data for product pricing');
      return mockProductPricing;
    }
  },

  getProductPricingByProduct: async (productId: number): Promise<ProductPricing[]> => {
    try {
      return await apiService.get<ProductPricing[]>(`/api/v1/products/${productId}/pricing`);
    } catch (error) {
      console.warn('API unavailable, using mock data for product pricing');
      return mockProductPricing.filter(p => p.productId === productId);
    }
  },

  getProductPricingById: async (id: number): Promise<ProductPricing> => {
    try {
      return await apiService.get<ProductPricing>(`/api/v1/product-pricing/${id}`);
    } catch (error) {
      console.warn('API unavailable, using mock data for product pricing');
      const pricing = mockProductPricing.find(p => p.id === id);
      if (!pricing) {
        throw new Error(`Product pricing with id ${id} not found`);
      }
      return pricing;
    }
  },

  createProductPricing: async (pricing: Omit<ProductPricing, 'id' | 'createdAt' | 'updatedAt' | 'productName' | 'categoryName'>): Promise<ProductPricing> => {
    try {
      return await apiService.post<ProductPricing>('/api/v1/product-pricing', pricing);
    } catch (error) {
      console.warn('API unavailable, simulating product pricing creation');
      const newPricing: ProductPricing = {
        id: Math.max(...mockProductPricing.map(p => p.id || 0)) + 1,
        ...pricing,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      mockProductPricing.push(newPricing);
      return newPricing;
    }
  },

  updateProductPricing: async (id: number, pricing: Partial<ProductPricing>): Promise<ProductPricing> => {
    try {
      return await apiService.put<ProductPricing>(`/api/v1/product-pricing/${id}`, pricing);
    } catch (error) {
      console.warn('API unavailable, simulating product pricing update');
      const index = mockProductPricing.findIndex(p => p.id === id);
      if (index === -1) {
        throw new Error(`Product pricing with id ${id} not found`);
      }
      mockProductPricing[index] = {
        ...mockProductPricing[index],
        ...pricing,
        updatedAt: new Date().toISOString()
      };
      return mockProductPricing[index];
    }
  },

  deleteProductPricing: async (id: number): Promise<void> => {
    try {
      await apiService.delete(`/api/v1/product-pricing/${id}`);
    } catch (error) {
      console.warn('API unavailable, simulating product pricing deletion');
      const index = mockProductPricing.findIndex(p => p.id === id);
      if (index === -1) {
        throw new Error(`Product pricing with id ${id} not found`);
      }
      mockProductPricing.splice(index, 1);
    }
  }
};

// Pricing Calculator Service
export const pricingCalculatorService = {
  calculateTotalPrice: async (params: {
    productId?: number;
    vehicleType?: string;
    staffType?: string;
    duration: number;
    distance?: number;
    pax: number;
    date: string;
  }): Promise<{
    basePrice: number;
    vehiclePrice: number;
    staffPrice: number;
    totalPrice: number;
    breakdown: any[];
  }> => {
    try {
      return await apiService.post('/api/v1/pricing/calculate', params);
    } catch (error) {
      console.warn('API unavailable, using mock pricing calculation');
      
      // Mock calculation logic
      let basePrice = 0;
      let vehiclePrice = 0;
      let staffPrice = 0;
      const breakdown: any[] = [];

      // Product base price
      if (params.productId) {
        const productPricing = mockProductPricing.find(p => p.productId === params.productId && p.priceType === 'Base');
        if (productPricing) {
          basePrice = productPricing.price * params.pax;
          breakdown.push({
            type: 'Product',
            description: `Base price for ${params.pax} pax`,
            amount: basePrice
          });
        }
      }

      // Vehicle pricing
      if (params.vehicleType) {
        const vehicle = mockVehiclePricing.find(v => v.vehicleType === params.vehicleType);
        if (vehicle) {
          vehiclePrice = vehicle.basePrice;
          if (vehicle.pricePerHour && params.duration) {
            vehiclePrice += vehicle.pricePerHour * params.duration;
          }
          if (vehicle.pricePerKm && params.distance) {
            vehiclePrice += vehicle.pricePerKm * params.distance;
          }
          breakdown.push({
            type: 'Vehicle',
            description: `${params.vehicleType} for ${params.duration} hours`,
            amount: vehiclePrice
          });
        }
      }

      // Staff pricing
      if (params.staffType) {
        const staff = mockStaffPricing.find(s => s.staffType === params.staffType);
        if (staff) {
          staffPrice = staff.basePrice;
          if (staff.pricePerHour && params.duration) {
            staffPrice += staff.pricePerHour * params.duration;
          }
          breakdown.push({
            type: 'Staff',
            description: `${params.staffType} for ${params.duration} hours`,
            amount: staffPrice
          });
        }
      }

      const totalPrice = basePrice + vehiclePrice + staffPrice;

      return {
        basePrice,
        vehiclePrice,
        staffPrice,
        totalPrice,
        breakdown
      };
    }
  }
};
