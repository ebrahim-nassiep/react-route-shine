import { apiService } from './api';
import { bookingService, type BookingStats, type Booking } from './bookingService';
import { productService } from './productService';
import { partnerService, agentService } from './partnerService';

// Dashboard Statistics Types - Merged from both versions
export interface DashboardStats {
  totalBookings: number;
  activeBookings: number;
  pendingBookings: number;
  confirmedBookings: number;
  totalRevenue: number;
  monthlyRevenue: number;
  totalPartners: number;
  activePartners: number;
  totalProducts: number;
  activeProducts: number;
  totalAgents: number;
  activeAgents: number;
  averageRating: number;
  newBookingsToday: number;
}

// Dashboard Metrics for formatted display (from my implementation)
export interface DashboardMetrics {
  totalBookings: { value: number; change: string; trend: 'up' | 'down' | 'neutral' };
  monthlyRevenue: { value: string; change: string; trend: 'up' | 'down' | 'neutral' };
  activeProducts: { value: number; change: string; trend: 'up' | 'down' | 'neutral' };
  totalPartners: { value: number; change: string; trend: 'up' | 'down' | 'neutral' };
}

export interface RecentActivity {
  id: string | number;
  type: 'booking' | 'partner' | 'product' | 'user' | 'payment';
  title: string;
  description: string;
  timestamp: string;
  icon?: string;
  iconColor?: string;
  userId?: string;
  userName?: string;
  metadata?: Record<string, any>;
}

export interface QuickActionItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  path: string;
  color: string;
}

export interface OperatorStatus {
  id: string;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  status: 'online' | 'offline' | 'away' | 'busy';
  lastSeen: string;
  currentLocation?: string;
  activeSession: boolean;
  assignedTasks?: number;
}

export interface SystemHealth {
  status: 'healthy' | 'degraded' | 'down';
  services: ServiceHealth[];
  lastChecked: string;
  uptime: number;
  responseTime: number;
}

export interface ServiceHealth {
  name: string;
  status: 'up' | 'down' | 'degraded';
  responseTime: number;
  lastChecked: string;
  message?: string;
}

// Dashboard Service Class - Enhanced version combining both implementations
export class DashboardService {
  private readonly baseUrl = '/api/v1/dashboard';
  private statsCache: { data: DashboardStats | null; timestamp: number } = { data: null, timestamp: 0 };
  private readonly CACHE_DURATION = 2 * 60 * 1000; // 2 minutes cache

  /**
   * Get comprehensive dashboard statistics with caching
   */
  async getDashboardStats(): Promise<DashboardStats> {
    try {
      // Check cache first to improve performance and reduce redundant API calls
      const now = Date.now();
      if (this.statsCache.data && (now - this.statsCache.timestamp) < this.CACHE_DURATION) {
        console.log('Returning cached dashboard stats');
        return this.statsCache.data;
      }

      // Try to get stats from a dedicated dashboard endpoint first
      try {
        const stats = await apiService.get<DashboardStats>(`${this.baseUrl}/stats`);
        this.statsCache = { data: stats, timestamp: now };
        return stats;
      } catch (error) {
        console.warn('Dashboard stats endpoint not available, aggregating from individual services');
      }

      // Fallback: aggregate from individual services using existing service imports
      const [bookingStats, products, partners, agents] = await Promise.allSettled([
        bookingService.getBookingStats(),
        productService.getAllProducts(),
        partnerService.getAllPartners(),
        agentService.getAllAgents().catch(() => [])
      ]);

      const bookingData = bookingStats.status === 'fulfilled' ? bookingStats.value : null;
      const productData = products.status === 'fulfilled' ? products.value : [];
      const partnerData = partners.status === 'fulfilled' ? partners.value : [];
      const agentData = agents.status === 'fulfilled' ? agents.value : [];

      return {
        totalBookings: bookingData?.totalBookings || 0,
        activeBookings: bookingData?.confirmedBookings || 0,
        pendingBookings: bookingData?.pendingBookings || 0,
        confirmedBookings: bookingData?.confirmedBookings || 0,
        totalRevenue: bookingData?.totalRevenue || 0,
        monthlyRevenue: this.calculateMonthlyRevenue(bookingData), // Enhanced monthly revenue calculation
        totalPartners: partnerData.length,
        activePartners: partnerData.filter(p => p.active).length,
        totalProducts: productData.length,
        activeProducts: productData.filter(p => p.active).length,
        totalAgents: agentData.length,
        activeAgents: agentData.filter((a: any) => a.active).length,
        averageRating: this.calculateAverageRating(bookingData),
        newBookingsToday: this.calculateTodayBookings(bookingData)
      };
    } catch (error) {
      console.error('Failed to fetch dashboard stats:', error);
      throw new Error('Failed to fetch dashboard statistics');
    }
  }

