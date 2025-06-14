import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  Plus,
  Edit,
  Trash2,
  Users,
  Mail,
  Phone,
  UserCheck,
  UserX,
  Clock,
} from "lucide-react";
import type { PartnerUser } from "@/types/partnerUser";
import PartnerUserForm from "./PartnerUserForm";
import PageLayout from "@/components/common/PageLayout";
import StatsCard from "@/components/common/StatsCard";
import StatusBadge from "@/components/common/StatusBadge";
import SearchAndActions from "@/components/common/SearchAndActions";
import DataTable, {
  type TableColumn,
  type TableAction,
} from "@/components/common/DataTable";
import { formatDateTime, getRoleBadgeClasses } from "@/utils/statusUtils";
import { usePartnerUsersData } from "@/hooks/usePartnerUsersData";

interface PartnerUsersPageProps {
  partnerId: string;
  onBack: () => void;
}

export default function PartnerUsersPage({
  partnerId,
  onBack,
}: PartnerUsersPageProps) {
  const {
    users,
    partner,
    stats,
    loading,
    searchQuery,
    handleSearch,
    handleDeleteUser,
    refreshData,
    loadPartnerUsers,
    loadStats,
  } = usePartnerUsersData({ partnerId });

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingUser, setEditingUser] = useState<PartnerUser | null>(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleUserCreated = () => {
    setShowCreateForm(false);
    loadPartnerUsers();
    loadStats();
  };

  const handleUserUpdated = () => {
    setEditingUser(null);
    loadPartnerUsers();
    loadStats();
  };

  // Table configuration
  const columns: TableColumn<PartnerUser>[] = [
    {
      key: "name",
      header: "User Name",
      render: (user) => (
        <div className="flex items-center space-x-3" data-oid="0hdmh_a">
          <div
            className="w-8 h-8 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center"
            data-oid=":mcixnj"
          >
            <span
              className="text-blue-600 dark:text-blue-400 font-medium text-sm"
              data-oid="1fq2qcb"
            >
              {user.firstName.charAt(0)}
              {user.lastName.charAt(0)}
            </span>
          </div>
          <div data-oid="v2pwpdq">
            <div
              className="font-medium text-slate-900 dark:text-white"
              data-oid="-dd_fq7"
            >
              {user.firstName} {user.lastName}
            </div>
            {user.phone && (
              <div
                className="text-sm text-slate-500 dark:text-gray-400 flex items-center"
                data-oid="5nbwt5o"
              >
                <Phone className="h-3 w-3 mr-1" data-oid="gh5hw5l" />
                {user.phone}
              </div>
            )}
          </div>
        </div>
      ),
    },
    {
      key: "email",
      header: "Email",
      render: (user) => (
        <div
          className="flex items-center text-slate-600 dark:text-gray-400"
          data-oid="hh9t2pr"
        >
          <Mail className="h-4 w-4 mr-2" data-oid="s48yl28" />
          {user.email}
        </div>
      ),
    },
    {
      key: "role",
      header: "Role",
      render: (user) => (
        <span className={getRoleBadgeClasses(user.role)} data-oid="6-hccb-">
          {user.role}
        </span>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (user) => <StatusBadge status={user.status} data-oid="de27763" />,
    },
    {
      key: "lastLoginAt",
      header: "Last Login",
      render: (user) => (
        <div
          className="text-sm text-slate-600 dark:text-gray-400 flex items-center"
          data-oid="metvg3p"
        >
          <Clock className="h-3 w-3 mr-1" data-oid="6r7u3m8" />
          {formatDateTime(user.lastLoginAt)}
        </div>
      ),
    },
  ];

  const actions: TableAction<PartnerUser>[] = [
    {
      icon: Edit,
      label: "Edit User",
      onClick: (user) => setEditingUser(user),
      variant: "edit",
    },
    {
      icon: Trash2,
      label: "Delete User",
      onClick: (user) => handleDeleteUser(user.id),
      variant: "delete",
    },
  ];

  // Handle form navigation like UsersPage
  if (showCreateForm) {
    return (
      <PartnerUserForm
        partner={partner!}
        onSuccess={handleUserCreated}
        onCancel={() => setShowCreateForm(false)}
        data-oid="h-:d6._"
      />
    );
  }

  if (editingUser) {
    return (
      <PartnerUserForm
        user={editingUser}
        partner={partner!}
        onSuccess={handleUserUpdated}
        onCancel={() => setEditingUser(null)}
        data-oid="xj90a5j"
      />
    );
  }

  const headerActions = (
    <>
      <Button
        variant="ghost"
        onClick={onBack}
        className="text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white"
        data-oid="2w3oshf"
      >
        <ArrowLeft className="h-3.5 w-3.5 mr-1.5" data-oid="p679p_p" />
        Back to Partners
      </Button>
      <Button
        onClick={() => setShowCreateForm(true)}
        className="bg-blue-600 hover:bg-blue-700 text-white"
        data-oid="huz8dh_"
      >
        <Plus className="h-3.5 w-3.5 mr-1.5" data-oid="opy5z0:" />
        Add Partner User
      </Button>
    </>
  );

  return (
    <PageLayout
      title="Partner Users"
      subtitle={`Manage users for ${partner?.name || "Partner"}`}
      headerActions={headerActions}
      sidebarCollapsed={sidebarCollapsed}
      onSidebarToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      data-oid="frc4z7n"
    >
      <div className="space-y-5" data-oid="v1ovn2l">
        {/* Stats Cards */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
          data-oid="vq0g8:y"
        >
          <StatsCard
            title="Total Users"
            value={stats.totalUsers}
            icon={Users}
            iconColor="text-blue-600 dark:text-blue-400"
            data-oid="0xercja"
          />

          <StatsCard
            title="Active Users"
            value={stats.activeUsers}
            icon={UserCheck}
            iconColor="text-green-600 dark:text-green-400"
            data-oid="rv98mls"
          />

          <StatsCard
            title="Inactive Users"
            value={stats.inactiveUsers}
            icon={UserX}
            iconColor="text-red-600 dark:text-red-400"
            data-oid="htlilgz"
          />

          <StatsCard
            title="New This Month"
            value={stats.newUsersThisMonth}
            icon={Plus}
            iconColor="text-purple-600 dark:text-purple-400"
            data-oid="6oiuhcw"
          />
        </div>

        {/* Search and Actions */}
        <SearchAndActions
          searchQuery={searchQuery}
          onSearch={handleSearch}
          onRefresh={refreshData}
          placeholder="Search users..."
          data-oid="ri52a1d"
        />

        {/* Users Table */}
        <DataTable
          title="Partner Users"
          data={users}
          columns={columns}
          actions={actions}
          loading={loading}
          emptyIcon={Users}
          emptyMessage="No users found"
          searchQuery={searchQuery}
          onClearSearch={() => handleSearch("")}
          data-oid="bk9qi.l"
        />
      </div>
    </PageLayout>
  );
}
