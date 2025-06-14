import { useState, useEffect } from "react";
import { dashboardService } from "@/services/dashboardService";
import { useToast } from "@/context/ToastContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import DashboardLayout from "@/components/common/DashboardLayout";
import StatsCard from "@/components/common/StatsCard";
import { Users, Briefcase, UserCheck, UserCog, Loader2 } from "lucide-react";

export default function Dashboard() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { success, error } = useToast();

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const data = await dashboardService.getStats();
      setStats(data);
    } catch (err) {
      error("Failed to load dashboard data");
      console.error("Dashboard error:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout title="Dashboard" subtitle="Welcome back!">
        <div className="flex items-center justify-center h-80">
          <Loader2 className="h-10 w-10 animate-spin text-dashboard-primary" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout
      title="Dashboard"
      subtitle="Welcome back!"
      headerActions={
        <Button onClick={loadDashboardData} variant="outline" size="sm">
          Refresh
        </Button>
      }
    >
      <div className="space-y-12">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 md:gap-10">
          <StatsCard
            title="Total Partners"
            value={stats?.totalPartners?.toString() || "0"}
            subtitle="Active partnerships"
            icon={Briefcase}
          />
          <StatsCard
            title="Total Users"
            value={stats?.totalUsers?.toString() || "0"}
            subtitle="Registered users"
            icon={Users}
          />
          <StatsCard
            title="Active Agents"
            value={stats?.activeAgents?.toString() || "0"}
            subtitle="Working agents"
            icon={UserCheck}
          />
          <StatsCard
            title="Total Operators"
            value={stats?.totalOperators?.toString() || "0"}
            subtitle="System operators"
            icon={UserCog}
          />
        </div>

        {/* Revenue by Product Category */}
        <section>
          <h2 className="text-2xl md:text-2xl font-bold text-dashboard-primary mb-6 tracking-tight">
            Revenue by Product Category
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 md:gap-10">
            {[
              "Activities & Extras",
              "Chauffeur Drive Services", 
              "Coach Charter",
              "Escorted Day Tours",
              "Meet & Greet",
              "Multi Centre Holidays",
              "Private Transfer Services",
              "Vehicle and Guide Charter"
            ].map((category) => (
              <Card key={category} className="dashboard-card flex flex-col justify-between h-full animate-fade-in">
                <CardHeader className="pb-2">
                  <CardTitle className="stat-label">{category}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="revenue-amount">R0.00</div>
                  <p className="text-xs text-muted-foreground">$0.00</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Revenue by Region */}
        <section>
          <h2 className="text-2xl md:text-2xl font-bold text-dashboard-primary mb-6 tracking-tight">
            Revenue by Region
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 md:gap-10">
            {[
              { name: "Cape Town", amount: "R8,385.00" },
              { name: "Durban", amount: "R24,995.00" },
              { name: "Garden Route", amount: "R36,560.00" },
              { name: "Hazyview", amount: "R38,895.00" },
              { name: "Hoedspruit", amount: "R43,172.00" },
              { name: "Johannesburg", amount: "R41,099.00" },
              { name: "Kasane", amount: "R22,897.00" },
              { name: "Livingstone", amount: "R8,280.00" },
              { name: "Port Elizabeth", amount: "R29,558.00" },
              { name: "Victoria Falls", amount: "R11,077.00" },
              { name: "Windhoek", amount: "R14,775.00" }
            ].map((region) => (
              <Card key={region.name} className="dashboard-card flex flex-col justify-between h-full animate-fade-in">
                <CardHeader className="pb-2">
                  <CardTitle className="stat-label">{region.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="revenue-amount">{region.amount}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
