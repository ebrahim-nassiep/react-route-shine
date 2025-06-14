import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Plus,
  Edit,
  Trash2,
  Users,
  UserCheck,
  Mail,
  Phone,
} from "lucide-react";
import type { Agent } from "@/types/agent";
import AgentForm from "@/components/AgentForm";
import PageLayout from "@/components/common/PageLayout";
import StatsCard from "@/components/common/StatsCard";
import StatusBadge from "@/components/common/StatusBadge";
import SearchAndActions from "@/components/common/SearchAndActions";
import DataTable, {
  type TableColumn,
  type TableAction,
} from "@/components/common/DataTable";
import { formatDate } from "@/utils/statusUtils";
import { useAgentsData } from "@/hooks/useAgentsData";

export default function AgentsPage() {
  const {
    agents,
    stats,
    loading,
    searchQuery,
    handleSearch,
    handleDeleteAgent,
    refreshData,
    loadAgents,
    loadStats,
  } = useAgentsData();

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingAgent, setEditingAgent] = useState<Agent | null>(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleAgentCreated = () => {
    setShowCreateForm(false);
    loadAgents();
    loadStats();
  };

  const handleAgentUpdated = () => {
    setEditingAgent(null);
    loadAgents();
    loadStats();
  };

  // Table configuration
  const columns: TableColumn<Agent>[] = [
    {
      key: "agentName",
      header: "Agent Name",
      render: (agent) => (
        <div
          className="font-medium text-slate-900 dark:text-white"
          data-oid="u6dcz0m"
        >
          {agent.agentName}
        </div>
      ),
    },
    {
      key: "name",
      header: "Name",
      render: (agent) => (
        <div
          className="text-sm text-slate-600 dark:text-gray-400"
          data-oid="hw1zt0b"
        >
          {agent.firstName} {agent.surname}
        </div>
      ),
    },
    {
      key: "email",
      header: "Email",
      render: (agent) => (
        <div className="flex items-center space-x-2" data-oid="lmzmn81">
          <Mail className="h-4 w-4 text-slate-400" data-oid="b-w..xn" />
          <span
            className="text-sm text-slate-600 dark:text-gray-400"
            data-oid="u0-dgq8"
          >
            {agent.email}
          </span>
        </div>
      ),
    },
    {
      key: "contactNumber",
      header: "Contact Number",
      render: (agent) => (
        <div className="flex items-center space-x-2" data-oid="qoio9o0">
          <Phone className="h-4 w-4 text-slate-400" data-oid="6-u98ia" />
          <span
            className="text-sm text-slate-600 dark:text-gray-400"
            data-oid="ekj4oof"
          >
            {agent.contactNumber || "-"}
          </span>
        </div>
      ),
    },
    {
      key: "partner",
      header: "Partner",
      render: (agent) => (
        <span className="text-slate-600 dark:text-gray-400" data-oid="bd41a.3">
          {agent.partnerName || "Unknown Partner"}
        </span>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (agent) => (
        <StatusBadge status={agent.status} data-oid="88jtz-7" />
      ),
    },
    {
      key: "createdAt",
      header: "Created At",
      render: (agent) => (
        <span className="text-slate-600 dark:text-gray-400" data-oid="3giuf5_">
          {formatDate(agent.createdAt)}
        </span>
      ),
    },
  ];

  const actions: TableAction<Agent>[] = [
    {
      icon: Edit,
      label: "Edit Agent",
      onClick: (agent) => setEditingAgent(agent),
      variant: "edit",
    },
    {
      icon: Trash2,
      label: "Delete Agent",
      onClick: (agent) => handleDeleteAgent(agent.id),
      variant: "delete",
    },
  ];

  if (showCreateForm) {
    return (
      <AgentForm
        onSuccess={handleAgentCreated}
        onCancel={() => setShowCreateForm(false)}
        data-oid="1t9c:9e"
      />
    );
  }
  if (editingAgent) {
    return (
      <AgentForm
        agent={editingAgent}
        onSuccess={handleAgentUpdated}
        onCancel={() => setEditingAgent(null)}
        data-oid="6mf:iy."
      />
    );
  }

  const headerActions = (
    <Button
      onClick={() => setShowCreateForm(true)}
      className="bg-blue-600 hover:bg-blue-700 text-white"
      data-oid="s.6w12x"
    >
      <Plus className="h-4 w-4 mr-2" data-oid="h_uq0cr" />
      Add Agent
    </Button>
  );

  return (
    <PageLayout
      title="Agents"
      subtitle="Manage your agents"
      headerActions={headerActions}
      sidebarCollapsed={sidebarCollapsed}
      onSidebarToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      data-oid="olij9zk"
    >
      <div className="space-y-5" data-oid=".tzezgw">
        {/* Stats Cards */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
          data-oid="g:yml-j"
        >
          <StatsCard
            title="Total Agents"
            value={stats.totalAgents}
            icon={Users}
            iconColor="text-blue-600 dark:text-blue-400"
            data-oid="6c_ev7i"
          />

          <StatsCard
            title="Active Agents"
            value={stats.activeAgents}
            icon={UserCheck}
            iconColor="text-green-600 dark:text-green-400"
            data-oid="zn.7k.-"
          />

          <StatsCard
            title="Inactive Agents"
            value={stats.inactiveAgents}
            icon={Users}
            iconColor="text-red-600 dark:text-red-400"
            data-oid="t2kjqgn"
          />

          <StatsCard
            title="New This Month"
            value={stats.newAgentsThisMonth}
            icon={Plus}
            iconColor="text-purple-600 dark:text-purple-400"
            data-oid="oyt5ki6"
          />
        </div>

        {/* Search and Actions */}
        <SearchAndActions
          searchQuery={searchQuery}
          onSearch={handleSearch}
          onRefresh={refreshData}
          placeholder="Search agents..."
          data-oid="uuvda9t"
        />

        {/* Agents Table */}
        <DataTable
          title="Agents"
          data={agents}
          columns={columns}
          actions={actions}
          loading={loading}
          emptyIcon={UserCheck}
          emptyMessage="No agents found"
          searchQuery={searchQuery}
          onClearSearch={() => handleSearch("")}
          data-oid="k__q59t"
        />
      </div>
    </PageLayout>
  );
}
