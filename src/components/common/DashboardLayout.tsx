import { useState } from "react";
import type { ReactNode } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ShaderAnimation } from "@/components/ui/shader-lines";
import Sidebar from "@/components/Sidebar";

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

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Shader Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <ShaderAnimation />
        <div className="absolute inset-0 bg-background/80 dark:bg-background/70 backdrop-blur-sm" />
      </div>

      {/* Sidebar */}
      <Sidebar isCollapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />

      {/* Main Content */}
      <div className={`relative z-10 flex flex-col min-h-screen transition-all duration-300 ${sidebarCollapsed ? "ml-16" : "ml-60"}`}>
        {/* Header */}
        <header className="sticky top-0 z-30 px-8 py-6 bg-background/60 dark:bg-background/50 border-b border-border backdrop-blur-md">
          <div className="flex flex-col gap-1 md:gap-2 md:flex-row md:items-center md:justify-between max-w-[1600px] mx-auto w-full">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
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
        <main className="flex-1 px-5 py-8 md:p-10 max-w-[1600px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
