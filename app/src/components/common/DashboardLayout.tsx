
import { useState } from "react";
import type { ReactNode } from "react";
import Sidebar from "@/components/Sidebar";
import ThemeToggle from "@/components/ThemeToggle";

interface DashboardLayoutProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
  headerActions?: ReactNode;
}

export default function DashboardLayout({
  children,
  title,
  subtitle,
  headerActions,
}: DashboardLayoutProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleSidebarToggle = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-dashboard-secondary/80 via-background to-dashboard-surface dark:from-dashboard-secondary dark:to-dashboard-surface bg-fixed">
      {/* Sidebar */}
      <Sidebar
        isCollapsed={sidebarCollapsed}
        onToggle={handleSidebarToggle}
      />

      {/* Main Content */}
      <div
        className={`flex flex-col min-h-screen relative z-10 transition-all duration-300 ${
          sidebarCollapsed ? "ml-16" : "ml-60"
        }`}
      >
        {/* Header */}
        <header className="sticky top-0 z-30 px-8 py-6 bg-background/80 dark:bg-dashboard-surface/90 border-b border-border backdrop-blur-md shadow-[0_1px_24px_0_rgba(43,77,150,0.04)]">
          <div className="flex flex-col gap-1 md:gap-2 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight md:text-3xl text-dashboard-primary mb-0">
                {title}
              </h1>
              {subtitle && (
                <p className="text-base md:text-lg text-muted-foreground font-semibold">
                  {subtitle}
                </p>
              )}
            </div>
            <div className="flex items-center gap-4 mt-3 md:mt-0">
              {headerActions}
              <ThemeToggle />
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 px-5 py-8 md:p-10 max-w-[1600px] w-full mx-auto animate-fade-in">
          {children}
        </main>
      </div>
    </div>
  );
}
