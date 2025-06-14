import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Save, X } from "lucide-react";
import type { Operator } from "@/types/operator";
import { useOperatorForm } from "@/hooks/useOperatorForm";
import { OPERATOR_FORM_CONFIG } from "@/constants/operatorFormConfig";
import PageLayout from "@/components/common/PageLayout";
import FormField from "@/components/common/FormField";
import SelectField from "@/components/common/SelectField";
import MultiSelectField from "@/components/common/MultiSelectField";

interface OperatorFormProps {
  operator?: Operator | null;
  onSuccess: () => void;
  onCancel: () => void;
}

export default function OperatorForm({
  operator,
  onSuccess,
  onCancel,
}: OperatorFormProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { formData, loading, isEditing, handleInputChange, handleSubmit } =
    useOperatorForm({
      operator,
      onSuccess,
    });

  const headerActions = (
    <Button
      variant="ghost"
      onClick={onCancel}
      className="text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white"
      data-oid=":o:4j60"
    >
      <ArrowLeft className="h-3.5 w-3.5 mr-1.5" data-oid="1bw67az" />
      Back to Operators
    </Button>
  );

  return (
    <PageLayout
      title={isEditing ? "Edit Operator" : "Create Operator"}
      subtitle={
        isEditing ? "Update operator information" : "Add a new tour operator"
      }
      headerActions={headerActions}
      sidebarCollapsed={sidebarCollapsed}
      onSidebarToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      data-oid="lvnm6sf"
    >
      <form
        onSubmit={handleSubmit}
        className="max-w-4xl mx-auto"
        autoComplete="off"
        data-oid="ss44_yz"
      >
        {/* Basic Details */}
        <Card
          className="bg-white/95 dark:bg-slate-800/50 border-slate-300 dark:border-slate-700 backdrop-blur-sm shadow-lg"
          data-oid="dyc5l-v"
        >
          <CardHeader
            className="border-b border-slate-200 dark:border-slate-700"
            data-oid="mztnuz0"
          >
            <CardTitle
              className="text-base font-semibold text-slate-900 dark:text-white"
              data-oid="25hxakp"
            >
              Basic Details
            </CardTitle>
          </CardHeader>
          <CardContent className="p-5" data-oid="xc.linz">
            <div
              className="grid grid-cols-1 md:grid-cols-2 gap-5"
              data-oid="t_e8t7z"
            >
              <FormField
                name="operatorName"
                label="Operator Name"
                type="text"
                value={formData.operatorName}
                onChange={handleInputChange}
                required={true}
                placeholder="Operator Name"
                data-oid="evs_a0t"
              />

              <FormField
                name="email"
                label="Email Address"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                required={true}
                placeholder="Email Address"
                data-oid="i3pbqi_"
              />

              <FormField
                name="contactNumber"
                label="Contact Number"
                type="tel"
                value={formData.contactNumber}
                onChange={handleInputChange}
                placeholder="Contact Number"
                data-oid="caemmix"
              />

              <FormField
                name="contactPerson"
                label="Contact Person"
                type="text"
                value={formData.contactPerson}
                onChange={handleInputChange}
                placeholder="Contact Person"
                data-oid="1atzh99"
              />
            </div>
          </CardContent>
        </Card>

        {/* Address Information */}
        <Card
          className="bg-white/95 dark:bg-slate-800/50 border-slate-300 dark:border-slate-700 backdrop-blur-sm shadow-lg"
          data-oid="yky536y"
        >
          <CardHeader
            className="border-b border-slate-200 dark:border-slate-700"
            data-oid="0r13ek5"
          >
            <CardTitle
              className="text-base font-semibold text-slate-900 dark:text-white"
              data-oid="40zhp9p"
            >
              Address Information
            </CardTitle>
          </CardHeader>
          <CardContent className="p-5" data-oid="9q8tk.x">
            <div
              className="grid grid-cols-1 md:grid-cols-2 gap-5"
              data-oid="fupm-9k"
            >
              <SelectField
                name="country"
                label="Country"
                value={formData.country}
                onChange={handleInputChange}
                options={OPERATOR_FORM_CONFIG.fields.country.options}
                placeholder="Select Country"
                data-oid="4n1wf-8"
              />

              <SelectField
                name="city"
                label="City"
                value={formData.city}
                onChange={handleInputChange}
                options={OPERATOR_FORM_CONFIG.fields.city.options}
                placeholder="Select City"
                data-oid="q5jx1v0"
              />
            </div>
            <div
              className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5"
              data-oid="s9wt-pf"
            >
              <div className="space-y-2" data-oid="f62dwtr">
                <label
                  className="text-sm font-medium text-slate-700 dark:text-gray-300"
                  data-oid="-mc:97h"
                >
                  Postal Address
                </label>
                <Textarea
                  value={formData.postalAddress}
                  onChange={(e) =>
                    handleInputChange("postalAddress", e.target.value)
                  }
                  placeholder="Postal Address"
                  className="min-h-[80px]"
                  data-oid="xkqti07"
                />
              </div>
              <div className="space-y-2" data-oid="2od20i_">
                <label
                  className="text-sm font-medium text-slate-700 dark:text-gray-300"
                  data-oid="ttwqnfx"
                >
                  Office Address
                </label>
                <Textarea
                  value={formData.officeAddress}
                  onChange={(e) =>
                    handleInputChange("officeAddress", e.target.value)
                  }
                  placeholder="Office Address"
                  className="min-h-[80px]"
                  data-oid="wkri:8e"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Financial Details */}
        <Card
          className="bg-white/95 dark:bg-slate-800/50 border-slate-300 dark:border-slate-700 backdrop-blur-sm shadow-lg"
          data-oid="cnz954f"
        >
          <CardHeader
            className="border-b border-slate-200 dark:border-slate-700"
            data-oid="_kv89a1"
          >
            <CardTitle
              className="text-base font-semibold text-slate-900 dark:text-white"
              data-oid="7:onfe8"
            >
              Financial Details
            </CardTitle>
          </CardHeader>
          <CardContent className="p-5" data-oid="ctccbhr">
            <div
              className="grid grid-cols-1 md:grid-cols-2 gap-5"
              data-oid="tmpyhgk"
            >
              <FormField
                name="vatNumber"
                label="VAT Number"
                type="text"
                value={formData.vatNumber}
                onChange={handleInputChange}
                placeholder="VAT Number"
                data-oid=":xg.4uz"
              />

              <FormField
                name="accountUser"
                label="Account User"
                type="text"
                value={formData.accountUser}
                onChange={handleInputChange}
                placeholder="Account User"
                data-oid="ja3eli9"
              />
            </div>

            {/* Payment Type */}
            <div className="mt-5" data-oid="wv5r6yh">
              <label
                className="text-sm font-medium text-slate-700 dark:text-gray-300 mb-3 block"
                data-oid="_.2un9i"
              >
                Payment Type
              </label>
              <div className="flex gap-6" data-oid=":t5sui-">
                {OPERATOR_FORM_CONFIG.fields.paymentType.options.map(
                  (option) => (
                    <label
                      key={option.value}
                      className="flex items-center space-x-2 cursor-pointer"
                      data-oid="ar35nd7"
                    >
                      <input
                        type="radio"
                        name="paymentType"
                        value={option.value}
                        checked={formData.paymentType === option.value}
                        onChange={(e) =>
                          handleInputChange("paymentType", e.target.value)
                        }
                        className="text-blue-600 focus:ring-blue-500"
                        data-oid="xpr6ysk"
                      />

                      <span
                        className="text-sm text-slate-700 dark:text-gray-300"
                        data-oid="s0hj.ru"
                      >
                        {option.label}
                      </span>
                    </label>
                  ),
                )}
              </div>
            </div>

            {/* Receive Booking Confirmation */}
            <div className="mt-5" data-oid="k5u2fxs">
              <label
                className="flex items-center space-x-2 cursor-pointer"
                data-oid="bds:17r"
              >
                <input
                  type="checkbox"
                  checked={formData.receiveBookingConfirmation}
                  onChange={(e) =>
                    handleInputChange(
                      "receiveBookingConfirmation",
                      e.target.checked,
                    )
                  }
                  className="text-blue-600 focus:ring-blue-500 rounded"
                  data-oid=":slr:sp"
                />

                <span
                  className="text-sm text-slate-700 dark:text-gray-300"
                  data-oid=":xab8pc"
                >
                  Receive Booking Confirmation
                </span>
              </label>
            </div>
          </CardContent>
        </Card>

        {/* Cities of Operation */}
        <Card
          className="bg-white/95 dark:bg-slate-800/50 border-slate-300 dark:border-slate-700 backdrop-blur-sm shadow-lg"
          data-oid="wl6lsfj"
        >
          <CardHeader
            className="border-b border-slate-200 dark:border-slate-700"
            data-oid="u378r6_"
          >
            <CardTitle
              className="text-base font-semibold text-slate-900 dark:text-white"
              data-oid="-p0dn4-"
            >
              Cities of Operation
            </CardTitle>
          </CardHeader>
          <CardContent className="p-5" data-oid="nrf:wd5">
            <MultiSelectField
              name="citiesOfOperation"
              label="Cities of Operation"
              value={formData.citiesOfOperation}
              onChange={handleInputChange}
              options={OPERATOR_FORM_CONFIG.fields.citiesOfOperation.options}
              placeholder="Select cities where you operate"
              data-oid="t7ma_l9"
            />
          </CardContent>
        </Card>

        {/* Form Actions */}
        <div
          className="flex items-center justify-end space-x-3 mt-6 pt-5 border-t border-slate-200 dark:border-slate-700"
          data-oid="jhxa6qa"
        >
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            disabled={loading}
            data-oid="7k7.z36"
          >
            <X className="h-3.5 w-3.5 mr-1.5" data-oid="tto81mx" />
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white"
            data-oid="o2i7b6k"
          >
            <Save className="h-3.5 w-3.5 mr-1.5" data-oid="p9rzkku" />
            {loading
              ? "Saving..."
              : isEditing
                ? "Update Operator"
                : "Create Operator"}
          </Button>
        </div>
      </form>
    </PageLayout>
  );
}
