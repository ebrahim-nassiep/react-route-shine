export interface Resource {
  id: string
  name: string
  type: 'VEHICLE' | 'EQUIPMENT' | 'FACILITY' | 'OTHER'
  description?: string
  capacity?: number
  location?: string
  status: 'AVAILABLE' | 'IN_USE' | 'MAINTENANCE' | 'RETIRED'
  purchaseDate?: string
  purchasePrice?: number
  currentValue?: number
  maintenanceSchedule?: string
  lastMaintenanceDate?: string
  assignedTo?: string
  notes?: string
  createdAt: string
  updatedAt: string
}

export interface CreateResourceRequest {
  name: string
  type: 'VEHICLE' | 'EQUIPMENT' | 'FACILITY' | 'OTHER'
  description?: string
  capacity?: number
  location?: string
  purchaseDate?: string
  purchasePrice?: number
  currentValue?: number
  maintenanceSchedule?: string
  lastMaintenanceDate?: string
  assignedTo?: string
  notes?: string
}

export interface UpdateResourceRequest {
  id: string
  name?: string
  type?: 'VEHICLE' | 'EQUIPMENT' | 'FACILITY' | 'OTHER'
  description?: string
  capacity?: number
  location?: string
  status?: 'AVAILABLE' | 'IN_USE' | 'MAINTENANCE' | 'RETIRED'
  purchaseDate?: string
  purchasePrice?: number
  currentValue?: number
  maintenanceSchedule?: string
  lastMaintenanceDate?: string
  assignedTo?: string
  notes?: string
}

export interface ResourceStats {
  totalResources: number
  availableResources: number
  inUseResources: number
  maintenanceResources: number
  totalValue: number
}