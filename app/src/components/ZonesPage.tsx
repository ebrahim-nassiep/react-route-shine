import PageLayout from "@/components/common/PageLayout";
import { useState } from "react";

export default function ZonesPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  return (
    <PageLayout
      title="Zones"
      subtitle="Manage zones"
      sidebarCollapsed={sidebarCollapsed}
      onSidebarToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      data-oid="ree3aag"
    >
      <div className="flex items-center justify-center h-96" data-oid="7dr:_29">
        <div className="text-center" data-oid="f:-w:9r">
          <h2
            className="text-xl font-semibold text-slate-900 dark:text-white mb-2"
            data-oid="bkpndo0"
          >
            Zones Page
          </h2>
          <p className="text-slate-600 dark:text-gray-400" data-oid="al_bx-x">
            This page is under construction
          </p>
        </div>
      </div>
    </PageLayout>
  );
}
