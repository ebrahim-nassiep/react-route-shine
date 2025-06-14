import PageLayout from "@/components/common/PageLayout";
import { useState } from "react";

export default function PriceCalculatorPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  return (
    <PageLayout
      title="Price Calculator"
      subtitle="Calculate pricing"
      sidebarCollapsed={sidebarCollapsed}
      onSidebarToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      data-oid="k.drt_l"
    >
      <div className="flex items-center justify-center h-96" data-oid="cgb9j20">
        <div className="text-center" data-oid="ez6d8kq">
          <h2
            className="text-xl font-semibold text-slate-900 dark:text-white mb-2"
            data-oid="wez8liv"
          >
            Price Calculator Page
          </h2>
          <p className="text-slate-600 dark:text-gray-400" data-oid="3qg0nv-">
            This page is under construction
          </p>
        </div>
      </div>
    </PageLayout>
  );
}
