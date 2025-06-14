import React, { useState, useEffect } from "react";
import {
  Search,
  Plus,
  Filter,
  Eye,
  Edit,
  Trash2,
  Users,
  Clock,
  MapPin,
  Activity,
  CheckCircle,
  XCircle,
  AlertCircle,
  Download,
  Upload,
  MoreHorizontal,
  UserCheck,
  UserX,
  Shield,
  Phone,
  Mail,
  RefreshCw,
  Settings,
} from "lucide-react";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import {
  operatorService,
  type Operator,
  type CreateOperatorRequest,
  type OperatorFilters,
} from "../services/operatorService";
import CreateOperatorForm from "./operators/CreateOperatorForm";

interface OperatorsManagementProps {
  className?: string;
}

const OperatorsManagement: React.FC<OperatorsManagementProps> = ({
  className,
}) => {
  const [operators, setOperators] = useState<Operator[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState<OperatorFilters>({
    status: "all",
    page: 1,
    size: 10,
  });
  const [selectedOperators, setSelectedOperators] = useState<string[]>([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [selectedOperator, setSelectedOperator] = useState<Operator | null>(
    null,
  );
  const [createLoading, setCreateLoading] = useState(false);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    totalPages: 0,
  });

  useEffect(() => {
    loadOperators();
  }, []);

  const loadOperators = async () => {
    try {
      setLoading(true);
      setError(null);

      const currentFilters = {
        ...filters,
        search: searchTerm || undefined,
      };

      const response = await operatorService.getAllOperators(currentFilters);
      setOperators(response.data);
      setPagination({
        total: response.total,
        page: response.page,
        totalPages: response.totalPages,
      });
    } catch (err) {
      setError("Failed to load operators");
      console.error("Error loading operators:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateOperator = async (operatorData: CreateOperatorRequest) => {
    try {
      setCreateLoading(true);
      await operatorService.createOperator(operatorData);

      // Refresh the operators list
      await loadOperators();

      // Close the form
      setShowCreateForm(false);

      // Show success message (you can add a toast notification here)
      console.log("Operator created successfully");
    } catch (err) {
      console.error("Error creating operator:", err);
      throw err; // Re-throw to let the form handle the error
    } finally {
      setCreateLoading(false);
    }
  };

  const handleDeleteOperator = async (operatorId: string) => {
    if (!confirm("Are you sure you want to delete this operator?")) return;

    try {
      await operatorService.deleteOperator(operatorId);
      await loadOperators(); // Refresh the list
      console.log("Operator deleted successfully");
    } catch (err) {
      console.error("Error deleting operator:", err);
      setError("Failed to delete operator");
    }
  };

  const handleUpdateOperatorStatus = async (
    operatorId: string,
    status: "online" | "offline" | "away",
  ) => {
    try {
      await operatorService.updateOperatorStatus(operatorId, status);
      await loadOperators(); // Refresh the list
      console.log("Operator status updated successfully");
    } catch (err) {
      console.error("Error updating operator status:", err);
      setError("Failed to update operator status");
    }
  };

  const handleExportOperators = async () => {
    try {
      const blob = await operatorService.exportOperators(filters);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.style.display = "none";
      a.href = url;
      a.download = `operators_export_${new Date().toISOString().split("T")[0]}.csv`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (err) {
      console.error("Error exporting operators:", err);
      setError("Failed to export operators");
    }
  };

  // Trigger reload when filters change
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      loadOperators();
    }, 300); // Debounce search

    return () => clearTimeout(timeoutId);
  }, [searchTerm, filters]);

  // No need for local filtering since it's done by the service
  const filteredOperators = operators;

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online":
        return "bg-green-500";
      case "away":
        return "bg-yellow-500";
      case "offline":
        return "bg-gray-400";
      default:
        return "bg-gray-400";
    }
  };

  const getStatusBadgeVariant = (
    status: string,
  ): "default" | "secondary" | "destructive" | "outline" => {
    switch (status) {
      case "online":
        return "default";
      case "away":
        return "secondary";
      case "offline":
        return "outline";
      default:
        return "outline";
    }
  };

  const formatLastSeen = (lastSeen: string) => {
    const date = new Date(lastSeen);
    const now = new Date();
    const diffInMinutes = Math.floor(
      (now.getTime() - date.getTime()) / (1000 * 60),
    );

    if (diffInMinutes < 1) return "Just now";
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  const handleSelectOperator = (operatorId: string) => {
    setSelectedOperators((prev) =>
      prev.includes(operatorId)
        ? prev.filter((id) => id !== operatorId)
        : [...prev, operatorId],
    );
  };

  const handleSelectAll = () => {
    if (selectedOperators.length === filteredOperators.length) {
      setSelectedOperators([]);
    } else {
      setSelectedOperators(filteredOperators.map((op) => op.id));
    }
  };

  const getOperatorStats = () => {
    const total = operators.length;
    const online = operators.filter((op) => op.status === "online").length;
    const away = operators.filter((op) => op.status === "away").length;
    const offline = operators.filter((op) => op.status === "offline").length;
    const activeSessions = operators.filter((op) => op.activeSession).length;

    return { total, online, away, offline, activeSessions };
  };

  const stats = getOperatorStats();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64" data-oid="dixm:vg">
        <div
          className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-600"
          data-oid="b_7ynua"
        ></div>
      </div>
    );
  }

  return (
    <div
      className={`space-y-6 p-4 lg:p-6 max-w-full ${className}`}
      data-oid="z_qmyyr"
    >
      {/* Header */}
      <div className="flex items-center justify-between" data-oid="4dxg84p">
        <div data-oid="-8z8do_">
          <h1 className="text-3xl font-bold text-gray-900" data-oid="vwd_k8l">
            Operators Management
          </h1>
          <p className="text-gray-600 mt-2" data-oid="kf81grr">
            Monitor and manage system operators and their activities
          </p>
        </div>
        <div className="flex space-x-3" data-oid="-2ms501">
          <button
            onClick={handleExportOperators}
            className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 flex items-center space-x-2"
            data-oid="1c:fdd4"
          >
            <Download className="h-4 w-4" data-oid=".23co3i" />
            <span data-oid="djiz3mf">Export</span>
          </button>
          <button
            onClick={() => setShowCreateForm(true)}
            className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
            data-oid="rssag3a"
          >
            <Plus className="h-4 w-4" data-oid="2:pz.e_" />
            <span data-oid="mfq4xx4">Add Operator</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4"
        data-oid="y1bmh6z"
      >
        <Card data-oid="nj9r.nk">
          <CardContent className="p-4" data-oid="r:bai-g">
            <div className="flex items-center space-x-2" data-oid="hjr-dfs">
              <Users className="h-5 w-5 text-blue-600" data-oid="7jdxm7y" />
              <div data-oid="z_6qghn">
                <div
                  className="text-2xl font-bold text-blue-600"
                  data-oid="2yk5bd8"
                >
                  {stats.total}
                </div>
                <div className="text-sm text-gray-600" data-oid="i..fa6p">
                  Total Operators
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card data-oid=":q94143">
          <CardContent className="p-4" data-oid="ptqf34b">
            <div className="flex items-center space-x-2" data-oid="qyr2_na">
              <CheckCircle
                className="h-5 w-5 text-green-600"
                data-oid="q:v--43"
              />
              <div data-oid="7gk5qwy">
                <div
                  className="text-2xl font-bold text-green-600"
                  data-oid=".d5-cf-"
                >
                  {stats.online}
                </div>
                <div className="text-sm text-gray-600" data-oid="pg_.gqm">
                  Online
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card data-oid="7mx24l0">
          <CardContent className="p-4" data-oid="del64j1">
            <div className="flex items-center space-x-2" data-oid="sjd4cm0">
              <AlertCircle
                className="h-5 w-5 text-yellow-600"
                data-oid="6f-0kdl"
              />
              <div data-oid="i_lgihk">
                <div
                  className="text-2xl font-bold text-yellow-600"
                  data-oid="rue7gq3"
                >
                  {stats.away}
                </div>
                <div className="text-sm text-gray-600" data-oid="86xm45o">
                  Away
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card data-oid="bzpy8cz">
          <CardContent className="p-4" data-oid="pobsu-u">
            <div className="flex items-center space-x-2" data-oid="sywq719">
              <XCircle className="h-5 w-5 text-gray-600" data-oid="mcdsw3v" />
              <div data-oid="03dmpjj">
                <div
                  className="text-2xl font-bold text-gray-600"
                  data-oid="vzv-lh_"
                >
                  {stats.offline}
                </div>
                <div className="text-sm text-gray-600" data-oid="6qrwyz0">
                  Offline
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card data-oid="d3z75z0">
          <CardContent className="p-4" data-oid="6tmvz.x">
            <div className="flex items-center space-x-2" data-oid="hqolquu">
              <Activity
                className="h-5 w-5 text-purple-600"
                data-oid="z.1sswb"
              />
              <div data-oid=".qv-j0p">
                <div
                  className="text-2xl font-bold text-purple-600"
                  data-oid="ezkjqjz"
                >
                  {stats.activeSessions}
                </div>
                <div className="text-sm text-gray-600" data-oid="3adoz93">
                  Active Sessions
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <div
        className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between"
        data-oid="z-ul7ap"
      >
        <div
          className="flex flex-col sm:flex-row gap-3 flex-1"
          data-oid="4q.b80b"
        >
          <div className="relative flex-1 max-w-md" data-oid="jonve.9">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4"
              data-oid="6e1wy5y"
            />
            <input
              type="text"
              placeholder="Search operators..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent w-full"
              data-oid="sxmck9k"
            />
          </div>

          <select
            value={filters.status}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, status: e.target.value as any }))
            }
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            data-oid="kimel75"
          >
            <option value="all" data-oid="c1z12pq">
              All Status
            </option>
            <option value="online" data-oid="us5t30s">
              Online
            </option>
            <option value="away" data-oid="rpq:j2r">
              Away
            </option>
            <option value="offline" data-oid="e96e0df">
              Offline
            </option>
          </select>
        </div>

        {selectedOperators.length > 0 && (
          <div className="flex items-center space-x-2" data-oid=".qxi8ue">
            <span className="text-sm text-gray-600" data-oid="ezbrhjo">
              {selectedOperators.length} selected
            </span>
            <button
              className="text-red-600 hover:text-red-800 text-sm"
              data-oid="5uakv_i"
            >
              Bulk Actions
            </button>
          </div>
        )}
      </div>

      {error && (
        <div
          className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg"
          data-oid="d-28a6c"
        >
          {error}
        </div>
      )}

      {/* Operators Table */}
      <Card data-oid="1c.az52">
        <CardHeader data-oid="uxgu6ne">
          <CardTitle
            className="flex items-center justify-between"
            data-oid="te9z:n7"
          >
            <span data-oid="ztn-s3f">
              Operators ({filteredOperators.length})
            </span>
            <div className="flex items-center space-x-2" data-oid="yvncj3c">
              <button
                onClick={handleSelectAll}
                className="text-sm text-teal-600 hover:text-teal-800"
                data-oid="7k1yv3-"
              >
                {selectedOperators.length === filteredOperators.length
                  ? "Deselect All"
                  : "Select All"}
              </button>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent data-oid="bq7xd1x">
          <div className="overflow-x-auto" data-oid="wb9loj7">
            <table className="w-full" data-oid="vlrjmmj">
              <thead data-oid="6tbq7u6">
                <tr className="border-b border-gray-200" data-oid="h7r:i_9">
                  <th
                    className="text-left py-3 px-4 font-medium text-gray-700"
                    data-oid="03guoho"
                  >
                    <input
                      type="checkbox"
                      checked={
                        selectedOperators.length === filteredOperators.length &&
                        filteredOperators.length > 0
                      }
                      onChange={handleSelectAll}
                      className="rounded border-gray-300 text-teal-600 focus:ring-teal-500"
                      data-oid="aaqbjow"
                    />
                  </th>
                  <th
                    className="text-left py-3 px-4 font-medium text-gray-700"
                    data-oid="q.a85bu"
                  >
                    Operator
                  </th>
                  <th
                    className="text-left py-3 px-4 font-medium text-gray-700"
                    data-oid="zj:cgjf"
                  >
                    Status
                  </th>
                  <th
                    className="text-left py-3 px-4 font-medium text-gray-700"
                    data-oid=".3.3c4h"
                  >
                    Last Seen
                  </th>
                  <th
                    className="text-left py-3 px-4 font-medium text-gray-700"
                    data-oid="k4qlmmu"
                  >
                    Location
                  </th>
                  <th
                    className="text-left py-3 px-4 font-medium text-gray-700"
                    data-oid="ho2npnz"
                  >
                    Session
                  </th>
                  <th
                    className="text-left py-3 px-4 font-medium text-gray-700"
                    data-oid="7mw1_0w"
                  >
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody data-oid="-qpf2d4">
                {filteredOperators.map((operator) => (
                  <tr
                    key={operator.id}
                    className="border-b border-gray-100 hover:bg-gray-50"
                    data-oid="3nib96_"
                  >
                    <td className="py-3 px-4" data-oid="k7y-45g">
                      <input
                        type="checkbox"
                        checked={selectedOperators.includes(operator.id)}
                        onChange={() => handleSelectOperator(operator.id)}
                        className="rounded border-gray-300 text-teal-600 focus:ring-teal-500"
                        data-oid="0f2:xxu"
                      />
                    </td>
                    <td className="py-3 px-4" data-oid="mvegmiv">
                      <div
                        className="flex items-center space-x-3"
                        data-oid="95h321t"
                      >
                        <div className="relative" data-oid="ul04191">
                          <div
                            className="w-10 h-10 bg-teal-500 rounded-full flex items-center justify-center text-white font-medium"
                            data-oid="9owizkr"
                          >
                            {operator.firstName[0]}
                            {operator.lastName[0]}
                          </div>
                          <div
                            className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white ${getStatusColor(operator.status)}`}
                            data-oid="zmza3nv"
                          />
                        </div>
                        <div data-oid="7gmow_:">
                          <div
                            className="font-medium text-gray-900"
                            data-oid="tl140wy"
                          >
                            {operator.firstName} {operator.lastName}
                          </div>
                          <div
                            className="text-sm text-gray-500"
                            data-oid="3_7g8am"
                          >
                            {operator.username} • {operator.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4" data-oid="w_t3hl-">
                      <Badge
                        variant={getStatusBadgeVariant(operator.status)}
                        data-oid=".9z7gdi"
                      >
                        {operator.status}
                      </Badge>
                    </td>
                    <td className="py-3 px-4" data-oid="umd6b0a">
                      <div
                        className="flex items-center space-x-1 text-sm text-gray-600"
                        data-oid="ktjoh5i"
                      >
                        <Clock className="h-4 w-4" data-oid="d.5z_df" />
                        <span data-oid="t15tmfd">
                          {formatLastSeen(operator.lastSeen)}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4" data-oid="c5gfeq6">
                      {operator.currentLocation && (
                        <div
                          className="flex items-center space-x-1 text-sm text-gray-600"
                          data-oid="qa8bz70"
                        >
                          <MapPin className="h-4 w-4" data-oid="dne167h" />
                          <span data-oid="q79e.5g">
                            {operator.currentLocation}
                          </span>
                        </div>
                      )}
                    </td>
                    <td className="py-3 px-4" data-oid="l6x49t9">
                      {operator.activeSession ? (
                        <div
                          className="flex items-center space-x-1 text-sm text-green-600"
                          data-oid="0n3.o:s"
                        >
                          <Activity className="h-4 w-4" data-oid=":f30gg6" />
                          <span data-oid="hfrgty3">Active</span>
                        </div>
                      ) : (
                        <span
                          className="text-sm text-gray-400"
                          data-oid=".dkyolc"
                        >
                          Inactive
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4" data-oid="xdp45_.">
                      <div
                        className="flex items-center space-x-2"
                        data-oid="ls2-8.o"
                      >
                        <button
                          onClick={() => setSelectedOperator(operator)}
                          className="text-teal-600 hover:text-teal-800 p-1"
                          title="View Details"
                          data-oid="l5sqvgn"
                        >
                          <Eye className="h-4 w-4" data-oid="gxyvs38" />
                        </button>
                        <button
                          onClick={() => {
                            // TODO: Implement edit functionality
                            console.log("Edit operator:", operator.id);
                          }}
                          className="text-blue-600 hover:text-blue-800 p-1"
                          title="Edit Operator"
                          data-oid="5k6p_3j"
                        >
                          <Edit className="h-4 w-4" data-oid="il0kb5l" />
                        </button>
                        <button
                          onClick={() => handleDeleteOperator(operator.id)}
                          className="text-red-600 hover:text-red-800 p-1"
                          title="Delete Operator"
                          data-oid="4z2j:1z"
                        >
                          <Trash2 className="h-4 w-4" data-oid="35s05rh" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredOperators.length === 0 && (
              <div
                className="text-center py-8 text-gray-500"
                data-oid=":ume5cz"
              >
                <Users
                  className="h-12 w-12 mx-auto mb-4 text-gray-300"
                  data-oid="zv77.w8"
                />
                <p data-oid="3pc48fq">
                  No operators found matching your criteria
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Operator Details Modal */}
      {selectedOperator && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          data-oid="2a37ybm"
        >
          <div
            className="bg-white rounded-lg p-6 max-w-md w-full mx-4"
            data-oid="ja0np11"
          >
            <div
              className="flex items-center justify-between mb-4"
              data-oid="5ae2e:."
            >
              <h3 className="text-lg font-semibold" data-oid="1kspoj1">
                Operator Details
              </h3>
              <button
                onClick={() => setSelectedOperator(null)}
                className="text-gray-400 hover:text-gray-600"
                data-oid="l.abnqj"
              >
                <XCircle className="h-5 w-5" data-oid="j2h8.:o" />
              </button>
            </div>

            <div className="space-y-4" data-oid="zuvk7n8">
              <div className="flex items-center space-x-3" data-oid="k_2xmvh">
                <div className="relative" data-oid="9w1wzf8">
                  <div
                    className="w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center text-white font-medium"
                    data-oid="1dqzoui"
                  >
                    {selectedOperator.firstName[0]}
                    {selectedOperator.lastName[0]}
                  </div>
                  <div
                    className={`absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full border-2 border-white ${getStatusColor(selectedOperator.status)}`}
                    data-oid="-uu:wnu"
                  />
                </div>
                <div data-oid="f17hrbz">
                  <div className="font-medium text-gray-900" data-oid="e_-9916">
                    {selectedOperator.firstName} {selectedOperator.lastName}
                  </div>
                  <Badge
                    variant={getStatusBadgeVariant(selectedOperator.status)}
                    data-oid="kkzc7ke"
                  >
                    {selectedOperator.status}
                  </Badge>
                </div>
              </div>

              <div className="space-y-2" data-oid=".-1ghah">
                <div
                  className="flex items-center space-x-2 text-sm"
                  data-oid="8vt918r"
                >
                  <Mail className="h-4 w-4 text-gray-400" data-oid="fwzmwdg" />
                  <span data-oid="t6-1wd:">{selectedOperator.email}</span>
                </div>
                <div
                  className="flex items-center space-x-2 text-sm"
                  data-oid="9c.soar"
                >
                  <Shield
                    className="h-4 w-4 text-gray-400"
                    data-oid="12qks-f"
                  />
                  <span data-oid="467hzop">@{selectedOperator.username}</span>
                </div>
                <div
                  className="flex items-center space-x-2 text-sm"
                  data-oid="0hnjb2c"
                >
                  <Clock className="h-4 w-4 text-gray-400" data-oid="b3zd-ep" />
                  <span data-oid="-4rf3az">
                    Last seen: {formatLastSeen(selectedOperator.lastSeen)}
                  </span>
                </div>
                {selectedOperator.currentLocation && (
                  <div
                    className="flex items-center space-x-2 text-sm"
                    data-oid="mfnng9w"
                  >
                    <MapPin
                      className="h-4 w-4 text-gray-400"
                      data-oid="rfy_glw"
                    />
                    <span data-oid="1c6ap-u">
                      {selectedOperator.currentLocation}
                    </span>
                  </div>
                )}
                <div
                  className="flex items-center space-x-2 text-sm"
                  data-oid="h91u:ju"
                >
                  <Activity
                    className="h-4 w-4 text-gray-400"
                    data-oid="31p400i"
                  />
                  <span data-oid="wkcx5i.">
                    Session:{" "}
                    {selectedOperator.activeSession ? "Active" : "Inactive"}
                  </span>
                </div>
              </div>

              <div className="flex space-x-2 pt-4" data-oid="kcykjj-">
                <button
                  className="flex-1 bg-teal-600 text-white py-2 px-4 rounded-lg hover:bg-teal-700"
                  data-oid="v9q0yz5"
                >
                  Edit Operator
                </button>
                <button
                  className="flex-1 bg-gray-200 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-300"
                  data-oid="pryu0f_"
                >
                  View Activity
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create Operator Form */}
      <CreateOperatorForm
        isOpen={showCreateForm}
        onClose={() => setShowCreateForm(false)}
        onSubmit={handleCreateOperator}
        loading={createLoading}
        data-oid="6mat866"
      />
    </div>
  );
};

export default OperatorsManagement;
