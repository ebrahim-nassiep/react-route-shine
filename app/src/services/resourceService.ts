import { apiService } from './api';

// Resource Management Types
export interface FieldStaff {
  id: number;
  firstName: string;
  surname: string;
  email: string;
  phone: string;
  primaryRole: string;
  language: string;
  homeCityId: string;
  operatingCities: string[];
  certifications: string[];
  experience: string;
  specializations: string[];
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Vehicle {
  id: number;
  registrationNumber: string;
  make: string;
  model: string;
  year: number;
  vehicleType: 'sedan' | 'suv' | 'minibus' | 'bus' | 'van' | 'truck';
  seats: number;
  fuelType: 'petrol' | 'diesel' | 'electric' | 'hybrid';
  status: 'available' | 'in_use' | 'maintenance' | 'out_of_service';
  currentLocation?: string;
  assignedDriverId?: number;
  mileage: number;
  lastServiceDate?: string;
  nextServiceDate?: string;
  insuranceExpiryDate: string;
  licenseDiskExpiryDate: string;
  features: string[];
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Equipment {
  id: number;
  name: string;
  category: string;
  description: string;
  serialNumber?: string;
  status: 'available' | 'in_use' | 'maintenance' | 'damaged' | 'missing';
  condition: 'excellent' | 'good' | 'fair' | 'poor';
  currentLocation?: string;
  assignedToStaffId?: number;
  assignedToVehicleId?: number;
  purchaseDate?: string;
  warrantyExpiryDate?: string;
  value?: number;
  maintenanceSchedule?: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Trailer {
  id: number;
  registrationNumber: string;
  trailerType: 'luggage' | 'equipment' | 'boat' | 'cargo' | 'specialized';
  capacity: string;
  status: 'available' | 'attached' | 'maintenance' | 'out_of_service';
  attachedToVehicleId?: number;
  attachmentDate?: string;
  condition: 'excellent' | 'good' | 'fair' | 'poor';
  features: string[];
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

// Search and filter interfaces
export interface StaffSearchParams {
  role?: string;
  specialization?: string;
  city?: string;
  active?: boolean;
  experience?: string;
  page?: number;
  size?: number;
}

export interface VehicleSearchParams {
  vehicleType?: string;
  status?: string;
  location?: string;
  seats?: number;
  fuelType?: string;
  page?: number;
  size?: number;
}

export interface EquipmentSearchParams {
  category?: string;
  status?: string;
  condition?: string;
  location?: string;
  page?: number;
  size?: number;
}

// Resource Service Implementation
export const resourceService = {
  // Field Staff Management
  getAllStaff: async (): Promise<FieldStaff[]> => {
    try {
      const response = await apiService.get<FieldStaff[]>('/api/v1/field-staff');
      return response;
    } catch (error) {
      console.error('Failed to fetch field staff:', error);
      throw new Error('Field staff service is not available');
    }
  },

  getStaffById: async (id: number): Promise<FieldStaff> => {
    try {
      const response = await apiService.get<FieldStaff>(`/api/v1/field-staff/${id}`);
      return response;
    } catch (error) {
      console.error(`Failed to fetch staff member ${id}:`, error);
      throw new Error(`Staff member with ID ${id} not found`);
    }
  },

  createStaff: async (staff: Omit<FieldStaff, 'id' | 'createdAt' | 'updatedAt'>): Promise<FieldStaff> => {
    try {
      const response = await apiService.post<FieldStaff>('/api/v1/field-staff', staff);
      return response;
    } catch (error) {
      console.error('Failed to create staff member:', error);
      throw new Error('Failed to create staff member');
    }
  },

  updateStaff: async (id: number, staff: Partial<FieldStaff>): Promise<FieldStaff> => {
    try {
      const response = await apiService.put<FieldStaff>(`/api/v1/field-staff/${id}`, staff);
      return response;
    } catch (error) {
      console.error(`Failed to update staff member ${id}:`, error);
      throw new Error(`Failed to update staff member ${id}`);
    }
  },

  deleteStaff: async (id: number): Promise<void> => {
    try {
      await apiService.delete(`/api/v1/field-staff/${id}`);
    } catch (error) {
      console.error(`Failed to delete staff member ${id}:`, error);
      throw new Error(`Failed to delete staff member ${id}`);
    }
  },

  searchStaff: async (params: StaffSearchParams): Promise<FieldStaff[]> => {
    try {
      const response = await apiService.get<FieldStaff[]>('/api/v1/field-staff/search', params);
      return response;
    } catch (error) {
      console.error('Failed to search field staff:', error);
      throw new Error('Staff search service is not available');
    }
  },

  // Vehicle Management
  getAllVehicles: async (): Promise<Vehicle[]> => {
    try {
      const response = await apiService.get<Vehicle[]>('/api/v1/vehicles');
      return response;
    } catch (error) {
      console.error('Failed to fetch vehicles:', error);
      throw new Error('Vehicle service is not available');
    }
  },

  getVehicleById: async (id: number): Promise<Vehicle> => {
    try {
      const response = await apiService.get<Vehicle>(`/api/v1/vehicles/${id}`);
      return response;
    } catch (error) {
      console.error(`Failed to fetch vehicle ${id}:`, error);
      throw new Error(`Vehicle with ID ${id} not found`);
    }
  },

  createVehicle: async (vehicle: Omit<Vehicle, 'id' | 'createdAt' | 'updatedAt'>): Promise<Vehicle> => {
    try {
      const response = await apiService.post<Vehicle>('/api/v1/vehicles', vehicle);
      return response;
    } catch (error) {
      console.error('Failed to create vehicle:', error);
      throw new Error('Failed to create vehicle');
    }
  },

  updateVehicle: async (id: number, vehicle: Partial<Vehicle>): Promise<Vehicle> => {
    try {
      const response = await apiService.put<Vehicle>(`/api/v1/vehicles/${id}`, vehicle);
      return response;
    } catch (error) {
      console.error(`Failed to update vehicle ${id}:`, error);
      throw new Error(`Failed to update vehicle ${id}`);
    }
  },

  deleteVehicle: async (id: number): Promise<void> => {
    try {
      await apiService.delete(`/api/v1/vehicles/${id}`);
    } catch (error) {
      console.error(`Failed to delete vehicle ${id}:`, error);
      throw new Error(`Failed to delete vehicle ${id}`);
    }
  },

  getAvailableVehicles: async (): Promise<Vehicle[]> => {
    try {
      const response = await apiService.get<Vehicle[]>('/api/v1/vehicles/available');
      return response;
    } catch (error) {
      console.error('Failed to fetch available vehicles:', error);
      throw new Error('Vehicle availability service is not available');
    }
  },

  // Equipment Management
  getAllEquipment: async (): Promise<Equipment[]> => {
    try {
      const response = await apiService.get<Equipment[]>('/api/v1/equipment');
      return response;
    } catch (error) {
      console.error('Failed to fetch equipment:', error);
      throw new Error('Equipment service is not available');
    }
  },

  getEquipmentById: async (id: number): Promise<Equipment> => {
    try {
      const response = await apiService.get<Equipment>(`/api/v1/equipment/${id}`);
      return response;
    } catch (error) {
      console.error(`Failed to fetch equipment ${id}:`, error);
      throw new Error(`Equipment with ID ${id} not found`);
    }
  },

  createEquipment: async (equipment: Omit<Equipment, 'id' | 'createdAt' | 'updatedAt'>): Promise<Equipment> => {
    try {
      const response = await apiService.post<Equipment>('/api/v1/equipment', equipment);
      return response;
    } catch (error) {
      console.error('Failed to create equipment:', error);
      throw new Error('Failed to create equipment');
    }
  },

  updateEquipment: async (id: number, equipment: Partial<Equipment>): Promise<Equipment> => {
    try {
      const response = await apiService.put<Equipment>(`/api/v1/equipment/${id}`, equipment);
      return response;
    } catch (error) {
      console.error(`Failed to update equipment ${id}:`, error);
      throw new Error(`Failed to update equipment ${id}`);
    }
  },

  deleteEquipment: async (id: number): Promise<void> => {
    try {
      await apiService.delete(`/api/v1/equipment/${id}`);
    } catch (error) {
      console.error(`Failed to delete equipment ${id}:`, error);
      throw new Error(`Failed to delete equipment ${id}`);
    }
  },

  // Trailer Management
  getAllTrailers: async (): Promise<Trailer[]> => {
    try {
      const response = await apiService.get<Trailer[]>('/api/v1/trailers');
      return response;
    } catch (error) {
      console.error('Failed to fetch trailers:', error);
      throw new Error('Trailer service is not available');
    }
  },

  getTrailerById: async (id: number): Promise<Trailer> => {
    try {
      const response = await apiService.get<Trailer>(`/api/v1/trailers/${id}`);
      return response;
    } catch (error) {
      console.error(`Failed to fetch trailer ${id}:`, error);
      throw new Error(`Trailer with ID ${id} not found`);
    }
  },

  createTrailer: async (trailer: Omit<Trailer, 'id' | 'createdAt' | 'updatedAt'>): Promise<Trailer> => {
    try {
      const response = await apiService.post<Trailer>('/api/v1/trailers', trailer);
      return response;
    } catch (error) {
      console.error('Failed to create trailer:', error);
      throw new Error('Failed to create trailer');
    }
  },

  updateTrailer: async (id: number, trailer: Partial<Trailer>): Promise<Trailer> => {
    try {
      const response = await apiService.put<Trailer>(`/api/v1/trailers/${id}`, trailer);
      return response;
    } catch (error) {
      console.error(`Failed to update trailer ${id}:`, error);
      throw new Error(`Failed to update trailer ${id}`);
    }
  },

  deleteTrailer: async (id: number): Promise<void> => {
    try {
      await apiService.delete(`/api/v1/trailers/${id}`);
    } catch (error) {
      console.error(`Failed to delete trailer ${id}:`, error);
      throw new Error(`Failed to delete trailer ${id}`);
    }
  },

  // Resource Statistics
  getResourceStats: async (): Promise<{
    totalStaff: number;
    activeStaff: number;
    totalVehicles: number;
    availableVehicles: number;
    totalEquipment: number;
    availableEquipment: number;
    totalTrailers: number;
    availableTrailers: number;
  }> => {
    try {
      const response = await apiService.get<{
    totalStaff: number;
    activeStaff: number;
    totalVehicles: number;
    availableVehicles: number;
    totalEquipment: number;
    availableEquipment: number;
    totalTrailers: number;
    availableTrailers: number;
  }>('/api/v1/resources/stats');
      return response;
    } catch (error) {
      console.warn('Resource stats endpoint not available, calculating from individual calls');
      
      try {
        const [staff, vehicles, equipment, trailers] = await Promise.allSettled([
          resourceService.getAllStaff(),
          resourceService.getAllVehicles(),
          resourceService.getAllEquipment(),
          resourceService.getAllTrailers()
        ]);

        const staffData = staff.status === 'fulfilled' ? staff.value : [];
        const vehicleData = vehicles.status === 'fulfilled' ? vehicles.value : [];
        const equipmentData = equipment.status === 'fulfilled' ? equipment.value : [];
        const trailerData = trailers.status === 'fulfilled' ? trailers.value : [];

        return {
          totalStaff: staffData.length,
          activeStaff: staffData.filter(s => s.active).length,
          totalVehicles: vehicleData.length,
          availableVehicles: vehicleData.filter(v => v.status === 'available').length,
          totalEquipment: equipmentData.length,
          availableEquipment: equipmentData.filter(e => e.status === 'available').length,
          totalTrailers: trailerData.length,
          availableTrailers: trailerData.filter(t => t.status === 'available').length
        };
      } catch (statsError) {
        console.error('Failed to calculate resource stats:', statsError);
        return {
          totalStaff: 0,
          activeStaff: 0,
          totalVehicles: 0,
          availableVehicles: 0,
          totalEquipment: 0,
          availableEquipment: 0,
          totalTrailers: 0,
          availableTrailers: 0
        };
      }
    }
  }
};

// Export individual services for backward compatibility
export const fieldStaffService = {
  getAllStaff: resourceService.getAllStaff,
  getStaffById: resourceService.getStaffById,
  createStaff: resourceService.createStaff,
  updateStaff: resourceService.updateStaff,
  deleteStaff: resourceService.deleteStaff,
  searchStaff: resourceService.searchStaff,
};

export const vehicleService = {
  getAllVehicles: resourceService.getAllVehicles,
  getVehicleById: resourceService.getVehicleById,
  createVehicle: resourceService.createVehicle,
  updateVehicle: resourceService.updateVehicle,
  deleteVehicle: resourceService.deleteVehicle,
  getAvailableVehicles: resourceService.getAvailableVehicles,
};

export const equipmentService = {
  getAllEquipment: resourceService.getAllEquipment,
  getEquipmentById: resourceService.getEquipmentById,
  createEquipment: resourceService.createEquipment,
  updateEquipment: resourceService.updateEquipment,
  deleteEquipment: resourceService.deleteEquipment,
};

export const trailerService = {
  getAllTrailers: resourceService.getAllTrailers,
  getTrailerById: resourceService.getTrailerById,
  createTrailer: resourceService.createTrailer,
  updateTrailer: resourceService.updateTrailer,
  deleteTrailer: resourceService.deleteTrailer,
};
