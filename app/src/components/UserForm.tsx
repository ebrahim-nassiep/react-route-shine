import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Save, X } from "lucide-react";
import type { User } from "@/types/user";
import { useUserForm } from "@/hooks/useUserForm";
import { USER_FORM_CONFIG } from "@/constants/userFormConfig";
import PageLayout from "@/components/common/PageLayout";
import FormField from "@/components/common/FormField";
import SelectField from "@/components/common/SelectField";

interface UserFormProps {
  user?: User | null;
  onSuccess: () => void;
  onCancel: () => void;
}

export default function UserForm({ user, onSuccess, onCancel }: UserFormProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { formData, loading, isEditing, handleInputChange, handleSubmit } =
    useUserForm({
      user,
      onSuccess,
    });

  const headerActions = (
    <Button
      variant="ghost"
      onClick={onCancel}
      className="text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white"
      data-oid="0jgy__x"
    >
      <ArrowLeft className="h-3.5 w-3.5 mr-1.5" data-oid="16rtjq5" />
      Back to Users
    </Button>
  );

  return (
    <PageLayout
      title={isEditing ? "Edit User" : "Create User"}
      subtitle={
        isEditing ? "Update user information" : "Add a new user to the system"
      }
      headerActions={headerActions}
      sidebarCollapsed={sidebarCollapsed}
      onSidebarToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      data-oid="qf-eykk"
    >
      <form
        onSubmit={handleSubmit}
        className="max-w-4xl mx-auto"
        autoComplete="off"
        data-oid="kfg0fqj"
      >
        <Card
          className="bg-white/95 dark:bg-slate-800/50 border-slate-300 dark:border-slate-700 backdrop-blur-sm shadow-lg"
          data-oid="51:qaw-"
        >
          <CardHeader
            className="border-b border-slate-200 dark:border-slate-700"
            data-oid="hqcv:xd"
          >
            <CardTitle
              className="text-base font-semibold text-slate-900 dark:text-white"
              data-oid="66ec57g"
            >
              User Information
            </CardTitle>
          </CardHeader>
          <CardContent className="p-5" data-oid=":vin1xc">
            <div
              className="grid grid-cols-1 md:grid-cols-2 gap-5"
              data-oid="4nua5h6"
            >
              {/* Role */}
              <SelectField
                name="role"
                label="Role"
                value={formData.role}
                onChange={handleInputChange}
                options={USER_FORM_CONFIG.fields.role.options}
                required={USER_FORM_CONFIG.fields.role.required}
                placeholder="Select Role"
                data-oid="yv7l849"
              />

              {/* Email */}
              <FormField
                name="email"
                label="Email address"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                required={true}
                placeholder="Email address"
                data-oid="9f7e_8i"
              />

              {/* Mobile number */}
              <FormField
                name="mobileNumber"
                label="Mobile number"
                type="tel"
                value={formData.mobileNumber}
                onChange={handleInputChange}
                placeholder="Mobile number"
                data-oid="z2j2h29"
              />

              {/* Title */}
              <SelectField
                name="title"
                label="Title"
                value={formData.title}
                onChange={handleInputChange}
                options={USER_FORM_CONFIG.fields.title.options}
                placeholder="Select Title"
                data-oid=":qz0adk"
              />

              {/* First name */}
              <FormField
                name="firstName"
                label="First name"
                type="text"
                value={formData.firstName}
                onChange={handleInputChange}
                required={true}
                placeholder="First name"
                data-oid="axf1_:n"
              />

              {/* Surname */}
              <FormField
                name="lastName"
                label="Surname"
                type="text"
                value={formData.lastName}
                onChange={handleInputChange}
                required={true}
                placeholder="Surname"
                data-oid="j5_wsgl"
              />

              {/* Date of birth */}
              <FormField
                name="dateOfBirth"
                label="Date of birth"
                type="date"
                value={formData.dateOfBirth}
                onChange={handleInputChange}
                data-oid="n1dv3g7"
              />

              {/* Place of birth */}
              <FormField
                name="placeOfBirth"
                label="Place of birth"
                type="text"
                value={formData.placeOfBirth}
                onChange={handleInputChange}
                placeholder="Place of birth"
                data-oid="q.7v7qt"
              />

              {/* Home language */}
              <SelectField
                name="homeLanguage"
                label="Home language"
                value={formData.homeLanguage}
                onChange={handleInputChange}
                options={USER_FORM_CONFIG.fields.homeLanguage.options}
                placeholder="Select Home Language"
                data-oid="z55hhqm"
              />

              {/* ID number */}
              <FormField
                name="idNumber"
                label="ID number"
                type="text"
                value={formData.idNumber}
                onChange={handleInputChange}
                placeholder="ID number"
                data-oid="6ada9k8"
              />

              {/* Passport number */}
              <FormField
                name="passportNumber"
                label="Passport number"
                type="text"
                value={formData.passportNumber}
                onChange={handleInputChange}
                placeholder="Passport number"
                data-oid="mhuht96"
              />

              {/* Tax reference number */}
              <FormField
                name="taxReferenceNumber"
                label="Tax reference number"
                type="text"
                value={formData.taxReferenceNumber}
                onChange={handleInputChange}
                placeholder="Tax reference number"
                data-oid="ygadysg"
              />

              {/* Tax office */}
              <FormField
                name="taxOffice"
                label="Tax office"
                type="text"
                value={formData.taxOffice}
                onChange={handleInputChange}
                placeholder="Tax office"
                data-oid="6_p5ej1"
              />

              {/* Race (EE purposes) */}
              <FormField
                name="race"
                label="Race (EE purposes)"
                type="text"
                value={formData.race}
                onChange={handleInputChange}
                placeholder="Race"
                data-oid="63bcscd"
              />

              {/* Nationality */}
              <SelectField
                name="nationality"
                label="Nationality"
                value={formData.nationality}
                onChange={handleInputChange}
                options={USER_FORM_CONFIG.fields.nationality.options}
                placeholder="Select Nationality"
                data-oid="6e7.lp."
              />

              {/* Password (only for new users) */}
              {!isEditing && (
                <FormField
                  name="password"
                  label="Password"
                  type="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  required={true}
                  placeholder="Password"
                  className="md:col-span-2"
                  data-oid="-lwklwq"
                />
              )}
            </div>

            {/* Form Actions */}
            <div
              className="flex items-center justify-end space-x-3 mt-6 pt-5 border-t border-slate-200 dark:border-slate-700"
              data-oid="grulxj1"
            >
              <Button
                type="button"
                variant="outline"
                onClick={onCancel}
                disabled={loading}
                data-oid="kuui:68"
              >
                <X className="h-3.5 w-3.5 mr-1.5" data-oid="vz16hpy" />
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={loading}
                className="bg-blue-600 hover:bg-blue-700 text-white"
                data-oid="vxx1ta9"
              >
                <Save className="h-3.5 w-3.5 mr-1.5" data-oid="7j5xbn8" />
                {loading
                  ? "Saving..."
                  : isEditing
                    ? "Update User"
                    : "Create User"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </PageLayout>
  );
}
