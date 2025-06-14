import PageLayout from "@/components/common/PageLayout";
import { useState } from "react";

export default function ProductCategoriesPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  return (
    <PageLayout
      title="Product Categories"
      subtitle="Manage product categories"
      sidebarCollapsed={sidebarCollapsed}
      onSidebarToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      data-oid="vt5bcnl"
    >
      <div className="flex items-center justify-center h-96" data-oid="jzopnl5">
        <div className="text-center" data-oid="gbe4q37">
          <h2
            className="text-xl font-semibold text-slate-900 dark:text-white mb-2"
            data-oid="wjxu5:f"
          >
            Product Categories Page
          </h2>
          <p className="text-slate-600 dark:text-gray-400" data-oid="mj1j50s">
            This page is under construction
          </p>
        </div>
      </div>
    </PageLayout>
  );
}