  /**
   * Get dashboard metrics formatted for display
   */
  async getDashboardMetrics(): Promise<DashboardMetrics> {
    try {
      const stats = await this.getDashboardStats();
      
      return {
        totalBookings: {
          value: stats.totalBookings,
          change: `${stats.pendingBookings} pending`,
          trend: 'neutral'
        },
        monthlyRevenue: {
          value: `R${stats.totalRevenue.toLocaleString()}`,
          change: `${stats.confirmedBookings} confirmed bookings`,
          trend: stats.totalRevenue > 0 ? 'up' : 'neutral'
        },
        activeProducts: {
          value: stats.activeProducts,
          change: `${stats.totalProducts} total products`,
          trend: 'neutral'
        },
        totalPartners: {
          value: stats.activePartners,
          change: `${stats.totalPartners} total partners`,
          trend: 'neutral'
        }
      };
    } catch (error) {
      console.error('Failed to fetch dashboard metrics:', error);
      // Return fallback data
      return {
        totalBookings: { value: 0, change: 'No data available', trend: 'neutral' },
        monthlyRevenue: { value: 'R0', change: 'No data available', trend: 'neutral' },
        activeProducts: { value: 0, change: 'No data available', trend: 'neutral' },
        totalPartners: { value: 0, change: 'No data available', trend: 'neutral' }
      };
    }
  }

  /**
   * Get recent activity across the platform
   */
  async getRecentActivity(limit: number = 10): Promise<RecentActivity[]> {
    try {
      // Try to get from dedicated activity endpoint
      try {
        return await apiService.get<RecentActivity[]>(`${this.baseUrl}/activity/recent`, { limit });
      } catch (error) {
        console.warn('Activity endpoint not available, generating from recent bookings');
      }

      // Fallback: generate from recent bookings using existing service
      const recentBookings = await bookingService.getAllBookings();
      
      return recentBookings
        .slice(0, limit)
        .map((booking: Booking) => ({
          id: booking.id,
          type: 'booking' as const,
          title: `New booking: ${booking.customerName}`,
          description: `${booking.productName} - ${booking.numberOfPeople} people`,
          timestamp: booking.createdAt,
          icon: '📅',
          iconColor: 'text-blue-600',
          userId: booking.agentId?.toString(),
          userName: booking.customerName,
          metadata: {
            bookingReference: booking.bookingReference,
            amount: booking.totalAmount,
            status: booking.status
          }
        }));
    } catch (error) {
      console.error('Failed to fetch recent activity:', error);
      return [];
    }
  }

  /**
   * Get quick actions for the dashboard
   */
  getQuickActions(): QuickActionItem[] {
    return [
      {
        id: 'create-booking',
        title: 'Create Booking',
        description: 'Add new customer booking',
        icon: '📅',
        path: '/bookings',
        color: 'text-blue-600'
      },
      {
        id: 'add-partner',
        title: 'Add Partner',
        description: 'Register new partner',
        icon: '🤝',
        path: '/partners',
        color: 'text-green-600'
      },
      {
        id: 'add-product',
        title: 'Add Product',
        description: 'Create new tour product',
        icon: '🎪',
        path: '/products',
        color: 'text-orange-600'
      },
      {
        id: 'manage-users',
        title: 'Manage Users',
        description: 'User management system',
        icon: '👥',
        path: '/users',
        color: 'text-purple-600'
      }
    ];
  }

  /**
   * Get operator status (from main branch)
   */
  async getOperatorStatus(): Promise<OperatorStatus[]> {
    try {
      const response = await apiService.get<OperatorStatus[]>('/api/v1/users/operators/status');
      return response;
    } catch (error) {
      console.warn('Operator status endpoint not available');
      
      // Fallback: Get operators from user service
      try {
        const users = await apiService.get<any[]>('/api/v1/users', { 
          role: 'operator',
          status: 'active'
        });
        
        return users
          .filter(user => user.roles?.some((r: any) => r.name === 'operator' || r.name === 'admin'))
          .map(user => ({
            id: user.id,
            username: user.username,
            firstName: user.firstName || '',
            lastName: user.lastName || '',
            email: user.email,
            status: 'offline' as const,
            lastSeen: user.lastLogin || user.updatedAt,
            currentLocation: 'Unknown',
            activeSession: false,
            assignedTasks: 0
          }));
      } catch (fallbackError) {
        console.error('Failed to fetch operator status:', fallbackError);
        return [];
      }
    }
  }

  /**
   * Get system health (from main branch)
   */
  async getSystemHealth(): Promise<SystemHealth> {
    try {
      const response = await apiService.get<SystemHealth>('/api/v1/system/health');
      return response;
    } catch (error) {
      console.warn('System health endpoint not available');
      
      return {
        status: 'healthy',
        services: [
          {
            name: 'API Gateway',
            status: 'up',
            responseTime: 0,
            lastChecked: new Date().toISOString()
          },
          {
            name: 'Database',
            status: 'up',
            responseTime: 0,
            lastChecked: new Date().toISOString()
          }
        ],
        lastChecked: new Date().toISOString(),
        uptime: 0,
        responseTime: 0
      };
    }
  }

