import PageLayout from "@/components/common/PageLayout";
import { useState } from "react";

export default function ProductSubCategoriesPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  return (
    <PageLayout
      title="Product Sub-Categories"
      subtitle="Manage product sub-categories"
      sidebarCollapsed={sidebarCollapsed}
      onSidebarToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      data-oid="ldv4a.0"
    >
      <div className="flex items-center justify-center h-96" data-oid="l0oylgt">
        <div className="text-center" data-oid="ctfwkp3">
          <h2
            className="text-xl font-semibold text-slate-900 dark:text-white mb-2"
            data-oid="m.mnja4"
          >
            Product Sub-Categories Page
          </h2>
          <p className="text-slate-600 dark:text-gray-400" data-oid="azxhv.r">
            This page is under construction
          </p>
        </div>
      </div>
    </PageLayout>
  );
}
