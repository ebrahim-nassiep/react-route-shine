import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Users, UserPlus, Edit, Trash2, Phone, Mail } from "lucide-react";
import type { User } from "@/types/user";
import UserForm from "./UserForm";
import PageLayout from "@/components/common/PageLayout";
import StatsCard from "@/components/common/StatsCard";
import StatusBadge from "@/components/common/StatusBadge";
import SearchAndActions from "@/components/common/SearchAndActions";
import DataTable, {
  type TableColumn,
  type TableAction,
} from "@/components/common/DataTable";
import { formatDate, getRoleBadgeClasses } from "@/utils/statusUtils";
import { useUsersData } from "@/hooks/useUsersData";

export default function UsersPage() {
  const {
    users,
    stats,
    loading,
    searchQuery,
    handleSearch,
    handleDeleteUser,
    refreshData,
    loadUsers,
    loadStats,
  } = useUsersData();

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleUserCreated = () => {
    setShowCreateForm(false);
    loadUsers();
    loadStats();
  };

  const handleUserUpdated = () => {
    setEditingUser(null);
    loadUsers();
    loadStats();
  };

  // Helper function to get user initials
  const getUserInitials = (user: User): string => {
    if (user.firstName && user.lastName) {
      return user.firstName.charAt(0) + user.lastName.charAt(0);
    }
    return user.email.charAt(0).toUpperCase();
  };

  // Helper function to get user display name
  const getUserDisplayName = (user: User): string => {
    if (user.firstName && user.lastName) {
      return `${user.firstName} ${user.lastName}`;
    }
    return user.email;
  };

  // Table configuration
  const columns: TableColumn<User>[] = [
    {
      key: "name",
      header: "Name",
      render: (user) => (
        <div className="flex items-center space-x-3" data-oid="x48qbt7">
          <div
            className="w-8 h-8 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center"
            data-oid="8_ukkq3"
          >
            <span
              className="text-blue-600 dark:text-blue-400 font-medium text-sm"
              data-oid="wuvzp7i"
            >
              {getUserInitials(user)}
            </span>
          </div>
          <div data-oid="g0a3_xc">
            <div
              className="font-medium text-slate-900 dark:text-white"
              data-oid="ri115fz"
            >
              {getUserDisplayName(user)}
            </div>
          </div>
        </div>
      ),
    },
    {
      key: "email",
      header: "Email",
      render: (user) => (
        <div className="flex items-center space-x-2" data-oid="_:oq6.d">
          <Mail className="h-4 w-4 text-slate-400" data-oid="ui6dan:" />
          <span
            className="text-sm text-slate-600 dark:text-gray-400"
            data-oid="4vf2n.l"
          >
            {user.email}
          </span>
        </div>
      ),
    },
    {
      key: "role",
      header: "Role",
      render: (user) => (
        <span className={getRoleBadgeClasses(user.roles?.[0]?.name || 'User')} data-oid="9fpes7e">
          {user.roles?.[0]?.name || 'User'}
        </span>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (user) => <StatusBadge status={user.status} data-oid="penq56j" />,
    },
    {
      key: "createdAt",
      header: "Created At",
      render: (user) => (
        <div
          className="text-sm text-slate-600 dark:text-gray-400"
          data-oid="4jvxwfo"
        >
          {formatDate(user.createdAt)}
        </div>
      ),
    },
  ];

  const actions: TableAction<User>[] = [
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

  if (showCreateForm) {
    return (
      <UserForm
        onSuccess={handleUserCreated}
        onCancel={() => setShowCreateForm(false)}
        data-oid="6y4.mbf"
      />
    );
  }

  if (editingUser) {
    return (
      <UserForm
        user={editingUser}
        onSuccess={handleUserUpdated}
        onCancel={() => setEditingUser(null)}
        data-oid="b-gzntq"
      />
    );
  }

  const headerActions = (
    <Button
      onClick={() => setShowCreateForm(true)}
      className="bg-blue-600 hover:bg-blue-700 text-white"
      data-oid=":0ftsgf"
    >
      <UserPlus className="h-3.5 w-3.5 mr-1.5" data-oid="0:54bva" />
      Add User
    </Button>
  );

  return (
    <PageLayout
      title="Users"
      subtitle="Manage your users"
      headerActions={headerActions}
      sidebarCollapsed={sidebarCollapsed}
      onSidebarToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      data-oid="e8a__.c"
    >
      <div className="space-y-5" data-oid="3_dye7m">
        {/* Stats Cards */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
          data-oid="gv54z.i"
        >
          <StatsCard
            title="Total Users"
            value={stats.totalUsers}
            icon={Users}
            iconColor="text-blue-600 dark:text-blue-400"
            data-oid="snka-q0"
          />

          <StatsCard
            title="Active Users"
            value={stats.activeUsers}
            icon={Users}
            iconColor="text-green-600 dark:text-green-400"
            data-oid="-ow1gj7"
          />

          <StatsCard
            title="Inactive Users"
            value={stats.inactiveUsers}
            icon={Users}
            iconColor="text-red-600 dark:text-red-400"
            data-oid="qiookuv"
          />

          <StatsCard
            title="New This Month"
            value={stats.newUsersThisMonth}
            icon={UserPlus}
            iconColor="text-purple-600 dark:text-purple-400"
            data-oid="hqmqd-4"
          />
        </div>

        {/* Search and Actions */}
        <SearchAndActions
          searchQuery={searchQuery}
          onSearch={handleSearch}
          onRefresh={refreshData}
          placeholder="Search users..."
          data-oid="rctobwr"
        />

        {/* Users Table */}
        <DataTable
          title="Users"
          data={users}
          columns={columns}
          actions={actions}
          loading={loading}
          emptyIcon={Users}
          emptyMessage="No users found"
          searchQuery={searchQuery}
          onClearSearch={() => handleSearch("")}
          data-oid="c08u:tm"
        />
      </div>
    </PageLayout>
  );
}
