import type { ReactNode } from "react";
import Sidebar from "@/components/Sidebar";
import ThemeToggle from "@/components/ThemeToggle";

interface PageLayoutProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
  headerActions?: ReactNode;
  sidebarCollapsed: boolean;
  onSidebarToggle: () => void;
}

export default function PageLayout({
  children,
  title,
  subtitle,
  headerActions,
  sidebarCollapsed,
  onSidebarToggle,
}: PageLayoutProps) {
  return (
    <div
      className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900"
      data-oid="e.j719y"
    >
      {/* Sidebar */}
      <Sidebar
        isCollapsed={sidebarCollapsed}
        onToggle={onSidebarToggle}
        data-oid="3avqvnw"
      />

      {/* Main Content */}
      <div
        className={`flex flex-col min-h-screen relative z-10 transition-all duration-300 ${
          sidebarCollapsed ? "ml-16" : "ml-60"
        }`}
        data-oid="p9et_x2"
      >
        {/* Header */}
        <header
          className="sticky top-0 bg-white/95 dark:bg-slate-800/50 border-b-2 border-slate-300 dark:border-slate-700 backdrop-blur-sm px-5 py-3 shadow-sm z-30"
          data-oid="37x8t:8"
        >
          <div className="flex items-center justify-between" data-oid="u2egbh9">
            <div data-oid="dgl00dx">
              <h1
                className="text-xl font-bold text-slate-900 dark:text-white"
                data-oid="x:t324z"
              >
                {title}
              </h1>
              {subtitle && (
                <p
                  className="text-slate-700 dark:text-gray-300"
                  data-oid="sh0debs"
                >
                  {subtitle}
                </p>
              )}
            </div>
            <div className="flex items-center space-x-3" data-oid="hakscx6">
              {headerActions}
              <ThemeToggle
                className="text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white border border-slate-300 dark:border-slate-600 shadow-sm"
                data-oid="84zja4q"
              />
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-5" data-oid="dtyts.y">
          {children}
        </main>
      </div>
    </div>
  );
}
