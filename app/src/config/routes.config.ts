import { lazy } from 'react'
import {
  Home,
  Users,
  Building,
  UserCheck,
  UserCog,
  Settings,
  Car,
  DollarSign,
  Package,
  ShoppingCart,
  MapIcon,
  Layers,
  MapPin,
  BarChart3,
  Calculator,
  Calendar,
  Cog,
  FileText
} from 'lucide-react'

// Lazy load all page components
const Dashboard = lazy(() => import('@/components/Dashboard'))
const UsersPage = lazy(() => import('@/components/UsersPage'))
const PartnersPage = lazy(() => import('@/components/PartnersPage'))
const AgentsPage = lazy(() => import('@/components/AgentsPage'))
const OperatorsPage = lazy(() => import('@/components/OperatorsPage'))

// Lazy load new pages (to be created)
const ResourcesPage = lazy(() => import('@/components/ResourcesPage'))
const VehiclePricingPage = lazy(() => import('@/components/VehiclePricingPage'))
const StaffPricingPage = lazy(() => import('@/components/StaffPricingPage'))
const SuppliersPage = lazy(() => import('@/components/SuppliersPage'))
const ServicesPage = lazy(() => import('@/components/ServicesPage'))
const CitiesPage = lazy(() => import('@/components/CitiesPage'))
const ZonesPage = lazy(() => import('@/components/ZonesPage'))
const LocationsPage = lazy(() => import('@/components/LocationsPage'))
const ProductCategoriesPage = lazy(() => import('@/components/ProductCategoriesPage'))
const ProductSubCategoriesPage = lazy(() => import('@/components/ProductSubCategoriesPage'))
const ProductsPage = lazy(() => import('@/components/ProductsPage'))
const PriceCalculatorPage = lazy(() => import('@/components/PriceCalculatorPage'))
const BookingsPage = lazy(() => import('@/components/BookingsPage'))
const OperationsPage = lazy(() => import('@/components/OperationsPage'))
const FieldStaffAssignmentsPage = lazy(() => import('@/components/FieldStaffAssignmentsPage'))

export interface RouteConfig {
  path: string
  label: string
  icon: any
  component: React.LazyExoticComponent<any>
  requiresAuth: boolean
  group?: string
  description?: string
}

export const routes: RouteConfig[] = [
  // Core
  {
    path: '/dashboard',
    label: 'Home',
    icon: Home,
    component: Dashboard,
    requiresAuth: true,
    group: 'core',
    description: 'Main dashboard overview'
  },
  
  // User Management
  {
    path: '/users',
    label: 'Users',
    icon: Users,
    component: UsersPage,
    requiresAuth: true,
    group: 'users',
    description: 'Manage system users'
  },
  {
    path: '/partners',
    label: 'Partners',
    icon: Building,
    component: PartnersPage,
    requiresAuth: true,
    group: 'users',
    description: 'Manage business partners'
  },
  {
    path: '/agents',
    label: 'Agents',
    icon: UserCheck,
    component: AgentsPage,
    requiresAuth: true,
    group: 'users',
    description: 'Manage partner agents'
  },
  {
    path: '/operators',
    label: 'Operators',
    icon: UserCog,
    component: OperatorsPage,
    requiresAuth: true,
    group: 'users',
    description: 'Manage system operators'
  },
  
  // Resources & Pricing
  {
    path: '/resources',
    label: 'Resources',
    icon: Settings,
    component: ResourcesPage,
    requiresAuth: true,
    group: 'resources',
    description: 'Manage system resources'
  },
  {
    path: '/vehicle-pricing',
    label: 'Vehicle Pricing',
    icon: Car,
    component: VehiclePricingPage,
    requiresAuth: true,
    group: 'resources',
    description: 'Configure vehicle pricing'
  },
  {
    path: '/staff-pricing',
    label: 'Staff Pricing',
    icon: DollarSign,
    component: StaffPricingPage,
    requiresAuth: true,
    group: 'resources',
    description: 'Configure staff pricing'
  },
  
  // Suppliers & Services
  {
    path: '/suppliers',
    label: 'Suppliers',
    icon: Package,
    component: SuppliersPage,
    requiresAuth: true,
    group: 'suppliers',
    description: 'Manage suppliers'
  },
  {
    path: '/services',
    label: 'Services',
    icon: ShoppingCart,
    component: ServicesPage,
    requiresAuth: true,
    group: 'suppliers',
    description: 'Manage services'
  },
  
  // Locations
  {
    path: '/cities',
    label: 'Cities',
    icon: MapIcon,
    component: CitiesPage,
    requiresAuth: true,
    group: 'locations',
    description: 'Manage cities'
  },
  {
    path: '/zones',
    label: 'Zones',
    icon: Layers,
    component: ZonesPage,
    requiresAuth: true,
    group: 'locations',
    description: 'Manage zones'
  },
  {
    path: '/locations',
    label: 'Locations',
    icon: MapPin,
    component: LocationsPage,
    requiresAuth: true,
    group: 'locations',
    description: 'Manage specific locations'
  },
  
  // Products
  {
    path: '/product-categories',
    label: 'Product Categories',
    icon: BarChart3,
    component: ProductCategoriesPage,
    requiresAuth: true,
    group: 'products',
    description: 'Manage product categories'
  },
  {
    path: '/product-sub-categories',
    label: 'Product Sub-Categories',
    icon: Package,
    component: ProductSubCategoriesPage,
    requiresAuth: true,
    group: 'products',
    description: 'Manage product sub-categories'
  },
  {
    path: '/products',
    label: 'Products',
    icon: ShoppingCart,
    component: ProductsPage,
    requiresAuth: true,
    group: 'products',
    description: 'Manage products'
  },
  
  // Operations
  {
    path: '/price-calculator',
    label: 'Price Calculator',
    icon: Calculator,
    component: PriceCalculatorPage,
    requiresAuth: true,
    group: 'operations',
    description: 'Calculate pricing'
  },
  {
    path: '/bookings',
    label: 'Bookings',
    icon: Calendar,
    component: BookingsPage,
    requiresAuth: true,
    group: 'operations',
    description: 'Manage bookings'
  },
  {
    path: '/operations',
    label: 'Operations',
    icon: Cog,
    component: OperationsPage,
    requiresAuth: true,
    group: 'operations',
    description: 'Manage operations'
  },
  {
    path: '/field-staff-assignments',
    label: 'Field Staff Assignments',
    icon: FileText,
    component: FieldStaffAssignmentsPage,
    requiresAuth: true,
    group: 'operations',
    description: 'Manage field staff assignments'
  }
]

// Helper functions
export const getRouteByPath = (path: string): RouteConfig | undefined => {
  return routes.find(route => route.path === path)
}

export const getRoutesByGroup = (group: string): RouteConfig[] => {
  return routes.filter(route => route.group === group)
}

export const getProtectedRoutes = (): RouteConfig[] => {
  return routes.filter(route => route.requiresAuth)
}

export const getPublicRoutes = (): RouteConfig[] => {
  return routes.filter(route => !route.requiresAuth)
}

// Route groups for organized display
export const routeGroups = {
  core: { label: 'Dashboard', order: 1 },
  users: { label: 'User Management', order: 2 },
  resources: { label: 'Resources & Pricing', order: 3 },
  suppliers: { label: 'Suppliers & Services', order: 4 },
  locations: { label: 'Locations', order: 5 },
  products: { label: 'Products', order: 6 },
  operations: { label: 'Operations', order: 7 }
}