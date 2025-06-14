import PageLayout from "@/components/common/PageLayout";
import { useState } from "react";

export default function VehiclePricingPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <PageLayout
      title="Vehicle Pricing"
      subtitle="Configure vehicle pricing"
      sidebarCollapsed={sidebarCollapsed}
      onSidebarToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      data-oid="f9q1o3q"
    >
      <div className="flex items-center justify-center h-96" data-oid="zvu121f">
        <div className="text-center" data-oid="l8au.4g">
          <h2
            className="text-xl font-semibold text-slate-900 dark:text-white mb-2"
            data-oid="1o64wuw"
          >
            Vehicle Pricing Page
          </h2>
          <p className="text-slate-600 dark:text-gray-400" data-oid="p:3mjo8">
            This page is under construction
          </p>
        </div>
      </div>
    </PageLayout>
  );
}
