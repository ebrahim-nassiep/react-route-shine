import PageLayout from "@/components/common/PageLayout";
import { useState } from "react";

export default function SuppliersPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <PageLayout
      title="Suppliers"
      subtitle="Manage suppliers"
      sidebarCollapsed={sidebarCollapsed}
      onSidebarToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      data-oid="dawrs6p"
    >
      <div className="flex items-center justify-center h-96" data-oid="pzlxndv">
        <div className="text-center" data-oid="bb51bbs">
          <h2
            className="text-xl font-semibold text-slate-900 dark:text-white mb-2"
            data-oid="6viz-nv"
          >
            Suppliers Page
          </h2>
          <p className="text-slate-600 dark:text-gray-400" data-oid="1__my0d">
            This page is under construction
          </p>
        </div>
      </div>
    </PageLayout>
  );
}
