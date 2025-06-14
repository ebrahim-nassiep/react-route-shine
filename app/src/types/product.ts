// Product Management Types for Uhuru Tourism Platform

export interface Product {
  id?: number;
  productName: string;
  description?: string;
  price?: number;
  currencyCode?: string;
  durationHours?: number;
  maxCapacity?: number;
  categoryId: number;
  subCategoryId?: number;
  partnerId?: number;
  locationId?: number;
  active?: boolean;
  createdAt?: string;
  updatedAt?: string;
  // Joined data for display
  categoryName?: string;
  subCategoryName?: string;
  partnerName?: string;
  locationName?: string;
  imageUrl?: string;
  tags?: string[];
  features?: string[];
  inclusions?: string[];
  exclusions?: string[];
  cancellationPolicy?: string;
  minimumAge?: number;
  difficulty?: 'Easy' | 'Moderate' | 'Challenging' | 'Extreme';
  seasonality?: string;
}

export interface ProductCategory {
  id?: number;
  categoryName: string;
  description?: string;
  active?: boolean;
  createdAt?: string;
  updatedAt?: string;
  productCount?: number;
  subCategories?: ProductSubCategory[];
  iconName?: string;
  color?: string;
}

export interface ProductSubCategory {
  id?: number;
  subCategoryName: string;
  description?: string;
  categoryId: number;
  active?: boolean;
  createdAt?: string;
  updatedAt?: string;
  categoryName?: string;
  productCount?: number;
}

export interface ProductFilters {
  categoryId?: number;
  subCategoryId?: number;
  partnerId?: number;
  locationId?: number;
  active?: boolean;
  search?: string;
  priceRange?: {
    min: number;
    max: number;
  };
  durationRange?: {
    min: number;
    max: number;
  };
  difficulty?: string[];
  tags?: string[];
}

export interface CreateProductRequest {
  productName: string;
  description?: string;
  price?: number;
  currencyCode?: string;
  durationHours?: number;
  maxCapacity?: number;
  categoryId: number;
  subCategoryId?: number;
  partnerId?: number;
  locationId?: number;
  imageUrl?: string;
  tags?: string[];
  features?: string[];
  inclusions?: string[];
  exclusions?: string[];
  cancellationPolicy?: string;
  minimumAge?: number;
  difficulty?: string;
  seasonality?: string;
}

export interface UpdateProductRequest {
  productName?: string;
  description?: string;
  price?: number;
  currencyCode?: string;
  durationHours?: number;
  maxCapacity?: number;
  categoryId?: number;
  subCategoryId?: number;
  locationId?: number;
  active?: boolean;
  imageUrl?: string;
  tags?: string[];
  features?: string[];
  inclusions?: string[];
  exclusions?: string[];
  cancellationPolicy?: string;
  minimumAge?: number;
  difficulty?: string;
  seasonality?: string;
}

// Mock data for development
export const mockProductCategories: ProductCategory[] = [
  {
    id: 1,
    categoryName: 'Tours & Sightseeing',
    description: 'Guided tours and sightseeing experiences',
    active: true,
    productCount: 25,
    iconName: 'MapPin',
    color: 'blue',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 2,
    categoryName: 'Adventure Activities',
    description: 'Thrilling outdoor adventures and extreme sports',
    active: true,
    productCount: 18,
    iconName: 'Mountain',
    color: 'green',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 3,
    categoryName: 'Cultural Experiences',
    description: 'Immersive cultural and heritage experiences',
    active: true,
    productCount: 12,
    iconName: 'Users',
    color: 'purple',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 4,
    categoryName: 'Wildlife & Nature',
    description: 'Wildlife safaris and nature experiences',
    active: true,
    productCount: 22,
    iconName: 'TreePine',
    color: 'emerald',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 5,
    categoryName: 'Food & Wine',
    description: 'Culinary experiences and wine tastings',
    active: true,
    productCount: 15,
    iconName: 'Wine',
    color: 'red',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  }
];

