import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Save, X } from "lucide-react";
import type { Partner } from "@/types/partner";
import { usePartnerForm } from "@/hooks/usePartnerForm";
import { PARTNER_FORM_CONFIG } from "@/constants/partnerFormConfig";
import PageLayout from "@/components/common/PageLayout";
import FormField from "@/components/common/FormField";
import SelectField from "@/components/common/SelectField";

interface PartnerFormProps {
  partner?: Partner | null;
  onSuccess: () => void;
  onCancel: () => void;
}

export default function PartnerForm({
  partner,
  onSuccess,
  onCancel,
}: PartnerFormProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { formData, loading, isEditing, handleInputChange, handleSubmit } =
    usePartnerForm({
      partner,
      onSuccess,
    });

  const headerActions = (
    <Button
      variant="ghost"
      onClick={onCancel}
      className="text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white"
      data-oid="aqlmyuc"
    >
      <ArrowLeft className="h-3.5 w-3.5 mr-1.5" data-oid="7z9vd86" />
      Back to Partners
    </Button>
  );

  return (
    <PageLayout
      title={isEditing ? "Edit Partner" : "Create Partner"}
      subtitle={
        isEditing ? "Update partner information" : "Add a new business partner"
      }
      headerActions={headerActions}
      sidebarCollapsed={sidebarCollapsed}
      onSidebarToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      data-oid="60w1u7q"
    >
      <form
        onSubmit={handleSubmit}
        className="max-w-4xl mx-auto"
        autoComplete="off"
        data-oid="83cgov2"
      >
        {/* Basic Information */}
        <Card
          className="bg-white/95 dark:bg-slate-800/50 border-slate-300 dark:border-slate-700 backdrop-blur-sm shadow-lg"
          data-oid="xd6bun4"
        >
          <CardHeader
            className="border-b border-slate-200 dark:border-slate-700"
            data-oid="3pkjhwb"
          >
            <CardTitle
              className="text-base font-semibold text-slate-900 dark:text-white"
              data-oid="ayqa7s3"
            >
              Basic Information
            </CardTitle>
          </CardHeader>
          <CardContent className="p-5" data-oid="4z_p.0u">
            <div
              className="grid grid-cols-1 md:grid-cols-2 gap-5"
              data-oid="2vrg5ss"
            >
              <FormField
                name="name"
                label="Partner Name"
                type="text"
                value={formData.name}
                onChange={handleInputChange}
                required={true}
                placeholder="Partner Name"
                data-oid=":ztn0p."
              />

              <FormField
                name="email"
                label="Email Address"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                required={true}
                placeholder="Email Address"
                data-oid="4bubv.i"
              />

              <FormField
                name="phone"
                label="Contact Number"
                type="tel"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="Contact Number"
                data-oid="7wey1g9"
              />

              <FormField
                name="contactPerson"
                label="Contact Person"
                type="text"
                value={formData.contactPerson}
                onChange={handleInputChange}
                placeholder="Contact Person"
                data-oid="7_5z9-9"
              />
            </div>
          </CardContent>
        </Card>

        {/* Partner Details */}
        <Card
          className="bg-white/95 dark:bg-slate-800/50 border-slate-300 dark:border-slate-700 backdrop-blur-sm shadow-lg"
          data-oid=":n3b6nt"
        >
          <CardHeader
            className="border-b border-slate-200 dark:border-slate-700"
            data-oid="-efxf5p"
          >
            <CardTitle
              className="text-base font-semibold text-slate-900 dark:text-white"
              data-oid="812l4c5"
            >
              Partner Details
            </CardTitle>
          </CardHeader>
          <CardContent className="p-5" data-oid="slcjkv:">
            <div
              className="grid grid-cols-1 md:grid-cols-2 gap-5"
              data-oid="old4ade"
            >
              <FormField
                name="partOfGroup"
                label="Part of Group"
                type="text"
                value={formData.partOfGroup}
                onChange={handleInputChange}
                placeholder="Group name if applicable"
                data-oid="8.9ia2k"
              />

              <SelectField
                name="sector"
                label="Sector"
                value={formData.sector}
                onChange={handleInputChange}
                options={PARTNER_FORM_CONFIG.fields.sector.options}
                placeholder="Select Sector"
                data-oid="ye57sdv"
              />

              <FormField
                name="businessRegistrationNumber"
                label="Business Registration Number"
                type="text"
                value={formData.businessRegistrationNumber}
                onChange={handleInputChange}
                placeholder="Business Registration Number"
                data-oid="5:hh8uf"
              />

              <FormField
                name="website"
                label="Website"
                type="url"
                value={formData.website}
                onChange={handleInputChange}
                placeholder="https://example.com"
                data-oid="inlkgif"
              />
            </div>
            <div className="mt-5" data-oid="iajmsk0">
              <div className="space-y-2" data-oid="p6-5i79">
                <label
                  htmlFor="address"
                  className="text-sm font-medium text-slate-700 dark:text-gray-300"
                  data-oid="a6khkx1"
                >
                  Address
                </label>
                <Textarea
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleInputChange("address", e.target.value)}
                  rows={3}
                  placeholder="Business Address"
                  data-oid="jux_mu."
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Financial Details */}
        <Card
          className="bg-white/95 dark:bg-slate-800/50 border-slate-300 dark:border-slate-700 backdrop-blur-sm shadow-lg"
          data-oid="ir49:j3"
        >
          <CardHeader
            className="border-b border-slate-200 dark:border-slate-700"
            data-oid="su66ve2"
          >
            <CardTitle
              className="text-base font-semibold text-slate-900 dark:text-white"
              data-oid="8o9hf:q"
            >
              Financial Details
            </CardTitle>
          </CardHeader>
          <CardContent className="p-5" data-oid="olrtjjb">
            <div
              className="grid grid-cols-1 md:grid-cols-2 gap-5"
              data-oid="..sb4qf"
            >
              <FormField
                name="vatNumber"
                label="VAT Number"
                type="text"
                value={formData.vatNumber}
                onChange={handleInputChange}
                placeholder="VAT Number"
                data-oid="5s1n1pv"
              />

              <FormField
                name="partnerRate"
                label="Partner Rate (%)"
                type="number"
                value={formData.partnerRate}
                onChange={handleInputChange}
                placeholder="Partner Rate"
                data-oid="7x0v55."
              />

              <FormField
                name="accountingNumber"
                label="Accounting Number"
                type="text"
                value={formData.accountingNumber}
                onChange={handleInputChange}
                placeholder="Accounting Number"
                data-oid="zozqssb"
              />

              <FormField
                name="accountUser"
                label="Account User"
                type="text"
                value={formData.accountUser}
                onChange={handleInputChange}
                placeholder="Account User"
                data-oid="h.eukqs"
              />
            </div>

            <div className="mt-5 space-y-4" data-oid="83dten_">
              <div className="space-y-2" data-oid="u4hwm3f">
                <label
                  className="text-sm font-medium text-slate-700 dark:text-gray-300"
                  data-oid="q_f55fb"
                >
                  Payment Type
                </label>
                <div className="flex space-x-4" data-oid="up3wagc">
                  <label
                    className="flex items-center space-x-2"
                    data-oid="35nzm3u"
                  >
                    <input
                      type="radio"
                      name="paymentType"
                      value="PREPAID"
                      checked={formData.paymentType === "PREPAID"}
                      onChange={(e) =>
                        handleInputChange("paymentType", e.target.value)
                      }
                      className="text-blue-600"
                      data-oid="sja2x0r"
                    />

                    <span
                      className="text-slate-700 dark:text-gray-300"
                      data-oid="lv1ep-g"
                    >
                      Prepaid
                    </span>
                  </label>
                  <label
                    className="flex items-center space-x-2"
                    data-oid="gal.3cq"
                  >
                    <input
                      type="radio"
                      name="paymentType"
                      value="ACCOUNT"
                      checked={formData.paymentType === "ACCOUNT"}
                      onChange={(e) =>
                        handleInputChange("paymentType", e.target.value)
                      }
                      className="text-blue-600"
                      data-oid="du5s:88"
                    />

                    <span
                      className="text-slate-700 dark:text-gray-300"
                      data-oid="f9gfn98"
                    >
                      Account
                    </span>
                  </label>
                </div>
              </div>

              <div className="space-y-2" data-oid="yc:5y5g">
                <label
                  className="flex items-center space-x-2"
                  data-oid="i7uf-r5"
                >
                  <input
                    type="checkbox"
                    checked={formData.receiveBookingConfirmation}
                    onChange={(e) =>
                      handleInputChange(
                        "receiveBookingConfirmation",
                        e.target.checked.toString(),
                      )
                    }
                    className="text-blue-600"
                    data-oid="e_egaf-"
                  />

                  <span
                    className="text-slate-700 dark:text-gray-300"
                    data-oid="0_2z594"
                  >
                    Receive Booking Confirmation
                  </span>
                </label>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Form Actions */}
        <div
          className="flex items-center justify-end space-x-3 mt-6 pt-5 border-t border-slate-200 dark:border-slate-700"
          data-oid="run9yfn"
        >
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            disabled={loading}
            data-oid="vjidmfk"
          >
            <X className="h-3.5 w-3.5 mr-1.5" data-oid="kd5uyg4" />
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white"
            data-oid="3tmyq36"
          >
            <Save className="h-3.5 w-3.5 mr-1.5" data-oid="k-1t_3-" />
            {loading
              ? "Saving..."
              : isEditing
                ? "Update Partner"
                : "Create Partner"}
          </Button>
        </div>
      </form>
    </PageLayout>
  );
}