  /**
   * Refresh all dashboard data
   */
  async refreshDashboard(): Promise<{
    metrics: DashboardMetrics;
    activity: RecentActivity[];
    quickActions: QuickActionItem[];
  }> {
    try {
      const [metrics, activity] = await Promise.all([
        this.getDashboardMetrics(),
        this.getRecentActivity(5)
      ]);

      return {
        metrics,
        activity,
        quickActions: this.getQuickActions()
      };
    } catch (error) {
      console.error('Failed to refresh dashboard:', error);
      throw new Error('Failed to refresh dashboard data');
    }
  }

  /**
   * Calculate monthly revenue from booking data
   * Enhanced to reflect actual monthly data as intended
   */
  private calculateMonthlyRevenue(bookingData: any): number {
    if (!bookingData?.bookings) return 0;

    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    try {
      return bookingData.bookings
        .filter((booking: any) => {
          const bookingDate = this.parseTimestamp(booking.createdAt || booking.bookingDate);
          return bookingDate &&
                 bookingDate.getMonth() === currentMonth &&
                 bookingDate.getFullYear() === currentYear;
        })
        .reduce((total: number, booking: any) => total + (booking.totalAmount || 0), 0);
    } catch (error) {
      console.warn('Error calculating monthly revenue:', error);
      return bookingData?.totalRevenue || 0; // Fallback to total revenue
    }
  }

  /**
   * Calculate today's bookings count
   */
  private calculateTodayBookings(bookingData: any): number {
    if (!bookingData?.bookings) return 0;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    try {
      return bookingData.bookings.filter((booking: any) => {
        const bookingDate = this.parseTimestamp(booking.createdAt || booking.bookingDate);
        if (!bookingDate) return false;

        const bookingDay = new Date(bookingDate);
        bookingDay.setHours(0, 0, 0, 0);

        return bookingDay.getTime() === today.getTime();
      }).length;
    } catch (error) {
      console.warn('Error calculating today\'s bookings:', error);
      return 0;
    }
  }

  /**
   * Calculate average rating from booking data
   */
  private calculateAverageRating(bookingData: any): number {
    if (!bookingData?.bookings) return 0;

    try {
      const ratingsData = bookingData.bookings
        .filter((booking: any) => booking.rating && booking.rating > 0)
        .map((booking: any) => booking.rating);

      if (ratingsData.length === 0) return 0;

      const average = ratingsData.reduce((sum: number, rating: number) => sum + rating, 0) / ratingsData.length;
      return Math.round(average * 10) / 10; // Round to 1 decimal place
    } catch (error) {
      console.warn('Error calculating average rating:', error);
      return 0;
    }
  }

  /**
   * Enhanced timestamp parsing with better logging for debugging
   */
  private parseTimestamp(timestamp: string | undefined): Date | null {
    if (!timestamp) {
      console.debug('parseTimestamp: No timestamp provided');
      return null;
    }

    try {
      // Handle various timestamp formats
      const date = new Date(timestamp);

      if (isNaN(date.getTime())) {
        console.warn(`parseTimestamp: Invalid timestamp format: "${timestamp}"`);

        // Try parsing ISO string format specifically
        const isoMatch = timestamp.match(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/);
        if (isoMatch) {
          const isoDate = new Date(isoMatch[0] + 'Z');
          if (!isNaN(isoDate.getTime())) {
            console.debug(`parseTimestamp: Successfully parsed as ISO: ${isoDate.toISOString()}`);
            return isoDate;
          }
        }

        // Try parsing as Unix timestamp
        const unixTimestamp = parseInt(timestamp, 10);
        if (!isNaN(unixTimestamp) && unixTimestamp > 0) {
          const unixDate = new Date(unixTimestamp * 1000);
          console.debug(`parseTimestamp: Successfully parsed as Unix timestamp: ${unixDate.toISOString()}`);
          return unixDate;
        }

        return null;
      }

      console.debug(`parseTimestamp: Successfully parsed: ${date.toISOString()}`);
      return date;
    } catch (error) {
      console.error(`parseTimestamp: Error parsing timestamp "${timestamp}":`, error);
      return null;
    }
  }

  /**
   * Clear cache to force fresh data fetch
   */
  clearCache(): void {
    this.statsCache = { data: null, timestamp: 0 };
    console.log('Dashboard stats cache cleared');
  }
}

// Export singleton instance for backward compatibility with my implementation
export const dashboardService = new DashboardService();

export default dashboardService;
