import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Save, X } from "lucide-react";
import type { Resource } from "@/types/resource";
import { useResourceForm } from "@/hooks/useResourceForm";
import { RESOURCE_FORM_CONFIG } from "@/constants/resourceFormConfig";
import PageLayout from "@/components/common/PageLayout";
import FormField from "@/components/common/FormField";
import SelectField from "@/components/common/SelectField";

interface ResourceFormProps {
  resource?: Resource | null;
  onSuccess: () => void;
  onCancel: () => void;
}

export default function ResourceForm({
  resource,
  onSuccess,
  onCancel,
}: ResourceFormProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { formData, loading, isEditing, handleInputChange, handleSubmit } =
    useResourceForm({
      resource,
      onSuccess,
    });

  const headerActions = (
    <Button
      variant="ghost"
      onClick={onCancel}
      className="text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white"
      data-oid=":n749rt"
    >
      <ArrowLeft className="h-3.5 w-3.5 mr-1.5" data-oid="wwb5:kk" />
      Back to Resources
    </Button>
  );

  return (
    <PageLayout
      title={isEditing ? "Edit Resource" : "Create Resource"}
      subtitle={
        isEditing
          ? "Update resource information"
          : "Add a new business resource"
      }
      headerActions={headerActions}
      sidebarCollapsed={sidebarCollapsed}
      onSidebarToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      data-oid="zn6.bz1"
    >
      <form
        onSubmit={handleSubmit}
        className="max-w-4xl mx-auto"
        autoComplete="off"
        data-oid="kp45kvl"
      >
        {/* Basic Information */}
        <Card
          className="bg-white/95 dark:bg-slate-800/50 border-slate-300 dark:border-slate-700 backdrop-blur-sm shadow-lg"
          data-oid="2_41m7c"
        >
          <CardHeader
            className="border-b border-slate-200 dark:border-slate-700"
            data-oid="-uk03yf"
          >
            <CardTitle
              className="text-base font-semibold text-slate-900 dark:text-white"
              data-oid=".wwv:0s"
            >
              Basic Information
            </CardTitle>
          </CardHeader>
          <CardContent className="p-5" data-oid="dstx117">
            <div
              className="grid grid-cols-1 md:grid-cols-2 gap-5"
              data-oid="vwe29u2"
            >
              <FormField
                name="name"
                label="Resource Name"
                type="text"
                value={formData.name}
                onChange={handleInputChange}
                required={true}
                placeholder="Enter resource name"
                data-oid="z9c.jga"
              />

              <SelectField
                name="type"
                label="Resource Type"
                value={formData.type}
                onChange={handleInputChange}
                options={RESOURCE_FORM_CONFIG.fields.type.options}
                required={RESOURCE_FORM_CONFIG.fields.type.required}
                placeholder="Select Type"
                data-oid="1n8:2_6"
              />

              <FormField
                name="location"
                label="Location"
                type="text"
                value={formData.location}
                onChange={handleInputChange}
                placeholder="Enter location"
                data-oid="1oecyfm"
              />

              <FormField
                name="capacity"
                label="Capacity"
                type="number"
                value={formData.capacity}
                onChange={handleInputChange}
                placeholder="Enter capacity"
                data-oid="ac6c_zc"
              />

              {isEditing && (
                <SelectField
                  name="status"
                  label="Status"
                  value={formData.status}
                  onChange={handleInputChange}
                  options={RESOURCE_FORM_CONFIG.fields.status.options}
                  required={RESOURCE_FORM_CONFIG.fields.status.required}
                  placeholder="Select Status"
                  data-oid="hwzckn7"
                />
              )}
            </div>

            <div className="mt-5" data-oid="umij_43">
              <div className="space-y-2" data-oid="p1akh--">
                <label
                  htmlFor="description"
                  className="text-sm font-medium text-slate-700 dark:text-gray-300"
                  data-oid=":bjq35x"
                >
                  Description
                </label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) =>
                    handleInputChange("description", e.target.value)
                  }
                  rows={3}
                  placeholder="Enter resource description"
                  data-oid="4g1r2ko"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Financial Information */}
        <Card
          className="bg-white/95 dark:bg-slate-800/50 border-slate-300 dark:border-slate-700 backdrop-blur-sm shadow-lg mt-5"
          data-oid="xawdjlc"
        >
          <CardHeader
            className="border-b border-slate-200 dark:border-slate-700"
            data-oid="0-m22.9"
          >
            <CardTitle
              className="text-base font-semibold text-slate-900 dark:text-white"
              data-oid="64nctjm"
            >
              Financial Information
            </CardTitle>
          </CardHeader>
          <CardContent className="p-5" data-oid="685:8ji">
            <div
              className="grid grid-cols-1 md:grid-cols-2 gap-5"
              data-oid=":afx0f5"
            >
              <FormField
                name="purchaseDate"
                label="Purchase Date"
                type="date"
                value={formData.purchaseDate}
                onChange={handleInputChange}
                data-oid="h8r8.gh"
              />

              <FormField
                name="purchasePrice"
                label="Purchase Price"
                type="number"
                value={formData.purchasePrice}
                onChange={handleInputChange}
                placeholder="Enter purchase price"
                data-oid="cjqd5fh"
              />

              <FormField
                name="currentValue"
                label="Current Value"
                type="number"
                value={formData.currentValue}
                onChange={handleInputChange}
                placeholder="Enter current value"
                data-oid="n-7c-dg"
              />

              <FormField
                name="assignedTo"
                label="Assigned To"
                type="text"
                value={formData.assignedTo}
                onChange={handleInputChange}
                placeholder="Enter assignment details"
                data-oid="38jlnt7"
              />
            </div>
          </CardContent>
        </Card>

        {/* Maintenance Information */}
        <Card
          className="bg-white/95 dark:bg-slate-800/50 border-slate-300 dark:border-slate-700 backdrop-blur-sm shadow-lg mt-5"
          data-oid="fmwcst5"
        >
          <CardHeader
            className="border-b border-slate-200 dark:border-slate-700"
            data-oid="e7ypczo"
          >
            <CardTitle
              className="text-base font-semibold text-slate-900 dark:text-white"
              data-oid="76h14dl"
            >
              Maintenance Information
            </CardTitle>
          </CardHeader>
          <CardContent className="p-5" data-oid="pr:66gx">
            <div
              className="grid grid-cols-1 md:grid-cols-2 gap-5"
              data-oid="tp:_jyw"
            >
              <FormField
                name="maintenanceSchedule"
                label="Maintenance Schedule"
                type="text"
                value={formData.maintenanceSchedule}
                onChange={handleInputChange}
                placeholder="e.g., Every 6 months"
                data-oid="-6z59ub"
              />

              <FormField
                name="lastMaintenanceDate"
                label="Last Maintenance Date"
                type="date"
                value={formData.lastMaintenanceDate}
                onChange={handleInputChange}
                data-oid=":_ympl9"
              />
            </div>

            <div className="mt-5" data-oid="mmbwtvk">
              <div className="space-y-2" data-oid="ykomp9j">
                <label
                  htmlFor="notes"
                  className="text-sm font-medium text-slate-700 dark:text-gray-300"
                  data-oid="_vqd3:m"
                >
                  Notes
                </label>
                <Textarea
                  id="notes"
                  value={formData.notes}
                  onChange={(e) => handleInputChange("notes", e.target.value)}
                  rows={4}
                  placeholder="Enter any additional notes about this resource"
                  data-oid="x4:hw.0"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Form Actions */}
        <div
          className="flex items-center justify-end space-x-3 mt-6 pt-5 border-t border-slate-200 dark:border-slate-700"
          data-oid="dxcgev4"
        >
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            disabled={loading}
            data-oid="0fn586k"
          >
            <X className="h-3.5 w-3.5 mr-1.5" data-oid=":-mg8dr" />
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white"
            data-oid="jh_v83h"
          >
            <Save className="h-3.5 w-3.5 mr-1.5" data-oid="ic5hdou" />
            {loading
              ? "Saving..."
              : isEditing
                ? "Update Resource"
                : "Create Resource"}
          </Button>
        </div>
      </form>
    </PageLayout>
  );
}
