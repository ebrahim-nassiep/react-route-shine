import PageLayout from "@/components/common/PageLayout";
import { useState } from "react";

export default function FieldStaffAssignmentsPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  return (
    <PageLayout
      title="Field Staff Assignments"
      subtitle="Manage field staff assignments"
      sidebarCollapsed={sidebarCollapsed}
      onSidebarToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      data-oid="0k:991k"
    >
      <div className="flex items-center justify-center h-96" data-oid="13go96:">
        <div className="text-center" data-oid="mjlqm_7">
          <h2
            className="text-xl font-semibold text-slate-900 dark:text-white mb-2"
            data-oid="b3iozgg"
          >
            Field Staff Assignments Page
          </h2>
          <p className="text-slate-600 dark:text-gray-400" data-oid="dl7a9fd">
            This page is under construction
          </p>
        </div>
      </div>
    </PageLayout>
  );
}
