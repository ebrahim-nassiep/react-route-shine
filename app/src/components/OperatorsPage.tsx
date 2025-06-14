import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Building2,
  Plus,
  Edit,
  Trash2,
  Users,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import type { Operator } from "@/types/operator";
import OperatorForm from "@/components/OperatorForm";
import PageLayout from "@/components/common/PageLayout";
import StatsCard from "@/components/common/StatsCard";
import StatusBadge from "@/components/common/StatusBadge";
import SearchAndActions from "@/components/common/SearchAndActions";
import DataTable, {
  type TableColumn,
  type TableAction,
} from "@/components/common/DataTable";
import { formatDate } from "@/utils/statusUtils";
import { useOperatorsData } from "@/hooks/useOperatorsData";

export default function OperatorsPage() {
  const {
    operators,
    stats,
    loading,
    searchQuery,
    handleSearch,
    handleDeleteOperator,
    refreshData,
    loadOperators,
    loadStats,
  } = useOperatorsData();

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingOperator, setEditingOperator] = useState<Operator | null>(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleOperatorCreated = () => {
    setShowCreateForm(false);
    loadOperators();
    loadStats();
  };

  const handleOperatorUpdated = () => {
    setEditingOperator(null);
    loadOperators();
    loadStats();
  };

  // Table configuration
  const columns: TableColumn<Operator>[] = [
    {
      key: "operatorName",
      header: "Operator",
      render: (operator) => (
        <div className="flex items-center space-x-3" data-oid="ktlcd_.">
          <div
            className="h-8 w-8 bg-purple-100 dark:bg-purple-600/20 rounded-full flex items-center justify-center"
            data-oid="ikqd5n2"
          >
            <Building2
              className="h-4 w-4 text-purple-600 dark:text-purple-400"
              data-oid="4u8ew2o"
            />
          </div>
          <div data-oid="tu-0z66">
            <div
              className="font-medium text-slate-900 dark:text-white"
              data-oid="j5yu._-"
            >
              {operator.operatorName}
            </div>
            {operator.contactPerson && (
              <div
                className="text-sm text-slate-600 dark:text-gray-400"
                data-oid="rfc::iz"
              >
                Contact: {operator.contactPerson}
              </div>
            )}
          </div>
        </div>
      ),
    },
    {
      key: "email",
      header: "Email",
      render: (operator) => (
        <div className="flex items-center space-x-2" data-oid="r.s018k">
          <Mail className="h-4 w-4 text-slate-400" data-oid="20b.1k2" />
          <span
            className="text-sm text-slate-600 dark:text-gray-400"
            data-oid="_341jdl"
          >
            {operator.email}
          </span>
        </div>
      ),
    },
    {
      key: "contactNumber",
      header: "Contact Number",
      render: (operator) => (
        <div className="flex items-center space-x-2" data-oid="r3h738x">
          <Phone className="h-4 w-4 text-slate-400" data-oid="fu8ns6e" />
          <span
            className="text-sm text-slate-600 dark:text-gray-400"
            data-oid="59bjsgz"
          >
            {operator.contactNumber || "N/A"}
          </span>
        </div>
      ),
    },
    {
      key: "location",
      header: "Location",
      render: (operator) => (
        <div className="flex items-center space-x-2" data-oid="f6rr8ix">
          <MapPin className="h-4 w-4 text-slate-400" data-oid="24a21cq" />
          <span
            className="text-sm text-slate-600 dark:text-gray-400"
            data-oid="9mr:6:e"
          >
            {operator.city && operator.country
              ? `${operator.city}, ${operator.country}`
              : operator.country || operator.city || "N/A"}
          </span>
        </div>
      ),
    },
    {
      key: "citiesOfOperation",
      header: "Cities of Operation",
      render: (operator) => (
        <div
          className="text-sm text-slate-600 dark:text-gray-400"
          data-oid="_:pkvzr"
        >
          {operator.citiesOfOperation.length > 0 ? (
            <span data-oid=":6x:-:v">
              {operator.citiesOfOperation.slice(0, 2).join(", ")}
              {operator.citiesOfOperation.length > 2 &&
                ` +${operator.citiesOfOperation.length - 2} more`}
            </span>
          ) : (
            "N/A"
          )}
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (operator) => (
        <StatusBadge status={operator.status} data-oid="228x0j4" />
      ),
    },
    {
      key: "createdAt",
      header: "Created At",
      render: (operator) => (
        <div
          className="text-sm text-slate-600 dark:text-gray-400"
          data-oid="i.xlevd"
        >
          {formatDate(operator.createdAt)}
        </div>
      ),
    },
  ];

  const actions: TableAction<Operator>[] = [
    {
      icon: Edit,
      label: "Edit Operator",
      onClick: (operator) => setEditingOperator(operator),
      variant: "edit",
    },
    {
      icon: Trash2,
      label: "Delete Operator",
      onClick: (operator) => handleDeleteOperator(operator.id),
      variant: "delete",
    },
  ];

  if (showCreateForm) {
    return (
      <OperatorForm
        onSuccess={handleOperatorCreated}
        onCancel={() => setShowCreateForm(false)}
        data-oid="of-7vi0"
      />
    );
  }

  if (editingOperator) {
    return (
      <OperatorForm
        operator={editingOperator}
        onSuccess={handleOperatorUpdated}
        onCancel={() => setEditingOperator(null)}
        data-oid="hjtw5-_"
      />
    );
  }

  const headerActions = (
    <Button
      onClick={() => setShowCreateForm(true)}
      className="bg-blue-600 hover:bg-blue-700 text-white"
      data-oid="ozzxixa"
    >
      <Plus className="h-3.5 w-3.5 mr-1.5" data-oid="utn5:d:" />
      Add Operator
    </Button>
  );

  return (
    <PageLayout
      title="Operators"
      subtitle="Manage tour operators"
      headerActions={headerActions}
      sidebarCollapsed={sidebarCollapsed}
      onSidebarToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      data-oid="yk6--ki"
    >
      <div className="space-y-5" data-oid="6rx6y-:">
        {/* Stats Cards */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
          data-oid="d6-nxxp"
        >
          <StatsCard
            title="Total Operators"
            value={stats.totalOperators}
            icon={Building2}
            iconColor="text-purple-600 dark:text-purple-400"
            data-oid="h-i6m-g"
          />

          <StatsCard
            title="Active Operators"
            value={stats.activeOperators}
            icon={Users}
            iconColor="text-green-600 dark:text-green-400"
            data-oid="6bcy903"
          />

          <StatsCard
            title="Inactive Operators"
            value={stats.inactiveOperators}
            icon={Users}
            iconColor="text-red-600 dark:text-red-400"
            data-oid="hg6605o"
          />

          <StatsCard
            title="New This Month"
            value={stats.newOperatorsThisMonth}
            icon={Plus}
            iconColor="text-blue-600 dark:text-blue-400"
            data-oid="xg2yn37"
          />
        </div>

        {/* Search and Actions */}
        <SearchAndActions
          searchQuery={searchQuery}
          onSearch={handleSearch}
          onRefresh={refreshData}
          placeholder="Search operators..."
          data-oid="0epesrw"
        />

        {/* Operators Table */}
        <DataTable
          title="Operators"
          data={operators}
          columns={columns}
          actions={actions}
          loading={loading}
          emptyIcon={Building2}
          emptyMessage="No operators found"
          searchQuery={searchQuery}
          onClearSearch={() => handleSearch("")}
          data-oid="5q6y3pn"
        />
      </div>
    </PageLayout>
  );
}
