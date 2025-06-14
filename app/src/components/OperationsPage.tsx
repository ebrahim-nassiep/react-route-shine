import PageLayout from "@/components/common/PageLayout";
import { useState } from "react";

export default function OperationsPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  return (
    <PageLayout
      title="Operations"
      subtitle="Manage operations"
      sidebarCollapsed={sidebarCollapsed}
      onSidebarToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      data-oid="hgp7mtt"
    >
      <div className="flex items-center justify-center h-96" data-oid="l6q-rbp">
        <div className="text-center" data-oid="g6cp38z">
          <h2
            className="text-xl font-semibold text-slate-900 dark:text-white mb-2"
            data-oid="r7z5z:k"
          >
            Operations Page
          </h2>
          <p className="text-slate-600 dark:text-gray-400" data-oid="um:lpm_">
            This page is under construction
          </p>
        </div>
      </div>
    </PageLayout>
  );
}
