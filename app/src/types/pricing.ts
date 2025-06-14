// Pricing Management Types for Uhuru Tourism Platform

export interface VehiclePricing {
  id?: number;
  vehicleType: string;
  description?: string;
  capacity: number;
  basePrice: number;
  pricePerKm?: number;
  pricePerHour?: number;
  currencyCode: string;
  active?: boolean;
  createdAt?: string;
  updatedAt?: string;
  // Additional fields
  features?: string[];
  imageUrl?: string;
  fuelType?: 'Petrol' | 'Diesel' | 'Electric' | 'Hybrid';
  transmission?: 'Manual' | 'Automatic';
  airConditioning?: boolean;
  minimumHours?: number;
  maximumHours?: number;
  availableLocations?: number[];
}

export interface StaffPricing {
  id?: number;
  staffType: string;
  description?: string;
  basePrice: number;
  pricePerHour?: number;
  pricePerDay?: number;
  currencyCode: string;
  active?: boolean;
  createdAt?: string;
  updatedAt?: string;
  // Additional fields
  qualifications?: string[];
  languages?: string[];
  specializations?: string[];
  experienceLevel?: 'Junior' | 'Senior' | 'Expert' | 'Master';
  certifications?: string[];
  minimumHours?: number;
  maximumHours?: number;
  availableLocations?: number[];
}

export interface ProductPricing {
  id?: number;
  productId: number;
  priceType: 'Base' | 'Seasonal' | 'Group' | 'Special';
  price: number;
  currencyCode: string;
  validFrom?: string;
  validTo?: string;
  minimumPax?: number;
  maximumPax?: number;
  description?: string;
  active?: boolean;
  createdAt?: string;
  updatedAt?: string;
  // Joined data
  productName?: string;
  categoryName?: string;
}

