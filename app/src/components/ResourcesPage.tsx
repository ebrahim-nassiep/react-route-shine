import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Settings,
  Plus,
  Edit,
  Trash2,
  Car,
  Package,
  Building,
  AlertCircle,
} from "lucide-react";
import type { Resource } from "@/types/resource";
import ResourceForm from "@/components/ResourceForm";
import PageLayout from "@/components/common/PageLayout";
import StatsCard from "@/components/common/StatsCard";
import StatusBadge from "@/components/common/StatusBadge";
import SearchAndActions from "@/components/common/SearchAndActions";
import DataTable, {
  type TableColumn,
  type TableAction,
} from "@/components/common/DataTable";
import { formatDate } from "@/utils/statusUtils";
import { useResourcesData } from "@/hooks/useResourcesData";

export default function ResourcesPage() {
  const {
    resources,
    stats,
    loading,
    searchQuery,
    handleSearch,
    handleDeleteResource,
    refreshData,
    loadResources,
    loadStats,
  } = useResourcesData();

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingResource, setEditingResource] = useState<Resource | null>(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleResourceCreated = () => {
    setShowCreateForm(false);
    loadResources();
    loadStats();
  };

  const handleResourceUpdated = () => {
    setEditingResource(null);
    loadResources();
    loadStats();
  };

  const getResourceIcon = (type: string) => {
    switch (type) {
      case "VEHICLE":
        return Car;
      case "EQUIPMENT":
        return Package;
      case "FACILITY":
        return Building;
      default:
        return Settings;
    }
  };

  const formatCurrency = (amount?: number) => {
    if (!amount) return "N/A";
    return new Intl.NumberFormat("en-ZA", {
      style: "currency",
      currency: "ZAR",
    }).format(amount);
  };

  // Table configuration
  const columns: TableColumn<Resource>[] = [
    {
      key: "name",
      header: "Resource Name",
      render: (resource) => {
        const Icon = getResourceIcon(resource.type);
        return (
          <div className="flex items-center space-x-3" data-oid="077su4i">
            <div
              className="h-8 w-8 bg-blue-100 dark:bg-blue-600/20 rounded-full flex items-center justify-center"
              data-oid="-g_1xee"
            >
              <Icon
                className="h-4 w-4 text-blue-600 dark:text-blue-400"
                data-oid="gr2hycm"
              />
            </div>
            <div data-oid="mb_uso2">
              <div
                className="font-medium text-slate-900 dark:text-white"
                data-oid="vxywgjp"
              >
                {resource.name}
              </div>
              {resource.description && (
                <div
                  className="text-sm text-slate-600 dark:text-gray-400"
                  data-oid="6d5ofzx"
                >
                  {resource.description}
                </div>
              )}
            </div>
          </div>
        );
      },
    },
    {
      key: "type",
      header: "Type",
      render: (resource) => (
        <span
          className="px-2 py-1 text-xs font-semibold rounded-md bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-gray-300"
          data-oid="mnoj0vf"
        >
          {resource.type}
        </span>
      ),
    },
    {
      key: "location",
      header: "Location",
      render: (resource) => (
        <span
          className="text-sm text-slate-600 dark:text-gray-400"
          data-oid="58x5s21"
        >
          {resource.location || "N/A"}
        </span>
      ),
    },
    {
      key: "capacity",
      header: "Capacity",
      render: (resource) => (
        <span
          className="text-sm text-slate-600 dark:text-gray-400"
          data-oid="c2on-is"
        >
          {resource.capacity || "N/A"}
        </span>
      ),
    },
    {
      key: "currentValue",
      header: "Current Value",
      render: (resource) => (
        <span
          className="text-sm font-medium text-slate-900 dark:text-white"
          data-oid="jt2zdyd"
        >
          {formatCurrency(resource.currentValue)}
        </span>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (resource) => (
        <StatusBadge status={resource.status} data-oid="5nlqga:" />
      ),
    },
    {
      key: "lastMaintenance",
      header: "Last Maintenance",
      render: (resource) => (
        <div
          className="text-sm text-slate-600 dark:text-gray-400"
          data-oid="wnd3do1"
        >
          {resource.lastMaintenanceDate
            ? formatDate(resource.lastMaintenanceDate)
            : "N/A"}
        </div>
      ),
    },
  ];

  const actions: TableAction<Resource>[] = [
    {
      icon: AlertCircle,
      label: "View Details",
      onClick: (resource) => {
        // TODO: Implement view details modal
        console.log("View details for resource:", resource.id);
      },
      variant: "view",
    },
    {
      icon: Edit,
      label: "Edit Resource",
      onClick: (resource) => setEditingResource(resource),
      variant: "edit",
    },
    {
      icon: Trash2,
      label: "Delete Resource",
      onClick: (resource) => handleDeleteResource(resource.id),
      variant: "delete",
    },
  ];

  if (showCreateForm) {
    return (
      <ResourceForm
        onSuccess={handleResourceCreated}
        onCancel={() => setShowCreateForm(false)}
        data-oid="3kho.mw"
      />
    );
  }

  if (editingResource) {
    return (
      <ResourceForm
        resource={editingResource}
        onSuccess={handleResourceUpdated}
        onCancel={() => setEditingResource(null)}
        data-oid="u8ud2ix"
      />
    );
  }

  const headerActions = (
    <Button
      onClick={() => setShowCreateForm(true)}
      className="bg-blue-600 hover:bg-blue-700 text-white"
      data-oid="q2n:baz"
    >
      <Plus className="h-3.5 w-3.5 mr-1.5" data-oid="bjxkw_d" />
      Add Resource
    </Button>
  );

  return (
    <PageLayout
      title="Resources"
      subtitle="Manage your business resources"
      headerActions={headerActions}
      sidebarCollapsed={sidebarCollapsed}
      onSidebarToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      data-oid="4nyqbkq"
    >
      <div className="space-y-5" data-oid=".4wffx8">
        {/* Stats Cards */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5"
          data-oid="sfd49ky"
        >
          <StatsCard
            title="Total Resources"
            value={stats.totalResources}
            icon={Settings}
            iconColor="text-blue-600 dark:text-blue-400"
            data-oid="4qa_bct"
          />

          <StatsCard
            title="Available"
            value={stats.availableResources}
            icon={Package}
            iconColor="text-green-600 dark:text-green-400"
            data-oid="g.q7xvx"
          />

          <StatsCard
            title="In Use"
            value={stats.inUseResources}
            icon={Car}
            iconColor="text-yellow-600 dark:text-yellow-400"
            data-oid="zgkgjem"
          />

          <StatsCard
            title="Maintenance"
            value={stats.maintenanceResources}
            icon={AlertCircle}
            iconColor="text-red-600 dark:text-red-400"
            data-oid="n:fvg0q"
          />

          <StatsCard
            title="Total Value"
            value={formatCurrency(stats.totalValue)}
            icon={Building}
            iconColor="text-purple-600 dark:text-purple-400"
            data-oid="lr92zu_"
          />
        </div>

        {/* Search and Actions */}
        <SearchAndActions
          searchQuery={searchQuery}
          onSearch={handleSearch}
          onRefresh={refreshData}
          placeholder="Search resources..."
          data-oid="bzebftg"
        />

        {/* Resources Table */}
        <DataTable
          title="Resources"
          data={resources}
          columns={columns}
          actions={actions}
          loading={loading}
          emptyIcon={Settings}
          emptyMessage="No resources found"
          searchQuery={searchQuery}
          onClearSearch={() => handleSearch("")}
          data-oid="kklh:zn"
        />
      </div>
    </PageLayout>
  );
}
