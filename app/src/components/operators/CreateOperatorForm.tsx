import React, { useState } from "react";
import {
  X,
  Save,
  User,
  Mail,
  Phone,
  MapPin,
  Building,
  Clock,
  Shield,
  AlertCircle,
  Eye,
  EyeOff,
  Users,
  Settings,
  CheckCircle,
} from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import type { CreateOperatorRequest } from "../../services/operatorService";

interface CreateOperatorFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (operator: CreateOperatorRequest) => Promise<void>;
  loading?: boolean;
}

const CreateOperatorForm: React.FC<CreateOperatorFormProps> = ({
  isOpen,
  onClose,
  onSubmit,
  loading = false,
}) => {
  const [formData, setFormData] = useState<CreateOperatorRequest>({
    username: "",
    email: "",
    firstName: "",
    lastName: "",
    phoneNumber: "",
    department: "",
    location: "",
    role: "operator",
    permissions: ["read:dashboard", "read:reports"],
    workHours: {
      start: "09:00",
      end: "17:00",
      timezone: "UTC",
    },
    contactPreferences: {
      email: true,
      sms: false,
      inApp: true,
    },
    emergencyContact: {
      name: "",
      phone: "",
      relationship: "",
    },
    notes: "",
    temporaryPassword: "",
    sendWelcomeEmail: true,
  });

  const [activeTab, setActiveTab] = useState<
    "basic" | "permissions" | "preferences" | "emergency"
  >("basic");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showPassword, setShowPassword] = useState(false);

  // Available options
  const departments = [
    "Operations",
    "Support",
    "Field Services",
    "Management",
    "IT",
    "HR",
    "Finance",
    "Quality Assurance",
  ];

  const locations = [
    "Main Office",
    "Branch Office",
    "Remote",
    "Field",
    "Customer Site",
    "Mobile",
  ];

  const roles = [
    {
      value: "operator",
      label: "System Operator",
      description: "Standard operator with monitoring access",
    },
    {
      value: "admin",
      label: "Administrator",
      description: "Administrative access to platform features",
    },
    {
      value: "supervisor",
      label: "Supervisor",
      description: "Team supervision and management access",
    },
    {
      value: "analyst",
      label: "Analyst",
      description: "Data analysis and reporting access",
    },
    {
      value: "support",
      label: "Support Specialist",
      description: "Customer support and troubleshooting",
    },
  ];

  const availablePermissions = [
    { value: "read:dashboard", label: "View Dashboard", category: "General" },
    { value: "read:reports", label: "View Reports", category: "Reports" },
    { value: "write:reports", label: "Create Reports", category: "Reports" },
    { value: "read:users", label: "View Users", category: "User Management" },
    {
      value: "write:users",
      label: "Manage Users",
      category: "User Management",
    },
    {
      value: "read:operators",
      label: "View Operators",
      category: "Operator Management",
    },
    {
      value: "write:operators",
      label: "Manage Operators",
      category: "Operator Management",
    },
    {
      value: "read:partners",
      label: "View Partners",
      category: "Partner Management",
    },
    {
      value: "write:partners",
      label: "Manage Partners",
      category: "Partner Management",
    },
    { value: "read:bookings", label: "View Bookings", category: "Operations" },
    {
      value: "write:bookings",
      label: "Manage Bookings",
      category: "Operations",
    },
    { value: "read:products", label: "View Products", category: "Products" },
    { value: "write:products", label: "Manage Products", category: "Products" },
    { value: "read:locations", label: "View Locations", category: "Locations" },
    {
      value: "write:locations",
      label: "Manage Locations",
      category: "Locations",
    },
    { value: "read:pricing", label: "View Pricing", category: "Pricing" },
    { value: "write:pricing", label: "Manage Pricing", category: "Pricing" },
    { value: "read:analytics", label: "View Analytics", category: "Analytics" },
    {
      value: "admin:system",
      label: "System Administration",
      category: "Administration",
    },
    {
      value: "admin:security",
      label: "Security Administration",
      category: "Administration",
    },
  ];

  const timezones = [
    "UTC",
    "America/New_York",
    "America/Chicago",
    "America/Denver",
    "America/Los_Angeles",
    "Europe/London",
    "Europe/Paris",
    "Asia/Tokyo",
    "Asia/Shanghai",
    "Australia/Sydney",
  ];

  const relationships = [
    "Spouse",
    "Parent",
    "Child",
    "Sibling",
    "Friend",
    "Colleague",
    "Other",
  ];

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Basic validation
    if (!formData.username.trim()) newErrors.username = "Username is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (!formData.firstName.trim())
      newErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email && !emailRegex.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    // Username validation (no spaces, special chars)
    if (formData.username && !/^[a-zA-Z0-9._-]+$/.test(formData.username)) {
      newErrors.username =
        "Username can only contain letters, numbers, dots, hyphens, and underscores";
    }

    // Phone validation (if provided)
    if (
      formData.phoneNumber &&
      !/^[\+]?[1-9][\d]{0,15}$/.test(
        formData.phoneNumber.replace(/[-\s\(\)]/g, ""),
      )
    ) {
      newErrors.phoneNumber = "Invalid phone number format";
    }

    // Emergency contact validation (if any field is filled, all required)
    const emergency = formData.emergencyContact;
    const hasEmergencyData =
      emergency?.name || emergency?.phone || emergency?.relationship;
    if (hasEmergencyData) {
      if (!emergency?.name)
        newErrors.emergencyName = "Emergency contact name is required";
      if (!emergency?.phone)
        newErrors.emergencyPhone = "Emergency contact phone is required";
      if (!emergency?.relationship)
        newErrors.emergencyRelationship =
          "Emergency contact relationship is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      await onSubmit(formData);
      // Reset form on success
      setFormData({
        username: "",
        email: "",
        firstName: "",
        lastName: "",
        phoneNumber: "",
        department: "",
        location: "",
        role: "operator",
        permissions: ["read:dashboard", "read:reports"],
        workHours: {
          start: "09:00",
          end: "17:00",
          timezone: "UTC",
        },
        contactPreferences: {
          email: true,
          sms: false,
          inApp: true,
        },
        emergencyContact: {
          name: "",
          phone: "",
          relationship: "",
        },
        notes: "",
        temporaryPassword: "",
        sendWelcomeEmail: true,
      });
      setErrors({});
      setActiveTab("basic");
    } catch (error) {
      console.error("Failed to create operator:", error);
    }
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: "",
      }));
    }
  };

  const handleNestedInputChange = (
    parent: string,
    field: string,
    value: any,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [parent]: {
        ...prev[parent as keyof CreateOperatorRequest],
        [field]: value,
      },
    }));
  };

  const handlePermissionToggle = (permission: string) => {
    setFormData((prev) => ({
      ...prev,
      permissions: prev.permissions.includes(permission)
        ? prev.permissions.filter((p) => p !== permission)
        : [...prev.permissions, permission],
    }));
  };

  const generatePassword = () => {
    const charset =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
    let password = "";
    for (let i = 0; i < 12; i++) {
      password += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    handleInputChange("temporaryPassword", password);
  };

  if (!isOpen) return null;

  const permissionsByCategory = availablePermissions.reduce(
    (acc, perm) => {
      if (!acc[perm.category]) acc[perm.category] = [];
      acc[perm.category].push(perm);
      return acc;
    },
    {} as Record<string, typeof availablePermissions>,
  );

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      data-oid="kf0hj5e"
    >
      <div
        className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden"
        data-oid=".qzvpxg"
      >
        <form
          onSubmit={handleSubmit}
          className="h-full flex flex-col"
          data-oid="7rlbgml"
        >
          {/* Header */}
          <div
            className="flex items-center justify-between p-6 border-b border-gray-200"
            data-oid="_dpjfcs"
          >
            <div className="flex items-center space-x-3" data-oid="859zfc6">
              <div
                className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center"
                data-oid="kdshf7d"
              >
                <Users className="h-5 w-5 text-teal-600" data-oid="sxaire5" />
              </div>
              <div data-oid="r209qpg">
                <h2
                  className="text-xl font-semibold text-gray-900"
                  data-oid="ncjucta"
                >
                  Add New Operator
                </h2>
                <p className="text-sm text-gray-600" data-oid="0o9vi52">
                  Create a new system operator account
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 p-1"
              data-oid="-bgxd_m"
            >
              <X className="h-5 w-5" data-oid="6qn980o" />
            </button>
          </div>

          {/* Tabs */}
          <div className="border-b border-gray-200" data-oid="sbenthv">
            <nav className="flex space-x-8 px-6" data-oid="-zevx6s">
              {[
                { id: "basic", label: "Basic Info", icon: User },
                { id: "permissions", label: "Permissions", icon: Shield },
                { id: "preferences", label: "Preferences", icon: Settings },
                {
                  id: "emergency",
                  label: "Emergency Contact",
                  icon: AlertCircle,
                },
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id as any)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                    activeTab === id
                      ? "border-teal-500 text-teal-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                  data-oid="-46saag"
                >
                  <Icon className="h-4 w-4" data-oid="ja8y8.0" />
                  <span data-oid="omeziw_">{label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6" data-oid="8ydxj5o">
            {activeTab === "basic" && (
              <div className="space-y-6" data-oid="g01zp-n">
                <div
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                  data-oid="s2z-hit"
                >
                  {/* Username */}
                  <div data-oid="gga46.p">
                    <label
                      className="block text-sm font-medium text-gray-700 mb-2"
                      data-oid="8t2a_8j"
                    >
                      Username *
                    </label>
                    <input
                      type="text"
                      value={formData.username}
                      onChange={(e) =>
                        handleInputChange("username", e.target.value)
                      }
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent ${
                        errors.username ? "border-red-300" : "border-gray-300"
                      }`}
                      placeholder="operator.username"
                      data-oid="6:zskb8"
                    />

                    {errors.username && (
                      <p
                        className="mt-1 text-sm text-red-600"
                        data-oid="3utvg2x"
                      >
                        {errors.username}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div data-oid="bm904n9">
                    <label
                      className="block text-sm font-medium text-gray-700 mb-2"
                      data-oid="31els7-"
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        handleInputChange("email", e.target.value)
                      }
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent ${
                        errors.email ? "border-red-300" : "border-gray-300"
                      }`}
                      placeholder="operator@uhuru-travel.com"
                      data-oid="osmd6fi"
                    />

                    {errors.email && (
                      <p
                        className="mt-1 text-sm text-red-600"
                        data-oid="n1unw.9"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* First Name */}
                  <div data-oid="2ue9vw7">
                    <label
                      className="block text-sm font-medium text-gray-700 mb-2"
                      data-oid="r-:ysb4"
                    >
                      First Name *
                    </label>
                    <input
                      type="text"
                      value={formData.firstName}
                      onChange={(e) =>
                        handleInputChange("firstName", e.target.value)
                      }
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent ${
                        errors.firstName ? "border-red-300" : "border-gray-300"
                      }`}
                      placeholder="John"
                      data-oid="g.b0uha"
                    />

                    {errors.firstName && (
                      <p
                        className="mt-1 text-sm text-red-600"
                        data-oid="1capu6y"
                      >
                        {errors.firstName}
                      </p>
                    )}
                  </div>

                  {/* Last Name */}
                  <div data-oid="1qy1k4-">
                    <label
                      className="block text-sm font-medium text-gray-700 mb-2"
                      data-oid="0l.pvx1"
                    >
                      Last Name *
                    </label>
                    <input
                      type="text"
                      value={formData.lastName}
                      onChange={(e) =>
                        handleInputChange("lastName", e.target.value)
                      }
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent ${
                        errors.lastName ? "border-red-300" : "border-gray-300"
                      }`}
                      placeholder="Doe"
                      data-oid="71n85h6"
                    />

                    {errors.lastName && (
                      <p
                        className="mt-1 text-sm text-red-600"
                        data-oid="39igbak"
                      >
                        {errors.lastName}
                      </p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div data-oid="1_1tw_8">
                    <label
                      className="block text-sm font-medium text-gray-700 mb-2"
                      data-oid="t9azi9r"
                    >
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={formData.phoneNumber}
                      onChange={(e) =>
                        handleInputChange("phoneNumber", e.target.value)
                      }
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent ${
                        errors.phoneNumber
                          ? "border-red-300"
                          : "border-gray-300"
                      }`}
                      placeholder="+1-555-123-4567"
                      data-oid="3hbj:mo"
                    />

                    {errors.phoneNumber && (
                      <p
                        className="mt-1 text-sm text-red-600"
                        data-oid="os.uqvw"
                      >
                        {errors.phoneNumber}
                      </p>
                    )}
                  </div>

                  {/* Department */}
                  <div data-oid="89vz3n1">
                    <label
                      className="block text-sm font-medium text-gray-700 mb-2"
                      data-oid="-3vv3xs"
                    >
                      Department
                    </label>
                    <select
                      value={formData.department}
                      onChange={(e) =>
                        handleInputChange("department", e.target.value)
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      data-oid="u25pchu"
                    >
                      <option value="" data-oid="9a9m1yx">
                        Select Department
                      </option>
                      {departments.map((dept) => (
                        <option key={dept} value={dept} data-oid="d219ycy">
                          {dept}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Location */}
                  <div data-oid="nghd2f6">
                    <label
                      className="block text-sm font-medium text-gray-700 mb-2"
                      data-oid="xi7.lw5"
                    >
                      Primary Location
                    </label>
                    <select
                      value={formData.location}
                      onChange={(e) =>
                        handleInputChange("location", e.target.value)
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      data-oid="00_ehc1"
                    >
                      <option value="" data-oid="nxqcgfc">
                        Select Location
                      </option>
                      {locations.map((loc) => (
                        <option key={loc} value={loc} data-oid="_h11lz3">
                          {loc}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Role */}
                  <div data-oid="d6qoh7_">
                    <label
                      className="block text-sm font-medium text-gray-700 mb-2"
                      data-oid="em7:7t4"
                    >
                      Role
                    </label>
                    <select
                      value={formData.role}
                      onChange={(e) =>
                        handleInputChange("role", e.target.value)
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      data-oid="6daf2:1"
                    >
                      {roles.map((role) => (
                        <option
                          key={role.value}
                          value={role.value}
                          data-oid="q:q1j.5"
                        >
                          {role.label}
                        </option>
                      ))}
                    </select>
                    <p
                      className="mt-1 text-sm text-gray-500"
                      data-oid="4xqrs3q"
                    >
                      {
                        roles.find((r) => r.value === formData.role)
                          ?.description
                      }
                    </p>
                  </div>
                </div>

                {/* Temporary Password */}
                <div data-oid="_3x41kg">
                  <label
                    className="block text-sm font-medium text-gray-700 mb-2"
                    data-oid="f-h.wye"
                  >
                    Temporary Password
                  </label>
                  <div className="flex space-x-2" data-oid="hhhx-of">
                    <div className="relative flex-1" data-oid=":z8asn2">
                      <input
                        type={showPassword ? "text" : "password"}
                        value={formData.temporaryPassword}
                        onChange={(e) =>
                          handleInputChange("temporaryPassword", e.target.value)
                        }
                        className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                        placeholder="Leave empty to generate automatically"
                        data-oid="whiy03e"
                      />

                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center"
                        data-oid=".8rthwg"
                      >
                        {showPassword ? (
                          <EyeOff
                            className="h-4 w-4 text-gray-400"
                            data-oid="j4d_u86"
                          />
                        ) : (
                          <Eye
                            className="h-4 w-4 text-gray-400"
                            data-oid="1iwjxyf"
                          />
                        )}
                      </button>
                    </div>
                    <Button
                      type="button"
                      onClick={generatePassword}
                      variant="outline"
                      className="px-4"
                      data-oid="zu.d3ok"
                    >
                      Generate
                    </Button>
                  </div>
                  <p className="mt-1 text-sm text-gray-500" data-oid="sjolecy">
                    If empty, a temporary password will be generated and sent
                    via email
                  </p>
                </div>

                {/* Notes */}
                <div data-oid=".zq89ux">
                  <label
                    className="block text-sm font-medium text-gray-700 mb-2"
                    data-oid="p6mhu3i"
                  >
                    Notes
                  </label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => handleInputChange("notes", e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    placeholder="Additional notes about this operator..."
                    data-oid="kkhiau0"
                  />
                </div>

                {/* Send Welcome Email */}
                <div className="flex items-center space-x-2" data-oid="rfyye13">
                  <input
                    type="checkbox"
                    id="sendWelcomeEmail"
                    checked={formData.sendWelcomeEmail}
                    onChange={(e) =>
                      handleInputChange("sendWelcomeEmail", e.target.checked)
                    }
                    className="rounded border-gray-300 text-teal-600 focus:ring-teal-500"
                    data-oid="sdlz1-r"
                  />

                  <label
                    htmlFor="sendWelcomeEmail"
                    className="text-sm text-gray-700"
                    data-oid="g0bwyia"
                  >
                    Send welcome email with login instructions
                  </label>
                </div>
              </div>
            )}

            {activeTab === "permissions" && (
              <div className="space-y-6" data-oid="3v91-h8">
                <div className="mb-4" data-oid="-e60yu7">
                  <h3
                    className="text-lg font-medium text-gray-900 mb-2"
                    data-oid="-mzg1im"
                  >
                    Access Permissions
                  </h3>
                  <p className="text-sm text-gray-600" data-oid="ddh5v8m">
                    Select the permissions this operator should have.
                    Permissions are grouped by category.
                  </p>
                </div>

                {Object.entries(permissionsByCategory).map(
                  ([category, permissions]) => (
                    <Card key={category} data-oid="1k2rn67">
                      <CardHeader data-oid="ct_.v4q">
                        <CardTitle className="text-base" data-oid="54kd-8s">
                          {category}
                        </CardTitle>
                      </CardHeader>
                      <CardContent data-oid="2xwsxvh">
                        <div
                          className="grid grid-cols-1 md:grid-cols-2 gap-3"
                          data-oid="2nhy604"
                        >
                          {permissions.map((permission) => (
                            <div
                              key={permission.value}
                              className="flex items-center space-x-3"
                              data-oid="wo8cqe1"
                            >
                              <input
                                type="checkbox"
                                id={permission.value}
                                checked={formData.permissions.includes(
                                  permission.value,
                                )}
                                onChange={() =>
                                  handlePermissionToggle(permission.value)
                                }
                                className="rounded border-gray-300 text-teal-600 focus:ring-teal-500"
                                data-oid="jnbpx3w"
                              />

                              <label
                                htmlFor={permission.value}
                                className="text-sm text-gray-700 flex-1"
                                data-oid="r-70p65"
                              >
                                {permission.label}
                              </label>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ),
                )}

                <div
                  className="bg-blue-50 border border-blue-200 rounded-lg p-4"
                  data-oid="9rq3iz9"
                >
                  <div
                    className="flex items-start space-x-2"
                    data-oid="rwdwt9y"
                  >
                    <AlertCircle
                      className="h-5 w-5 text-blue-600 mt-0.5"
                      data-oid="owt7l_6"
                    />
                    <div data-oid="1h_71:t">
                      <h4
                        className="text-sm font-medium text-blue-900"
                        data-oid="lu0ivg8"
                      >
                        Permission Guidelines
                      </h4>
                      <p
                        className="text-sm text-blue-700 mt-1"
                        data-oid="6ckaist"
                      >
                        Start with minimal permissions and add more as needed.
                        Operators should only have access to the features
                        required for their role.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "preferences" && (
              <div className="space-y-6" data-oid="dkgn_xp">
                {/* Work Hours */}
                <Card data-oid="7:pysph">
                  <CardHeader data-oid="e:amd1b">
                    <CardTitle
                      className="flex items-center space-x-2"
                      data-oid="jhnw9-_"
                    >
                      <Clock className="h-5 w-5" data-oid="iq0w0w6" />
                      <span data-oid="gnxek1v">Work Hours</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent data-oid="z4np7iv">
                    <div
                      className="grid grid-cols-1 md:grid-cols-3 gap-4"
                      data-oid="ej-51h_"
                    >
                      <div data-oid="fa9ukvh">
                        <label
                          className="block text-sm font-medium text-gray-700 mb-2"
                          data-oid="frsmx2h"
                        >
                          Start Time
                        </label>
                        <input
                          type="time"
                          value={formData.workHours?.start}
                          onChange={(e) =>
                            handleNestedInputChange(
                              "workHours",
                              "start",
                              e.target.value,
                            )
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                          data-oid="affyjqw"
                        />
                      </div>
                      <div data-oid=".tsibjk">
                        <label
                          className="block text-sm font-medium text-gray-700 mb-2"
                          data-oid="5-8iru_"
                        >
                          End Time
                        </label>
                        <input
                          type="time"
                          value={formData.workHours?.end}
                          onChange={(e) =>
                            handleNestedInputChange(
                              "workHours",
                              "end",
                              e.target.value,
                            )
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                          data-oid="or9hq4g"
                        />
                      </div>
                      <div data-oid="lg0jmdw">
                        <label
                          className="block text-sm font-medium text-gray-700 mb-2"
                          data-oid="39ievea"
                        >
                          Timezone
                        </label>
                        <select
                          value={formData.workHours?.timezone}
                          onChange={(e) =>
                            handleNestedInputChange(
                              "workHours",
                              "timezone",
                              e.target.value,
                            )
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                          data-oid="5uft51g"
                        >
                          {timezones.map((tz) => (
                            <option key={tz} value={tz} data-oid="bphxhgd">
                              {tz}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Contact Preferences */}
                <Card data-oid="s_or_5x">
                  <CardHeader data-oid="tu60_i1">
                    <CardTitle data-oid=":v1lnto">
                      Contact Preferences
                    </CardTitle>
                  </CardHeader>
                  <CardContent data-oid="ryxslvg">
                    <div className="space-y-4" data-oid="qiwamwg">
                      <div
                        className="flex items-center space-x-3"
                        data-oid="vj-tjs-"
                      >
                        <input
                          type="checkbox"
                          id="emailNotifications"
                          checked={formData.contactPreferences?.email}
                          onChange={(e) =>
                            handleNestedInputChange(
                              "contactPreferences",
                              "email",
                              e.target.checked,
                            )
                          }
                          className="rounded border-gray-300 text-teal-600 focus:ring-teal-500"
                          data-oid="5xf-e9a"
                        />

                        <label
                          htmlFor="emailNotifications"
                          className="text-sm text-gray-700"
                          data-oid="bivqzsn"
                        >
                          <Mail
                            className="h-4 w-4 inline mr-2"
                            data-oid="xtryi2t"
                          />
                          Email notifications
                        </label>
                      </div>
                      <div
                        className="flex items-center space-x-3"
                        data-oid="mb9h.la"
                      >
                        <input
                          type="checkbox"
                          id="smsNotifications"
                          checked={formData.contactPreferences?.sms}
                          onChange={(e) =>
                            handleNestedInputChange(
                              "contactPreferences",
                              "sms",
                              e.target.checked,
                            )
                          }
                          className="rounded border-gray-300 text-teal-600 focus:ring-teal-500"
                          data-oid="hkrbw49"
                        />

                        <label
                          htmlFor="smsNotifications"
                          className="text-sm text-gray-700"
                          data-oid="hs_yizi"
                        >
                          <Phone
                            className="h-4 w-4 inline mr-2"
                            data-oid="9lux2cn"
                          />
                          SMS notifications
                        </label>
                      </div>
                      <div
                        className="flex items-center space-x-3"
                        data-oid="vyqkoy-"
                      >
                        <input
                          type="checkbox"
                          id="inAppNotifications"
                          checked={formData.contactPreferences?.inApp}
                          onChange={(e) =>
                            handleNestedInputChange(
                              "contactPreferences",
                              "inApp",
                              e.target.checked,
                            )
                          }
                          className="rounded border-gray-300 text-teal-600 focus:ring-teal-500"
                          data-oid="rjqp:0k"
                        />

                        <label
                          htmlFor="inAppNotifications"
                          className="text-sm text-gray-700"
                          data-oid="1or4j90"
                        >
                          <AlertCircle
                            className="h-4 w-4 inline mr-2"
                            data-oid="ct-u-1g"
                          />
                          In-app notifications
                        </label>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "emergency" && (
              <div className="space-y-6" data-oid="0xoewcj">
                <Card data-oid="b54uhs7">
                  <CardHeader data-oid="972tz48">
                    <CardTitle
                      className="flex items-center space-x-2"
                      data-oid="9utij:9"
                    >
                      <AlertCircle className="h-5 w-5" data-oid="zlf5yd8" />
                      <span data-oid="94h2mgs">
                        Emergency Contact Information
                      </span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent data-oid="kcx_vio">
                    <div
                      className="grid grid-cols-1 md:grid-cols-2 gap-6"
                      data-oid="18tp9r1"
                    >
                      <div data-oid="y_qehhw">
                        <label
                          className="block text-sm font-medium text-gray-700 mb-2"
                          data-oid="5a2ax1q"
                        >
                          Contact Name
                        </label>
                        <input
                          type="text"
                          value={formData.emergencyContact?.name}
                          onChange={(e) =>
                            handleNestedInputChange(
                              "emergencyContact",
                              "name",
                              e.target.value,
                            )
                          }
                          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent ${
                            errors.emergencyName
                              ? "border-red-300"
                              : "border-gray-300"
                          }`}
                          placeholder="John Smith"
                          data-oid="u5:mznc"
                        />

                        {errors.emergencyName && (
                          <p
                            className="mt-1 text-sm text-red-600"
                            data-oid="rbz2uau"
                          >
                            {errors.emergencyName}
                          </p>
                        )}
                      </div>

                      <div data-oid="nd4_xpo">
                        <label
                          className="block text-sm font-medium text-gray-700 mb-2"
                          data-oid="m39ti14"
                        >
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          value={formData.emergencyContact?.phone}
                          onChange={(e) =>
                            handleNestedInputChange(
                              "emergencyContact",
                              "phone",
                              e.target.value,
                            )
                          }
                          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent ${
                            errors.emergencyPhone
                              ? "border-red-300"
                              : "border-gray-300"
                          }`}
                          placeholder="+1-555-123-4567"
                          data-oid="t3n75v9"
                        />

                        {errors.emergencyPhone && (
                          <p
                            className="mt-1 text-sm text-red-600"
                            data-oid="kve_nt7"
                          >
                            {errors.emergencyPhone}
                          </p>
                        )}
                      </div>

                      <div className="md:col-span-2" data-oid="f.id2j5">
                        <label
                          className="block text-sm font-medium text-gray-700 mb-2"
                          data-oid="otzvfjr"
                        >
                          Relationship
                        </label>
                        <select
                          value={formData.emergencyContact?.relationship}
                          onChange={(e) =>
                            handleNestedInputChange(
                              "emergencyContact",
                              "relationship",
                              e.target.value,
                            )
                          }
                          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent ${
                            errors.emergencyRelationship
                              ? "border-red-300"
                              : "border-gray-300"
                          }`}
                          data-oid="5kqsh91"
                        >
                          <option value="" data-oid="2cb1ktp">
                            Select Relationship
                          </option>
                          {relationships.map((rel) => (
                            <option key={rel} value={rel} data-oid="1xa0ufo">
                              {rel}
                            </option>
                          ))}
                        </select>
                        {errors.emergencyRelationship && (
                          <p
                            className="mt-1 text-sm text-red-600"
                            data-oid="t:13mgk"
                          >
                            {errors.emergencyRelationship}
                          </p>
                        )}
                      </div>
                    </div>

                    <div
                      className="mt-4 bg-amber-50 border border-amber-200 rounded-lg p-4"
                      data-oid="2qxu95p"
                    >
                      <div
                        className="flex items-start space-x-2"
                        data-oid="1o8yik5"
                      >
                        <AlertCircle
                          className="h-5 w-5 text-amber-600 mt-0.5"
                          data-oid="y.cjgb4"
                        />
                        <div data-oid="mlp3vzz">
                          <h4
                            className="text-sm font-medium text-amber-900"
                            data-oid="n7z4i8k"
                          >
                            Optional Information
                          </h4>
                          <p
                            className="text-sm text-amber-700 mt-1"
                            data-oid="w1tcyjo"
                          >
                            Emergency contact information is optional but
                            recommended for workplace safety and emergency
                            situations.
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>

          {/* Footer */}
          <div
            className="flex items-center justify-between p-6 border-t border-gray-200"
            data-oid="e5k22ye"
          >
            <div
              className="flex items-center space-x-2 text-sm text-gray-600"
              data-oid="zgyu-ym"
            >
              <CheckCircle
                className="h-4 w-4 text-green-500"
                data-oid="yssp43s"
              />
              <span data-oid="_p_ty38">
                {formData.permissions.length} permissions selected
              </span>
            </div>
            <div className="flex space-x-3" data-oid="u6sw_15">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                disabled={loading}
                data-oid="oiapmh3"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={loading}
                className="bg-teal-600 hover:bg-teal-700 text-white"
                data-oid="0ig6nko"
              >
                {loading ? (
                  <>
                    <div
                      className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"
                      data-oid="pynnr1k"
                    ></div>
                    Creating...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4 mr-2" data-oid="gtlz42q" />
                    Create Operator
                  </>
                )}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateOperatorForm;
