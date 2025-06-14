import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Building,
  Plus,
  Edit,
  Trash2,
  Users,
  Globe,
  Phone,
  Mail,
  UserPlus,
} from "lucide-react";
import type { Partner } from "@/types/partner";
import PartnerForm from "@/components/PartnerForm";
import PartnerUsersPage from "./PartnerUsersPage";
import PageLayout from "@/components/common/PageLayout";
import StatsCard from "@/components/common/StatsCard";
import StatusBadge from "@/components/common/StatusBadge";
import SearchAndActions from "@/components/common/SearchAndActions";
import DataTable, {
  type TableColumn,
  type TableAction,
} from "@/components/common/DataTable";
import { formatDate, getSectorBadgeClasses } from "@/utils/statusUtils";
import { usePartnersData } from "@/hooks/usePartnersData";

export default function PartnersPage() {
  const {
    partners,
    stats,
    loading,
    searchQuery,
    handleSearch,
    handleDeletePartner,
    refreshData,
    loadPartners,
    loadStats,
  } = usePartnersData();

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingPartner, setEditingPartner] = useState<Partner | null>(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [selectedPartnerId, setSelectedPartnerId] = useState<string | null>(
    null,
  );

  const handlePartnerCreated = () => {
    setShowCreateForm(false);
    loadPartners();
    loadStats();
  };

  const handlePartnerUpdated = () => {
    setEditingPartner(null);
    loadPartners();
    loadStats();
  };

  const handleManageUsers = (partnerId: string) => {
    setSelectedPartnerId(partnerId);
  };

  // Table configuration
  const columns: TableColumn<Partner>[] = [
    {
      key: "name",
      header: "Name",
      render: (partner) => (
        <div className="flex items-center space-x-3" data-oid="mbhp8i1">
          <div
            className="h-8 w-8 bg-blue-100 dark:bg-blue-600/20 rounded-full flex items-center justify-center"
            data-oid="ave6c2e"
          >
            <Building
              className="h-4 w-4 text-blue-600 dark:text-blue-400"
              data-oid="m:k9zll"
            />
          </div>
          <div data-oid="mvwhhft">
            <div
              className="font-medium text-slate-900 dark:text-white"
              data-oid="b.qutcn"
            >
              {partner.name}
            </div>
            {partner.contactPerson && (
              <div
                className="text-sm text-slate-600 dark:text-gray-400"
                data-oid="wq0dw_l"
              >
                Contact: {partner.contactPerson}
              </div>
            )}
          </div>
        </div>
      ),
    },
    {
      key: "email",
      header: "Email",
      render: (partner) => (
        <div className="flex items-center space-x-2" data-oid="vs-i.cn">
          <Mail className="h-4 w-4 text-slate-400" data-oid="k6i6fd4" />
          <span
            className="text-sm text-slate-600 dark:text-gray-400"
            data-oid="0iqdza6"
          >
            {partner.email}
          </span>
        </div>
      ),
    },
    {
      key: "phone",
      header: "Contact Number",
      render: (partner) => (
        <div className="flex items-center space-x-2" data-oid="ywzk4mp">
          <Phone className="h-4 w-4 text-slate-400" data-oid="kyern9s" />
          <span
            className="text-sm text-slate-600 dark:text-gray-400"
            data-oid="gnwevr0"
          >
            {partner.phone || "N/A"}
          </span>
        </div>
      ),
    },
    {
      key: "sector",
      header: "Sector",
      render: (partner) => (
        <span
          className={getSectorBadgeClasses(
            (partner as any).sector || "General",
          )}
          data-oid="s0hqdn0"
        >
          {(partner as any).sector || "General"}
        </span>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (partner) => (
        <StatusBadge status={partner.status} data-oid="08087m3" />
      ),
    },
    {
      key: "createdAt",
      header: "Created At",
      render: (partner) => (
        <div
          className="text-sm text-slate-600 dark:text-gray-400"
          data-oid="3jot7vl"
        >
          {formatDate(partner.createdAt)}
        </div>
      ),
    },
  ];

  const actions: TableAction<Partner>[] = [
    {
      icon: Globe,
      label: "Visit Website",
      onClick: (partner) =>
        partner.website && window.open(partner.website, "_blank"),
      variant: "globe",
    },
    {
      icon: UserPlus,
      label: "Manage Users",
      onClick: (partner) => handleManageUsers(partner.id),
      variant: "userplus",
    },
    {
      icon: Edit,
      label: "Edit Partner",
      onClick: (partner) => setEditingPartner(partner),
      variant: "edit",
    },
    {
      icon: Trash2,
      label: "Delete Partner",
      onClick: (partner) => handleDeletePartner(partner.id),
      variant: "delete",
    },
  ];

  if (showCreateForm) {
    return (
      <PartnerForm
        onSuccess={handlePartnerCreated}
        onCancel={() => setShowCreateForm(false)}
        data-oid="kqm_ae."
      />
    );
  }

  if (editingPartner) {
    return (
      <PartnerForm
        partner={editingPartner}
        onSuccess={handlePartnerUpdated}
        onCancel={() => setEditingPartner(null)}
        data-oid="_vj5w7q"
      />
    );
  }

  if (selectedPartnerId) {
    return (
      <PartnerUsersPage
        partnerId={selectedPartnerId}
        onBack={() => setSelectedPartnerId(null)}
        data-oid="ed.ye.w"
      />
    );
  }

  const headerActions = (
    <Button
      onClick={() => setShowCreateForm(true)}
      className="bg-blue-600 hover:bg-blue-700 text-white"
      data-oid="czzaoyv"
    >
      <Plus className="h-3.5 w-3.5 mr-1.5" data-oid="xz4uym1" />
      Add Partner
    </Button>
  );

  return (
    <PageLayout
      title="Partners"
      subtitle="Manage your business partners"
      headerActions={headerActions}
      sidebarCollapsed={sidebarCollapsed}
      onSidebarToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      data-oid=".060v2q"
    >
      <div className="space-y-5" data-oid="vzzyeq6">
        {/* Stats Cards */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
          data-oid="p6kfbo7"
        >
          <StatsCard
            title="Total Partners"
            value={stats.totalPartners}
            icon={Building}
            iconColor="text-blue-600 dark:text-blue-400"
            data-oid="2kx_qzv"
          />

          <StatsCard
            title="Active Partners"
            value={stats.activePartners}
            icon={Users}
            iconColor="text-green-600 dark:text-green-400"
            data-oid="-tw-xhd"
          />

          <StatsCard
            title="Inactive Partners"
            value={stats.inactivePartners}
            icon={Users}
            iconColor="text-red-600 dark:text-red-400"
            data-oid="crgapzc"
          />

          <StatsCard
            title="New This Month"
            value={stats.newPartnersThisMonth}
            icon={Plus}
            iconColor="text-purple-600 dark:text-purple-400"
            data-oid="8wcrplj"
          />
        </div>

        {/* Search and Actions */}
        <SearchAndActions
          searchQuery={searchQuery}
          onSearch={handleSearch}
          onRefresh={refreshData}
          placeholder="Search partners..."
          data-oid="7tz1az."
        />

        {/* Partners Table */}
        <DataTable
          title="Partners"
          data={partners}
          columns={columns}
          actions={actions}
          loading={loading}
          emptyIcon={Building}
          emptyMessage="No partners found"
          searchQuery={searchQuery}
          onClearSearch={() => handleSearch("")}
          data-oid="8u_9xzd"
        />
      </div>
    </PageLayout>
  );
}
