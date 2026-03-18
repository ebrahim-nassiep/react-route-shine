// Simplified dashboard service with mock data
export interface DashboardStats {
  totalPartners: number;
  totalUsers: number;
  activeAgents: number;
  totalOperators: number;
}

export const dashboardService = {
  getStats: async (): Promise<DashboardStats> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));
    return {
      totalPartners: 42,
      totalUsers: 156,
      activeAgents: 28,
      totalOperators: 12,
    };
  },
};
