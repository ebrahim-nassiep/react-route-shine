import PageLayout from "@/components/common/PageLayout";
import { useState } from "react";

export default function ProductsPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  return (
    <PageLayout
      title="Products"
      subtitle="Manage products"
      sidebarCollapsed={sidebarCollapsed}
      onSidebarToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      data-oid="-pw2tdr"
    >
      <div className="flex items-center justify-center h-96" data-oid="dhjhw_m">
        <div className="text-center" data-oid="na-bsi8">
          <h2
            className="text-xl font-semibold text-slate-900 dark:text-white mb-2"
            data-oid="znq_q_5"
          >
            Products Page
          </h2>
          <p className="text-slate-600 dark:text-gray-400" data-oid="qdoag_3">
            This page is under construction
          </p>
        </div>
      </div>
    </PageLayout>
  );
}
