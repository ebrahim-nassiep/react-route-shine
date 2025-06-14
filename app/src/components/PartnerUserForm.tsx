import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Save, X } from "lucide-react";
import type { PartnerUser } from "@/types/partnerUser";
import type { Partner } from "@/types/partner";
import { usePartnerUserForm } from "@/hooks/usePartnerUserForm";
import { PARTNER_USER_FORM_CONFIG } from "@/constants/partnerUserFormConfig";
import PageLayout from "@/components/common/PageLayout";
import FormField from "@/components/common/FormField";
import SelectField from "@/components/common/SelectField";

interface PartnerUserFormProps {
  user?: PartnerUser | null;
  partner: Partner;
  onCancel: () => void;
  onSuccess: () => void;
}

export default function PartnerUserForm({
  user,
  partner,
  onCancel,
  onSuccess,
}: PartnerUserFormProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { formData, loading, isEditing, handleInputChange, handleSubmit } =
    usePartnerUserForm({
      user,
      partner,
      onSuccess,
    });

  const headerActions = (
    <Button
      variant="ghost"
      onClick={onCancel}
      className="text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white"
      data-oid="st.5yhy"
    >
      <ArrowLeft className="h-3.5 w-3.5 mr-1.5" data-oid="i6b3s4x" />
      Back to Partner Users
    </Button>
  );

  return (
    <PageLayout
      title={isEditing ? "Edit Partner User" : "Create Partner User"}
      subtitle={`${isEditing ? "Update" : "Add"} user for ${partner.name}`}
      headerActions={headerActions}
      sidebarCollapsed={sidebarCollapsed}
      onSidebarToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      data-oid="t8krb42"
    >
      <form
        onSubmit={handleSubmit}
        className="max-w-4xl mx-auto"
        autoComplete="off"
        data-oid="wewgqwl"
      >
        {/* Partner Information */}
        <Card
          className="bg-white/95 dark:bg-slate-800/50 border-slate-300 dark:border-slate-700 backdrop-blur-sm shadow-lg mb-5"
          data-oid="jrx8.j7"
        >
          <CardHeader
            className="border-b border-slate-200 dark:border-slate-700"
            data-oid="d5rxjld"
          >
            <CardTitle
              className="text-base font-semibold text-slate-900 dark:text-white"
              data-oid="xqd-qg5"
            >
              Partner Information
            </CardTitle>
          </CardHeader>
          <CardContent className="p-5" data-oid="6g7i4v0">
            <div
              className="bg-slate-50 dark:bg-slate-700/50 p-4 rounded-lg"
              data-oid="bk_70::"
            >
              <p
                className="text-slate-900 dark:text-white font-medium"
                data-oid="idchei0"
              >
                {partner.name}
              </p>
              <p
                className="text-sm text-slate-600 dark:text-gray-400"
                data-oid="-v4zrbd"
              >
                {partner.email}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* User Details */}
        <Card
          className="bg-white/95 dark:bg-slate-800/50 border-slate-300 dark:border-slate-700 backdrop-blur-sm shadow-lg"
          data-oid="pdg-.94"
        >
          <CardHeader
            className="border-b border-slate-200 dark:border-slate-700"
            data-oid="qx2esvz"
          >
            <CardTitle
              className="text-base font-semibold text-slate-900 dark:text-white"
              data-oid="g1i:b_i"
            >
              User Details
            </CardTitle>
          </CardHeader>
          <CardContent className="p-5" data-oid="f.mxude">
            <div
              className="grid grid-cols-1 md:grid-cols-2 gap-5"
              data-oid="q06r5yb"
            >
              <FormField
                name="firstName"
                label="First Name"
                type="text"
                value={formData.firstName}
                onChange={handleInputChange}
                required={true}
                placeholder="First Name"
                data-oid="pw4elfr"
              />

              <FormField
                name="lastName"
                label="Last Name"
                type="text"
                value={formData.lastName}
                onChange={handleInputChange}
                required={true}
                placeholder="Last Name"
                data-oid="u2rkd0-"
              />

              <FormField
                name="email"
                label="Email Address"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                required={true}
                placeholder="Email Address"
                data-oid="gxbu.8t"
              />

              <FormField
                name="phone"
                label="Contact Number"
                type="tel"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="Contact Number"
                data-oid="__bejbx"
              />

              <SelectField
                name="role"
                label="Role"
                value={formData.role}
                onChange={handleInputChange}
                options={PARTNER_USER_FORM_CONFIG.fields.role.options}
                placeholder="Select Role"
                data-oid="56h.d0o"
              />

              <SelectField
                name="status"
                label="Status"
                value={formData.status}
                onChange={handleInputChange}
                options={PARTNER_USER_FORM_CONFIG.fields.status.options}
                placeholder="Select Status"
                data-oid="ga-xn8v"
              />
            </div>

            <div
              className="mt-5 bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg"
              data-oid="kkl8yz:"
            >
              <h4
                className="text-sm font-medium text-blue-900 dark:text-blue-300 mb-2"
                data-oid="o:itmwr"
              >
                User Account Status
              </h4>
              <p
                className="text-sm text-blue-700 dark:text-blue-400"
                data-oid="6ihb6qy"
              >
                {formData.status === "ACTIVE" &&
                  "This user account is active and can access the system."}
                {formData.status === "INACTIVE" &&
                  "This user account is inactive and cannot access the system."}
                {formData.status === "PENDING" &&
                  "This user account is pending activation."}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Form Actions */}
        <div
          className="flex items-center justify-end space-x-3 mt-6 pt-5 border-t border-slate-200 dark:border-slate-700"
          data-oid="y9jc1gq"
        >
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            disabled={loading}
            data-oid="ov6unkg"
          >
            <X className="h-3.5 w-3.5 mr-1.5" data-oid="2:hw2oa" />
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white"
            data-oid="inr.fm5"
          >
            <Save className="h-3.5 w-3.5 mr-1.5" data-oid="v8yu_io" />
            {loading ? "Saving..." : isEditing ? "Update User" : "Create User"}
          </Button>
        </div>
      </form>
    </PageLayout>
  );
}