export interface PricingRule {
  id?: number;
  name: string;
  description?: string;
  ruleType: 'Discount' | 'Surcharge' | 'Seasonal' | 'Group' | 'Early Bird' | 'Last Minute';
  value: number;
  valueType: 'Percentage' | 'Fixed Amount';
  conditions?: PricingCondition[];
  validFrom?: string;
  validTo?: string;
  active?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface PricingCondition {
  field: string;
  operator: 'equals' | 'greater_than' | 'less_than' | 'between' | 'in';
  value: any;
  description?: string;
}

export interface PricingFilters {
  vehicleType?: string;
  staffType?: string;
  priceRange?: {
    min: number;
    max: number;
  };
  capacity?: {
    min: number;
    max: number;
  };
  active?: boolean;
  search?: string;
  locationId?: number;
}

export interface CreateVehiclePricingRequest {
  vehicleType: string;
  description?: string;
  capacity: number;
  basePrice: number;
  pricePerKm?: number;
  pricePerHour?: number;
  currencyCode: string;
  features?: string[];
  imageUrl?: string;
  fuelType?: string;
  transmission?: string;
  airConditioning?: boolean;
  minimumHours?: number;
  maximumHours?: number;
  availableLocations?: number[];
}

export interface CreateStaffPricingRequest {
  staffType: string;
  description?: string;
  basePrice: number;
  pricePerHour?: number;
  pricePerDay?: number;
  currencyCode: string;
  qualifications?: string[];
  languages?: string[];
  specializations?: string[];
  experienceLevel?: string;
  certifications?: string[];
  minimumHours?: number;
  maximumHours?: number;
  availableLocations?: number[];
}

// Mock data for development
export const mockVehiclePricing: VehiclePricing[] = [
  {
    id: 1,
    vehicleType: 'Sedan',
    description: 'Comfortable 4-seater sedan for city tours',
    capacity: 4,
    basePrice: 800,
    pricePerKm: 12,
    pricePerHour: 150,
    currencyCode: 'ZAR',
    active: true,
    features: ['Air conditioning', 'GPS', 'Bluetooth', 'USB charging'],
    imageUrl: '/images/sedan.jpg',
    fuelType: 'Petrol',
    transmission: 'Automatic',
    airConditioning: true,
    minimumHours: 2,
    maximumHours: 12,
    availableLocations: [1, 2, 3],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z'
  },
  {
    id: 2,
    vehicleType: 'SUV',
    description: '7-seater SUV perfect for family tours',
    capacity: 7,
    basePrice: 1200,
    pricePerKm: 18,
    pricePerHour: 220,
    currencyCode: 'ZAR',
    active: true,
    features: ['4WD', 'Air conditioning', 'GPS', 'Roof rack', 'Cooler box'],
    imageUrl: '/images/suv.jpg',
    fuelType: 'Diesel',
    transmission: 'Automatic',
    airConditioning: true,
    minimumHours: 3,
    maximumHours: 14,
    availableLocations: [1, 2, 3, 4, 5],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z'
  },
  {
    id: 3,
    vehicleType: 'Minibus',
    description: '14-seater minibus for group tours',
    capacity: 14,
    basePrice: 1800,
    pricePerKm: 25,
    pricePerHour: 320,
    currencyCode: 'ZAR',
    active: true,
    features: ['Air conditioning', 'PA system', 'Luggage space', 'Reclining seats'],
    imageUrl: '/images/minibus.jpg',
    fuelType: 'Diesel',
    transmission: 'Manual',
    airConditioning: true,
    minimumHours: 4,
    maximumHours: 16,
    availableLocations: [1, 2, 3, 4],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z'
  },
  {
    id: 4,
    vehicleType: 'Safari Vehicle',
    description: 'Open-air safari vehicle for game drives',
    capacity: 8,
    basePrice: 2200,
    pricePerKm: 30,
    pricePerHour: 400,
    currencyCode: 'ZAR',
    active: true,
    features: ['Open-air design', '4WD', 'Elevated seating', 'Binoculars', 'Cooler'],
    imageUrl: '/images/safari-vehicle.jpg',
    fuelType: 'Diesel',
    transmission: 'Manual',
    airConditioning: false,
    minimumHours: 3,
    maximumHours: 10,
    availableLocations: [4, 5],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z'
  },
  {
    id: 5,
    vehicleType: 'Luxury Coach',
    description: '25-seater luxury coach for premium tours',
    capacity: 25,
    basePrice: 3500,
    pricePerKm: 45,
    pricePerHour: 550,
    currencyCode: 'ZAR',
    active: true,
    features: ['Luxury seating', 'Entertainment system', 'WiFi', 'Restroom', 'Refreshment area'],
    imageUrl: '/images/luxury-coach.jpg',
    fuelType: 'Diesel',
    transmission: 'Automatic',
    airConditioning: true,
    minimumHours: 6,
    maximumHours: 20,
    availableLocations: [1, 2, 3],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z'
  }
];

export const mockStaffPricing: StaffPricing[] = [
  {
    id: 1,
    staffType: 'Tour Guide',
    description: 'Professional tour guide with local expertise',
    basePrice: 600,
    pricePerHour: 120,
    pricePerDay: 800,
    currencyCode: 'ZAR',
    active: true,
    qualifications: ['Tourism Qualification', 'First Aid Certificate'],
    languages: ['English', 'Afrikaans', 'Xhosa'],
    specializations: ['City tours', 'Historical sites', 'Cultural experiences'],
    experienceLevel: 'Senior',
    certifications: ['THETA Registered', 'First Aid Level 1'],
    minimumHours: 2,
    maximumHours: 12,
    availableLocations: [1, 2, 3],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z'
  },
  {
    id: 2,
    staffType: 'Safari Ranger',
    description: 'Experienced safari guide and wildlife expert',
    basePrice: 1200,
    pricePerHour: 200,
    pricePerDay: 1500,
    currencyCode: 'ZAR',
    active: true,
    qualifications: ['Field Guide Association', 'Rifle Handling', 'Wilderness First Aid'],
    languages: ['English', 'Afrikaans'],
    specializations: ['Big 5 tracking', 'Bird identification', 'Bush survival'],
    experienceLevel: 'Expert',
    certifications: ['FGASA Level 3', 'Rifle Proficiency', 'Wilderness First Aid'],
    minimumHours: 3,
    maximumHours: 14,
    availableLocations: [4, 5],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z'
  },
  {
    id: 3,
    staffType: 'Wine Expert',
    description: 'Certified sommelier and wine specialist',
    basePrice: 800,
    pricePerHour: 150,
    pricePerDay: 1000,
    currencyCode: 'ZAR',
    active: true,
    qualifications: ['Sommelier Certification', 'Wine & Spirit Education Trust'],
    languages: ['English', 'French', 'German'],
    specializations: ['Wine tasting', 'Cellar tours', 'Food pairing'],
    experienceLevel: 'Expert',
    certifications: ['Court of Master Sommeliers', 'WSET Level 3'],
    minimumHours: 2,
    maximumHours: 8,
    availableLocations: [3],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z'
  },
  {
    id: 4,
    staffType: 'Adventure Guide',
    description: 'Qualified adventure and outdoor activity guide',
    basePrice: 700,
    pricePerHour: 140,
    pricePerDay: 900,
    currencyCode: 'ZAR',
    active: true,
    qualifications: ['Mountain Guide Certification', 'Rock Climbing Instructor'],
    languages: ['English', 'Afrikaans'],
    specializations: ['Hiking', 'Rock climbing', 'Abseiling', 'Canyoning'],
    experienceLevel: 'Senior',
    certifications: ['Mountain Club Certified', 'Wilderness First Aid'],
    minimumHours: 3,
    maximumHours: 12,
    availableLocations: [1, 2],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z'
  },
  {
    id: 5,
    staffType: 'Cultural Guide',
    description: 'Local cultural expert and community liaison',
    basePrice: 500,
    pricePerHour: 100,
    pricePerDay: 650,
    currencyCode: 'ZAR',
    active: true,
    qualifications: ['Cultural Heritage Certification', 'Community Development'],
    languages: ['English', 'Zulu', 'Xhosa', 'Sotho'],
    specializations: ['Traditional villages', 'Cultural ceremonies', 'Local crafts'],
    experienceLevel: 'Senior',
    certifications: ['Heritage Guide Certified', 'Community Tourism'],
    minimumHours: 2,
    maximumHours: 10,
    availableLocations: [1, 2, 3, 4],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z'
  }
];

export const mockProductPricing: ProductPricing[] = [
  {
    id: 1,
    productId: 1,
    productName: 'Table Mountain Cable Car & City Tour',
    categoryName: 'Tours & Sightseeing',
    priceType: 'Base',
    price: 1200,
    currencyCode: 'ZAR',
    minimumPax: 1,
    maximumPax: 14,
    description: 'Standard pricing for regular season',
    active: true,
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 2,
    productId: 1,
    productName: 'Table Mountain Cable Car & City Tour',
    categoryName: 'Tours & Sightseeing',
    priceType: 'Seasonal',
    price: 1400,
    currencyCode: 'ZAR',
    validFrom: '2024-12-01',
    validTo: '2025-01-31',
    minimumPax: 1,
    maximumPax: 14,
    description: 'Peak season pricing (December - January)',
    active: true,
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 3,
    productId: 2,
    productName: 'Kruger National Park Safari',
    categoryName: 'Wildlife & Nature',
    priceType: 'Base',
    price: 2800,
    currencyCode: 'ZAR',
    minimumPax: 1,
    maximumPax: 8,
    description: 'Standard safari pricing',
    active: true,
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 4,
    productId: 2,
    productName: 'Kruger National Park Safari',
    categoryName: 'Wildlife & Nature',
    priceType: 'Group',
    price: 2400,
    currencyCode: 'ZAR',
    minimumPax: 6,
    maximumPax: 8,
    description: 'Group discount for 6+ people',
    active: true,
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 5,
    productId: 3,
    productName: 'Stellenbosch Wine Tasting Tour',
    categoryName: 'Food & Wine',
    priceType: 'Base',
    price: 950,
    currencyCode: 'ZAR',
    minimumPax: 2,
    maximumPax: 12,
    description: 'Standard wine tour pricing',
    active: true,
    createdAt: '2024-01-01T00:00:00Z'
  }
];
