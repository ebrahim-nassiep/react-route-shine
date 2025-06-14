// Location Management Types for Uhuru Tourism Platform

export interface City {
  id?: number;
  cityName: string;
  regionId: number;
  countryCode: string;
  latitude?: number;
  longitude?: number;
  timezone?: string;
  active?: boolean;
  createdAt?: string;
  updatedAt?: string;
  // Joined data
  regionName?: string;
  countryName?: string;
  locationCount?: number;
  productCount?: number;
}

export interface Region {
  id?: number;
  regionName: string;
  countryCode: string;
  active?: boolean;
  createdAt?: string;
  updatedAt?: string;
  // Joined data
  countryName?: string;
  cityCount?: number;
  locationCount?: number;
}

export interface Location {
  id?: number;
  locationName: string;
  description?: string;
  cityId: number;
  locationTypeId: number;
  latitude?: number;
  longitude?: number;
  address?: string;
  contactInfo?: string;
  operatingHours?: string;
  active?: boolean;
  createdAt?: string;
  updatedAt?: string;
  // Joined data
  cityName?: string;
  regionName?: string;
  locationTypeName?: string;
  productCount?: number;
  amenities?: string[];
  accessibility?: string[];
  images?: string[];
}

export interface LocationType {
  id?: number;
  typeName: string;
  description?: string;
  active?: boolean;
  createdAt?: string;
  updatedAt?: string;
  locationCount?: number;
  iconName?: string;
  color?: string;
}

