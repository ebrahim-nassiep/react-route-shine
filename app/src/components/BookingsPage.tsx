import PageLayout from "@/components/common/PageLayout";
import { useState } from "react";

export default function BookingsPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  return (
    <PageLayout
      title="Bookings"
      subtitle="Manage bookings"
      sidebarCollapsed={sidebarCollapsed}
      onSidebarToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      data-oid="d759z0j"
    >
      <div className="flex items-center justify-center h-96" data-oid="9ve0cs6">
        <div className="text-center" data-oid="cjp:dbt">
          <h2
            className="text-xl font-semibold text-slate-900 dark:text-white mb-2"
            data-oid="zjmbz25"
          >
            Bookings Page
          </h2>
          <p className="text-slate-600 dark:text-gray-400" data-oid="6zv7nur">
            This page is under construction
          </p>
        </div>
      </div>
    </PageLayout>
  );
}