export const mockProductSubCategories: ProductSubCategory[] = [
  // Tours & Sightseeing
  { id: 1, subCategoryName: 'City Tours', categoryId: 1, categoryName: 'Tours & Sightseeing', active: true, productCount: 8 },
  { id: 2, subCategoryName: 'Historical Tours', categoryId: 1, categoryName: 'Tours & Sightseeing', active: true, productCount: 6 },
  { id: 3, subCategoryName: 'Scenic Drives', categoryId: 1, categoryName: 'Tours & Sightseeing', active: true, productCount: 11 },
  
  // Adventure Activities
  { id: 4, subCategoryName: 'Hiking & Trekking', categoryId: 2, categoryName: 'Adventure Activities', active: true, productCount: 7 },
  { id: 5, subCategoryName: 'Water Sports', categoryId: 2, categoryName: 'Adventure Activities', active: true, productCount: 6 },
  { id: 6, subCategoryName: 'Extreme Sports', categoryId: 2, categoryName: 'Adventure Activities', active: true, productCount: 5 },
  
  // Cultural Experiences
  { id: 7, subCategoryName: 'Traditional Villages', categoryId: 3, categoryName: 'Cultural Experiences', active: true, productCount: 4 },
  { id: 8, subCategoryName: 'Art & Crafts', categoryId: 3, categoryName: 'Cultural Experiences', active: true, productCount: 5 },
  { id: 9, subCategoryName: 'Music & Dance', categoryId: 3, categoryName: 'Cultural Experiences', active: true, productCount: 3 },
  
  // Wildlife & Nature
  { id: 10, subCategoryName: 'Game Drives', categoryId: 4, categoryName: 'Wildlife & Nature', active: true, productCount: 12 },
  { id: 11, subCategoryName: 'Bird Watching', categoryId: 4, categoryName: 'Wildlife & Nature', active: true, productCount: 6 },
  { id: 12, subCategoryName: 'Marine Life', categoryId: 4, categoryName: 'Wildlife & Nature', active: true, productCount: 4 },
  
  // Food & Wine
  { id: 13, subCategoryName: 'Wine Tastings', categoryId: 5, categoryName: 'Food & Wine', active: true, productCount: 8 },
  { id: 14, subCategoryName: 'Cooking Classes', categoryId: 5, categoryName: 'Food & Wine', active: true, productCount: 4 },
  { id: 15, subCategoryName: 'Food Tours', categoryId: 5, categoryName: 'Food & Wine', active: true, productCount: 3 }
];

