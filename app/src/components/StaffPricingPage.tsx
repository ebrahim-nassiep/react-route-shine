import PageLayout from "@/components/common/PageLayout";
import { useState } from "react";

export default function StaffPricingPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <PageLayout
      title="Staff Pricing"
      subtitle="Configure staff pricing"
      sidebarCollapsed={sidebarCollapsed}
      onSidebarToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      data-oid="jfdw4cb"
    >
      <div className="flex items-center justify-center h-96" data-oid="iu67wcg">
        <div className="text-center" data-oid="dcs-nfp">
          <h2
            className="text-xl font-semibold text-slate-900 dark:text-white mb-2"
            data-oid="4um4kl7"
          >
            Staff Pricing Page
          </h2>
          <p className="text-slate-600 dark:text-gray-400" data-oid="vs5qu-k">
            This page is under construction
          </p>
        </div>
      </div>
    </PageLayout>
  );
}
