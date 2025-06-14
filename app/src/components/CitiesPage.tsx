import PageLayout from "@/components/common/PageLayout";
import { useState } from "react";

export default function CitiesPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  return (
    <PageLayout
      title="Cities"
      subtitle="Manage cities"
      sidebarCollapsed={sidebarCollapsed}
      onSidebarToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      data-oid="p4e3gob"
    >
      <div className="flex items-center justify-center h-96" data-oid="33ca9s.">
        <div className="text-center" data-oid="s4gfob2">
          <h2
            className="text-xl font-semibold text-slate-900 dark:text-white mb-2"
            data-oid="kg4loij"
          >
            Cities Page
          </h2>
          <p className="text-slate-600 dark:text-gray-400" data-oid="as-yjhd">
            This page is under construction
          </p>
        </div>
      </div>
    </PageLayout>
  );
}