export interface Currency {
  id?: number;
  currencyCode: string;
  currencyName: string;
  symbol: string;
  exchangeRate?: number;
  active?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface LocationFilters {
  cityId?: number;
  regionId?: number;
  locationTypeId?: number;
  countryCode?: string;
  active?: boolean;
  search?: string;
  hasProducts?: boolean;
}

export interface CreateLocationRequest {
  locationName: string;
  description?: string;
  cityId: number;
  locationTypeId: number;
  latitude?: number;
  longitude?: number;
  address?: string;
  contactInfo?: string;
  operatingHours?: string;
  amenities?: string[];
  accessibility?: string[];
}

export interface UpdateLocationRequest {
  locationName?: string;
  description?: string;
  cityId?: number;
  locationTypeId?: number;
  latitude?: number;
  longitude?: number;
  address?: string;
  contactInfo?: string;
  operatingHours?: string;
  active?: boolean;
  amenities?: string[];
  accessibility?: string[];
}

// Mock data for development
export const mockLocationTypes: LocationType[] = [
  {
    id: 1,
    typeName: 'National Park',
    description: 'Protected natural areas and wildlife reserves',
    active: true,
    locationCount: 15,
    iconName: 'TreePine',
    color: 'green',
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 2,
    typeName: 'Historical Site',
    description: 'Cultural and historical landmarks',
    active: true,
    locationCount: 22,
    iconName: 'Landmark',
    color: 'amber',
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 3,
    typeName: 'Beach',
    description: 'Coastal areas and beach destinations',
    active: true,
    locationCount: 18,
    iconName: 'Waves',
    color: 'blue',
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 4,
    typeName: 'Mountain',
    description: 'Mountain ranges and peaks',
    active: true,
    locationCount: 12,
    iconName: 'Mountain',
    color: 'gray',
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 5,
    typeName: 'Wine Estate',
    description: 'Vineyards and wine producing regions',
    active: true,
    locationCount: 25,
    iconName: 'Grape',
    color: 'purple',
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 6,
    typeName: 'City Center',
    description: 'Urban centers and downtown areas',
    active: true,
    locationCount: 8,
    iconName: 'Building',
    color: 'slate',
    createdAt: '2024-01-01T00:00:00Z'
  }
];

export const mockRegions: Region[] = [
  {
    id: 1,
    regionName: 'Western Cape',
    countryCode: 'ZA',
    countryName: 'South Africa',
    active: true,
    cityCount: 12,
    locationCount: 45,
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 2,
    regionName: 'Gauteng',
    countryCode: 'ZA',
    countryName: 'South Africa',
    active: true,
    cityCount: 8,
    locationCount: 25,
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 3,
    regionName: 'KwaZulu-Natal',
    countryCode: 'ZA',
    countryName: 'South Africa',
    active: true,
    cityCount: 10,
    locationCount: 35,
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 4,
    regionName: 'Mpumalanga',
    countryCode: 'ZA',
    countryName: 'South Africa',
    active: true,
    cityCount: 6,
    locationCount: 20,
    createdAt: '2024-01-01T00:00:00Z'
  }
];

export const mockCities: City[] = [
  {
    id: 1,
    cityName: 'Cape Town',
    regionId: 1,
    regionName: 'Western Cape',
    countryCode: 'ZA',
    countryName: 'South Africa',
    latitude: -33.9249,
    longitude: 18.4241,
    timezone: 'Africa/Johannesburg',
    active: true,
    locationCount: 25,
    productCount: 45,
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 2,
    cityName: 'Johannesburg',
    regionId: 2,
    regionName: 'Gauteng',
    countryCode: 'ZA',
    countryName: 'South Africa',
    latitude: -26.2041,
    longitude: 28.0473,
    timezone: 'Africa/Johannesburg',
    active: true,
    locationCount: 15,
    productCount: 22,
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 3,
    cityName: 'Stellenbosch',
    regionId: 1,
    regionName: 'Western Cape',
    countryCode: 'ZA',
    countryName: 'South Africa',
    latitude: -33.9321,
    longitude: 18.8602,
    timezone: 'Africa/Johannesburg',
    active: true,
    locationCount: 12,
    productCount: 18,
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 4,
    cityName: 'Durban',
    regionId: 3,
    regionName: 'KwaZulu-Natal',
    countryCode: 'ZA',
    countryName: 'South Africa',
    latitude: -29.8587,
    longitude: 31.0218,
    timezone: 'Africa/Johannesburg',
    active: true,
    locationCount: 18,
    productCount: 28,
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 5,
    cityName: 'Nelspruit',
    regionId: 4,
    regionName: 'Mpumalanga',
    countryCode: 'ZA',
    countryName: 'South Africa',
    latitude: -25.4753,
    longitude: 30.9694,
    timezone: 'Africa/Johannesburg',
    active: true,
    locationCount: 8,
    productCount: 15,
    createdAt: '2024-01-01T00:00:00Z'
  }
];

export const mockLocations: Location[] = [
  {
    id: 1,
    locationName: 'Table Mountain National Park',
    description: 'Iconic flat-topped mountain overlooking Cape Town',
    cityId: 1,
    cityName: 'Cape Town',
    regionName: 'Western Cape',
    locationTypeId: 1,
    locationTypeName: 'National Park',
    latitude: -33.9628,
    longitude: 18.4098,
    address: 'Table Mountain, Cape Town',
    contactInfo: '+27 21 712 7471',
    operatingHours: '08:00 - 18:00',
    active: true,
    productCount: 8,
    amenities: ['Cable car', 'Hiking trails', 'Restaurant', 'Gift shop'],
    accessibility: ['Wheelchair accessible cable car', 'Accessible viewing areas'],
    images: ['/images/table-mountain-1.jpg', '/images/table-mountain-2.jpg'],
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 2,
    locationName: 'V&A Waterfront',
    description: 'Historic harbor and shopping destination',
    cityId: 1,
    cityName: 'Cape Town',
    regionName: 'Western Cape',
    locationTypeId: 6,
    locationTypeName: 'City Center',
    latitude: -33.9017,
    longitude: 18.4197,
    address: 'V&A Waterfront, Cape Town',
    contactInfo: '+27 21 408 7600',
    operatingHours: '09:00 - 21:00',
    active: true,
    productCount: 12,
    amenities: ['Shopping', 'Restaurants', 'Entertainment', 'Boat trips'],
    accessibility: ['Wheelchair accessible', 'Accessible parking', 'Accessible restrooms'],
    images: ['/images/va-waterfront-1.jpg', '/images/va-waterfront-2.jpg'],
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 3,
    locationName: 'Stellenbosch Wine Route',
    description: 'Historic wine region with world-class vineyards',
    cityId: 3,
    cityName: 'Stellenbosch',
    regionName: 'Western Cape',
    locationTypeId: 5,
    locationTypeName: 'Wine Estate',
    latitude: -33.9321,
    longitude: 18.8602,
    address: 'Stellenbosch Wine Route',
    contactInfo: '+27 21 886 4310',
    operatingHours: '09:00 - 17:00',
    active: true,
    productCount: 15,
    amenities: ['Wine tastings', 'Cellar tours', 'Restaurants', 'Accommodation'],
    accessibility: ['Some estates wheelchair accessible', 'Accessible tasting rooms'],
    images: ['/images/stellenbosch-1.jpg', '/images/stellenbosch-2.jpg'],
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 4,
    locationName: 'Kruger National Park',
    description: 'Premier wildlife destination and Big 5 reserve',
    cityId: 5,
    cityName: 'Nelspruit',
    regionName: 'Mpumalanga',
    locationTypeId: 1,
    locationTypeName: 'National Park',
    latitude: -24.0078,
    longitude: 31.4977,
    address: 'Kruger National Park, Mpumalanga',
    contactInfo: '+27 13 735 4000',
    operatingHours: '06:00 - 18:00',
    active: true,
    productCount: 22,
    amenities: ['Game drives', 'Rest camps', 'Restaurants', 'Shops'],
    accessibility: ['Limited wheelchair access', 'Accessible rest camps'],
    images: ['/images/kruger-1.jpg', '/images/kruger-2.jpg'],
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 5,
    locationName: 'Camps Bay Beach',
    description: 'Pristine white sand beach with mountain backdrop',
    cityId: 1,
    cityName: 'Cape Town',
    regionName: 'Western Cape',
    locationTypeId: 3,
    locationTypeName: 'Beach',
    latitude: -33.9553,
    longitude: 18.3776,
    address: 'Camps Bay, Cape Town',
    contactInfo: '+27 21 400 4500',
    operatingHours: '24 hours',
    active: true,
    productCount: 6,
    amenities: ['Beach facilities', 'Restaurants', 'Parking', 'Lifeguards'],
    accessibility: ['Beach wheelchair available', 'Accessible parking'],
    images: ['/images/camps-bay-1.jpg', '/images/camps-bay-2.jpg'],
    createdAt: '2024-01-01T00:00:00Z'
  }
];

export const mockCurrencies: Currency[] = [
  {
    id: 1,
    currencyCode: 'ZAR',
    currencyName: 'South African Rand',
    symbol: 'R',
    exchangeRate: 1.0,
    active: true,
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 2,
    currencyCode: 'USD',
    currencyName: 'US Dollar',
    symbol: '$',
    exchangeRate: 0.054,
    active: true,
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 3,
    currencyCode: 'EUR',
    currencyName: 'Euro',
    symbol: '€',
    exchangeRate: 0.049,
    active: true,
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 4,
    currencyCode: 'GBP',
    currencyName: 'British Pound',
    symbol: '£',
    exchangeRate: 0.042,
    active: true,
    createdAt: '2024-01-01T00:00:00Z'
  }
];