export const mockProducts: Product[] = [
  {
    id: 1,
    productName: 'Table Mountain Cable Car & City Tour',
    description: 'Experience Cape Town\'s iconic Table Mountain with cable car access and comprehensive city tour',
    price: 1200,
    currencyCode: 'ZAR',
    durationHours: 6,
    maxCapacity: 14,
    categoryId: 1,
    subCategoryId: 1,
    partnerId: 1,
    locationId: 1,
    active: true,
    categoryName: 'Tours & Sightseeing',
    subCategoryName: 'City Tours',
    partnerName: 'Cape Town Adventures',
    locationName: 'Cape Town',
    imageUrl: '/images/table-mountain.jpg',
    tags: ['iconic', 'scenic', 'cable-car'],
    features: ['Professional guide', 'Cable car tickets', 'City highlights'],
    inclusions: ['Transportation', 'Guide', 'Cable car tickets'],
    exclusions: ['Meals', 'Personal expenses'],
    difficulty: 'Easy',
    minimumAge: 5,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z'
  },
  {
    id: 2,
    productName: 'Kruger National Park Safari',
    description: 'Full day Big 5 safari experience in world-renowned Kruger National Park',
    price: 2800,
    currencyCode: 'ZAR',
    durationHours: 10,
    maxCapacity: 8,
    categoryId: 4,
    subCategoryId: 10,
    partnerId: 2,
    locationId: 5,
    active: true,
    categoryName: 'Wildlife & Nature',
    subCategoryName: 'Game Drives',
    partnerName: 'Safari Specialists',
    locationName: 'Kruger National Park',
    imageUrl: '/images/kruger-safari.jpg',
    tags: ['big-5', 'wildlife', 'photography'],
    features: ['Open vehicle safari', 'Professional ranger', 'Game viewing'],
    inclusions: ['Park fees', 'Professional guide', 'Refreshments'],
    exclusions: ['Accommodation', 'Meals', 'Gratuities'],
    difficulty: 'Easy',
    minimumAge: 8,
    createdAt: '2024-01-02T00:00:00Z',
    updatedAt: '2024-01-16T00:00:00Z'
  },
  {
    id: 3,
    productName: 'Stellenbosch Wine Tasting Tour',
    description: 'Premium wine tasting experience in the heart of South Africa\'s wine country',
    price: 950,
    currencyCode: 'ZAR',
    durationHours: 5,
    maxCapacity: 12,
    categoryId: 5,
    subCategoryId: 13,
    partnerId: 3,
    locationId: 3,
    active: true,
    categoryName: 'Food & Wine',
    subCategoryName: 'Wine Tastings',
    partnerName: 'Wine Route Tours',
    locationName: 'Stellenbosch',
    imageUrl: '/images/wine-tasting.jpg',
    tags: ['wine', 'premium', 'scenic'],
    features: ['3 wine estates', 'Cellar tours', 'Cheese pairings'],
    inclusions: ['Transportation', 'Wine tastings', 'Cheese platters'],
    exclusions: ['Wine purchases', 'Lunch', 'Gratuities'],
    difficulty: 'Easy',
    minimumAge: 18,
    createdAt: '2024-01-03T00:00:00Z',
    updatedAt: '2024-01-17T00:00:00Z'
  },
  {
    id: 4,
    productName: 'Robben Island Heritage Tour',
    description: 'Historical tour of the island where Nelson Mandela was imprisoned, including ferry transfer',
    price: 580,
    currencyCode: 'ZAR',
    durationHours: 4,
    maxCapacity: 300,
    categoryId: 3,
    subCategoryId: 7,
    partnerId: 1,
    locationId: 2,
    active: true,
    categoryName: 'Cultural Experiences',
    subCategoryName: 'Traditional Villages',
    partnerName: 'Cape Town Adventures',
    locationName: 'V&A Waterfront',
    imageUrl: '/images/robben-island.jpg',
    tags: ['heritage', 'mandela', 'history'],
    features: ['Ferry transfer', 'Audio guide', 'Historical sites'],
    inclusions: ['Return ferry', 'Island tour', 'Audio guide'],
    exclusions: ['Meals', 'Souvenirs'],
    difficulty: 'Easy',
    minimumAge: 10,
    createdAt: '2024-01-04T00:00:00Z',
    updatedAt: '2024-01-18T00:00:00Z'
  },
  {
    id: 5,
    productName: 'Shark Cage Diving Experience',
    description: 'Thrilling shark cage diving adventure with Great White sharks in Gansbaai',
    price: 2200,
    currencyCode: 'ZAR',
    durationHours: 8,
    maxCapacity: 12,
    categoryId: 2,
    subCategoryId: 5,
    partnerId: 2,
    locationId: 4,
    active: true,
    categoryName: 'Adventure Activities',
    subCategoryName: 'Water Sports',
    partnerName: 'Safari Specialists',
    locationName: 'Gansbaai',
    imageUrl: '/images/shark-cage.jpg',
    tags: ['sharks', 'extreme', 'marine'],
    features: ['Professional crew', 'Safety equipment', 'Underwater viewing'],
    inclusions: ['Boat charter', 'Cage diving', 'Light breakfast', 'Safety gear'],
    exclusions: ['Lunch', 'Wetsuit rental', 'Photos'],
    difficulty: 'Challenging',
    minimumAge: 16,
    createdAt: '2024-01-05T00:00:00Z',
    updatedAt: '2024-01-19T00:00:00Z'
  },
  {
    id: 6,
    productName: 'Garden Route Scenic Drive',
    description: 'Multi-day scenic drive along South Africa\'s famous Garden Route with accommodation',
    price: 8500,
    currencyCode: 'ZAR',
    durationHours: 72,
    maxCapacity: 4,
    categoryId: 1,
    subCategoryId: 3,
    partnerId: 3,
    locationId: 5,
    active: true,
    categoryName: 'Tours & Sightseeing',
    subCategoryName: 'Scenic Drives',
    partnerName: 'Wine Route Tours',
    locationName: 'Garden Route',
    imageUrl: '/images/garden-route.jpg',
    tags: ['scenic', 'multi-day', 'coastline'],
    features: ['Self-drive', 'Accommodation', 'Route planning'],
    inclusions: ['Vehicle rental', '2 nights accommodation', 'Route guide', 'Breakfast'],
    exclusions: ['Fuel', 'Activities', 'Other meals'],
    difficulty: 'Moderate',
    minimumAge: 0,
    createdAt: '2024-01-06T00:00:00Z',
    updatedAt: '2024-01-20T00:00:00Z'
  },
  {
    id: 7,
    productName: 'Drakensberg Hiking Adventure',
    description: 'Guided hiking expedition in the majestic Drakensberg Mountains with overnight camping',
    price: 1800,
    currencyCode: 'ZAR',
    durationHours: 24,
    maxCapacity: 8,
    categoryId: 2,
    subCategoryId: 4,
    partnerId: 2,
    locationId: 6,
    active: true,
    categoryName: 'Adventure Activities',
    subCategoryName: 'Hiking & Trekking',
    partnerName: 'Safari Specialists',
    locationName: 'Drakensberg',
    imageUrl: '/images/drakensberg.jpg',
    tags: ['mountains', 'hiking', 'camping'],
    features: ['Expert guide', 'Camping equipment', 'Mountain views'],
    inclusions: ['Guide', 'Camping gear', 'Meals', 'Park permits'],
    exclusions: ['Personal gear', 'Insurance', 'Beverages'],
    difficulty: 'Challenging',
    minimumAge: 14,
    createdAt: '2024-01-07T00:00:00Z',
    updatedAt: '2024-01-21T00:00:00Z'
  },
  {
    id: 8,
    productName: 'Cape Peninsula Full Day Tour',
    description: 'Complete Cape Peninsula tour including Cape Point, penguins, and coastal scenery',
    price: 1450,
    currencyCode: 'ZAR',
    durationHours: 8,
    maxCapacity: 14,
    categoryId: 1,
    subCategoryId: 1,
    partnerId: 1,
    locationId: 1,
    active: true,
    categoryName: 'Tours & Sightseeing',
    subCategoryName: 'City Tours',
    partnerName: 'Cape Town Adventures',
    locationName: 'Cape Peninsula',
    imageUrl: '/images/cape-peninsula.jpg',
    tags: ['peninsula', 'penguins', 'scenic'],
    features: ['Cape Point', 'Penguin colony', 'Coastal drive'],
    inclusions: ['Transportation', 'Guide', 'Park fees'],
    exclusions: ['Lunch', 'Optional activities', 'Souvenirs'],
    difficulty: 'Easy',
    minimumAge: 5,
    createdAt: '2024-01-08T00:00:00Z',
    updatedAt: '2024-01-22T00:00:00Z'
  },
  {
    id: 9,
    productName: 'Traditional Zulu Village Experience',
    description: 'Authentic cultural immersion in a traditional Zulu village with local guides',
    price: 890,
    currencyCode: 'ZAR',
    durationHours: 6,
    maxCapacity: 20,
    categoryId: 3,
    subCategoryId: 7,
    partnerId: 2,
    locationId: 7,
    active: true,
    categoryName: 'Cultural Experiences',
    subCategoryName: 'Traditional Villages',
    partnerName: 'Safari Specialists',
    locationName: 'KwaZulu-Natal',
    imageUrl: '/images/zulu-village.jpg',
    tags: ['culture', 'traditional', 'authentic'],
    features: ['Village tour', 'Traditional dance', 'Local cuisine'],
    inclusions: ['Village tour', 'Cultural performance', 'Traditional meal'],
    exclusions: ['Transportation', 'Beverages', 'Crafts'],
    difficulty: 'Easy',
    minimumAge: 8,
    createdAt: '2024-01-09T00:00:00Z',
    updatedAt: '2024-01-23T00:00:00Z'
  },
  {
    id: 10,
    productName: 'Hermanus Whale Watching',
    description: 'Land-based and boat whale watching in the whale capital of South Africa',
    price: 750,
    currencyCode: 'ZAR',
    durationHours: 5,
    maxCapacity: 40,
    categoryId: 4,
    subCategoryId: 12,
    partnerId: 3,
    locationId: 8,
    active: true,
    categoryName: 'Wildlife & Nature',
    subCategoryName: 'Marine Life',
    partnerName: 'Wine Route Tours',
    locationName: 'Hermanus',
    imageUrl: '/images/whale-watching.jpg',
    tags: ['whales', 'marine', 'seasonal'],
    features: ['Land viewing', 'Boat trip', 'Marine guide'],
    inclusions: ['Boat trip', 'Guide', 'Binoculars'],
    exclusions: ['Meals', 'Weather guarantee', 'Photos'],
    difficulty: 'Easy',
    minimumAge: 6,
    seasonality: 'June to November',
    createdAt: '2024-01-10T00:00:00Z',
    updatedAt: '2024-01-24T00:00:00Z'
  }
];
