import PageLayout from "@/components/common/PageLayout";
import { useState } from "react";

export default function LocationsPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  return (
    <PageLayout
      title="Locations"
      subtitle="Manage locations"
      sidebarCollapsed={sidebarCollapsed}
      onSidebarToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      data-oid="sbea925"
    >
      <div className="flex items-center justify-center h-96" data-oid="4iio16i">
        <div className="text-center" data-oid="s5p.sh.">
          <h2
            className="text-xl font-semibold text-slate-900 dark:text-white mb-2"
            data-oid="16mcxzy"
          >
            Locations Page
          </h2>
          <p className="text-slate-600 dark:text-gray-400" data-oid="-g:3wwl">
            This page is under construction
          </p>
        </div>
      </div>
    </PageLayout>
  );
}
