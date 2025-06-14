import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Save, X } from "lucide-react";
import type { Agent } from "@/types/agent";
import { useAgentForm } from "@/hooks/useAgentForm";
import { AGENT_FORM_CONFIG } from "@/constants/agentFormConfig";
import PageLayout from "@/components/common/PageLayout";
import FormField from "@/components/common/FormField";
import SelectField from "@/components/common/SelectField";

interface AgentFormProps {
  agent?: Agent | null;
  onSuccess: () => void;
  onCancel: () => void;
}

export default function AgentForm({
  agent,
  onSuccess,
  onCancel,
}: AgentFormProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const {
    formData,
    partners,
    loading,
    loadingPartners,
    isEditing,
    handleInputChange,
    handleSubmit,
  } = useAgentForm({
    agent,
    onSuccess,
  });

  const headerActions = (
    <Button
      variant="ghost"
      onClick={onCancel}
      className="text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white"
      data-oid=":25.06s"
    >
      <ArrowLeft className="h-3.5 w-3.5 mr-1.5" data-oid="yjovdh_" />
      Back to Agents
    </Button>
  );

  return (
    <PageLayout
      title={isEditing ? "Edit Agent" : "Create Agent"}
      subtitle={
        isEditing ? "Update agent information" : "Add a new agent to the system"
      }
      headerActions={headerActions}
      sidebarCollapsed={sidebarCollapsed}
      onSidebarToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      data-oid="he9.6ds"
    >
      <div className="p-6" data-oid="fgmu0li">
        <Card
          className="max-w-2xl mx-auto bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border-slate-200 dark:border-slate-700"
          data-oid="p._hyxx"
        >
          <CardHeader data-oid="6gyoei4">
            <CardTitle
              className="text-slate-900 dark:text-white"
              data-oid="hrw90l3"
            >
              Agent Information
            </CardTitle>
          </CardHeader>
          <CardContent data-oid="yd.pq5c">
            <form
              onSubmit={handleSubmit}
              className="space-y-6"
              data-oid="raju1oj"
            >
              <div
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
                data-oid="y_j662-"
              >
                {/* Agent Name */}
                <FormField
                  name="agentName"
                  label="Agent Name"
                  type="text"
                  value={formData.agentName}
                  onChange={handleInputChange}
                  required={true}
                  placeholder="Agent Name"
                  data-oid="h2vzl.h"
                />

                {/* Partner */}
                <SelectField
                  name="partnerId"
                  label="Partner"
                  value={formData.partnerId}
                  onChange={handleInputChange}
                  options={partners.map((p) => ({
                    value: p.id,
                    label: p.name,
                  }))}
                  required={true}
                  placeholder={
                    loadingPartners ? "Loading partners..." : "Select Partner"
                  }
                  data-oid="m7xtoj7"
                />
              </div>

              <div
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
                data-oid="nv10k.g"
              >
                {/* First Name */}
                <FormField
                  name="firstName"
                  label="First name"
                  type="text"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  required={true}
                  placeholder="First name"
                  data-oid="8ayejjv"
                />

                {/* Surname */}
                <FormField
                  name="surname"
                  label="Surname"
                  type="text"
                  value={formData.surname}
                  onChange={handleInputChange}
                  required={true}
                  placeholder="Surname"
                  data-oid="b3:4tkk"
                />
              </div>

              {/* Email */}
              <FormField
                name="email"
                label="Email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                required={true}
                placeholder="Email"
                data-oid="e_tbw0j"
              />

              <div
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
                data-oid="5hzw7y-"
              >
                {/* Contact Number */}
                <FormField
                  name="contactNumber"
                  label="Contact Number"
                  type="tel"
                  value={formData.contactNumber}
                  onChange={handleInputChange}
                  placeholder="Contact Number"
                  data-oid="v_w5b_3"
                />

                {/* Status */}
                <SelectField
                  name="status"
                  label="Status"
                  value={formData.status}
                  onChange={handleInputChange}
                  options={AGENT_FORM_CONFIG.fields.status.options}
                  placeholder="Select Status"
                  data-oid=":ra7zo9"
                />
              </div>

              <div
                className="flex justify-end space-x-4 pt-4"
                data-oid="k.a9kbz"
              >
                <Button
                  type="button"
                  variant="outline"
                  onClick={onCancel}
                  className="border-slate-200 dark:border-slate-600 text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white"
                  data-oid="vvaro7u"
                >
                  <X className="h-3.5 w-3.5 mr-1.5" data-oid="_jl-.v-" />
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={loading}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                  data-oid=".7xbziq"
                >
                  {loading ? (
                    <div
                      className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"
                      data-oid="l8b-_51"
                    ></div>
                  ) : (
                    <Save className="h-4 w-4 mr-2" data-oid="u2rbe6d" />
                  )}
                  {isEditing ? "Update Agent" : "Create Agent"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  );
}
