
import React from 'react';
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { DashboardSidebar } from "@/components/DashboardSidebar";
import { ThemeToggle } from "@/components/ThemeToggle";
import { StatsCard } from "@/components/StatsCard";
import { RevenueCard } from "@/components/RevenueCard";
import { Users, Briefcase, UserCheck, UserCog } from "lucide-react";

const Index = () => {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <DashboardSidebar />
        <main className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <header className="border-b bg-dashboard-surface px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <SidebarTrigger className="hover:bg-dashboard-surface-hover" />
                <div>
                  <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
                  <p className="text-sm text-muted-foreground">Welcome back, Admin!</p>
                </div>
              </div>
              <ThemeToggle />
            </div>
          </header>

          {/* Main Content */}
          <div className="flex-1 overflow-auto p-6">
            <div className="max-w-7xl mx-auto space-y-8">
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard
                  title="Total Partners"
                  value="3"
                  subtitle="$0.00"
                  icon={Briefcase}
                />
                <StatsCard
                  title="Total Users"
                  value="6"
                  subtitle="$0.00"
                  icon={Users}
                />
                <StatsCard
                  title="Active Agents"
                  value="3"
                  subtitle="$0.00"
                  icon={UserCheck}
                />
                <StatsCard
                  title="Total Operators"
                  value="2"
                  subtitle="$0.00"
                  icon={UserCog}
                />
              </div>

              {/* Revenue by Product Category */}
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-6">Revenue by Product Category</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <RevenueCard
                    title="Activities & Extras"
                    amount="R0.00"
                    subtitle="$0.00"
                  />
                  <RevenueCard
                    title="Chauffeur Drive Services"
                    amount="R0.00"
                    subtitle="$0.00"
                  />
                  <RevenueCard
                    title="Coach Charter"
                    amount="R0.00"
                    subtitle="$0.00"
                  />
                  <RevenueCard
                    title="Escorted Day Tours"
                    amount="R0.00"
                    subtitle="$0.00"
                  />
                  <RevenueCard
                    title="Meet & Greet"
                    amount="R0.00"
                    subtitle="$0.00"
                  />
                  <RevenueCard
                    title="Multi Centre Holidays"
                    amount="R0.00"
                    subtitle="$0.00"
                  />
                  <RevenueCard
                    title="Private Transfer Services"
                    amount="R0.00"
                    subtitle="$0.00"
                  />
                  <RevenueCard
                    title="Vehicle and Guide Charter"
                    amount="R0.00"
                    subtitle="$0.00"
                  />
                </div>
              </div>

              {/* Revenue by Region */}
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-6">Revenue by Region</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <RevenueCard
                    title="Cape Town"
                    amount="R8,385.00"
                  />
                  <RevenueCard
                    title="Durban"
                    amount="R24,995.00"
                  />
                  <RevenueCard
                    title="Garden Route"
                    amount="R36,560.00"
                  />
                  <RevenueCard
                    title="Hazyview"
                    amount="R38,895.00"
                  />
                  <RevenueCard
                    title="Hoedspruit"
                    amount="R43,172.00"
                  />
                  <RevenueCard
                    title="Johannesburg"
                    amount="R41,099.00"
                  />
                  <RevenueCard
                    title="Kasane"
                    amount="R22,897.00"
                  />
                  <RevenueCard
                    title="Livingstone"
                    amount="R8,280.00"
                  />
                  <RevenueCard
                    title="Port Elizabeth"
                    amount="R29,558.00"
                  />
                  <RevenueCard
                    title="Victoria Falls"
                    amount="R11,077.00"
                  />
                  <RevenueCard
                    title="Windhoek"
                    amount="R14,775.00"
                  />
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
};

export default Index;
