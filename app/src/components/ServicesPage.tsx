import PageLayout from "@/components/common/PageLayout";
import { useState } from "react";

export default function ServicesPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  return (
    <PageLayout
      title="Services"
      subtitle="Manage services"
      sidebarCollapsed={sidebarCollapsed}
      onSidebarToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      data-oid="15nuyyi"
    >
      <div className="flex items-center justify-center h-96" data-oid="7hbq-4l">
        <div className="text-center" data-oid="4ic40mx">
          <h2
            className="text-xl font-semibold text-slate-900 dark:text-white mb-2"
            data-oid="tdc8op6"
          >
            Services Page
          </h2>
          <p className="text-slate-600 dark:text-gray-400" data-oid="fff1r_v">
            This page is under construction
          </p>
        </div>
      </div>
    </PageLayout>
  );
}
