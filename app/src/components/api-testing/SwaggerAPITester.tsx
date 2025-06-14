import React, { useState, useEffect } from "react";
import {
  Play,
  Code,
  Server,
  Database,
  CheckCircle,
  XCircle,
  AlertCircle,
  Copy,
  Download,
  Upload,
  RefreshCw,
  Settings,
  Book,
  Zap,
} from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { apiService } from "../../services/api";

interface APIEndpoint {
  id: string;
  name: string;
  method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
  path: string;
  description: string;
  service: string;
  parameters?: APIParameter[];
  requestBody?: any;
  responses?: Record<string, any>;
  tags?: string[];
}

interface APIParameter {
  name: string;
  type: "string" | "number" | "boolean" | "object";
  required: boolean;
  description: string;
  example?: any;
  enum?: string[];
}

interface TestResult {
  endpoint: string;
  method: string;
  status: number;
  responseTime: number;
  success: boolean;
  response?: any;
  error?: string;
  timestamp: Date;
}

export const SwaggerAPITester: React.FC = () => {
  const { user } = useAuth();
  const [selectedService, setSelectedService] = useState<string>("all");
  const [selectedEndpoint, setSelectedEndpoint] = useState<APIEndpoint | null>(
    null,
  );
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [requestBody, setRequestBody] = useState<string>("{}");
  const [parameters, setParameters] = useState<Record<string, any>>({});
  const [showSwaggerUI, setShowSwaggerUI] = useState(false);

  // Predefined API endpoints based on your microservices
  const apiEndpoints: APIEndpoint[] = [
    // User Service Endpoints
    {
      id: "users-get-all",
      name: "Get All Users",
      method: "GET",
      path: "/api/v1/users",
      description: "Retrieve all users with optional filtering",
      service: "user-service",
      parameters: [
        {
          name: "page",
          type: "number",
          required: false,
          description: "Page number (0-based)",
          example: 0,
        },
        {
          name: "size",
          type: "number",
          required: false,
          description: "Page size",
          example: 10,
        },
        {
          name: "role",
          type: "string",
          required: false,
          description: "Filter by role",
          example: "PARTNER_ADMIN",
        },
        {
          name: "status",
          type: "string",
          required: false,
          description: "Filter by status",
          example: "active",
        },
      ],

      tags: ["Users", "CRUD"],
    },
    {
      id: "users-create",
      name: "Create User",
      method: "POST",
      path: "/api/v1/users",
      description: "Create a new user account",
      service: "user-service",
      requestBody: {
        username: "testuser",
        email: "test@example.com",
        firstName: "Test",
        lastName: "User",
        password: "SecurePass123!",
        confirmPassword: "SecurePass123!",
        roles: ["PARTNER_USER"],
        enabled: true,
      },
      tags: ["Users", "CRUD"],
    },
    {
      id: "users-get-by-id",
      name: "Get User by ID",
      method: "GET",
      path: "/api/v1/users/{id}",
      description: "Retrieve a specific user by ID",
      service: "user-service",
      parameters: [
        {
          name: "id",
          type: "string",
          required: true,
          description: "User ID",
          example: "1",
        },
      ],

      tags: ["Users", "CRUD"],
    },
    {
      id: "auth-login",
      name: "User Login",
      method: "POST",
      path: "/api/v1/auth/login",
      description: "Authenticate user and get access token",
      service: "user-service",
      requestBody: {
        username: "testuser@uhuru-travel.com",
        password: "password123",
        rememberMe: false,
      },
      tags: ["Authentication"],
    },
    {
      id: "partners-get-all",
      name: "Get All Partners",
      method: "GET",
      path: "/api/v1/partners",
      description: "Retrieve all partners",
      service: "partner-service",
      parameters: [
        {
          name: "page",
          type: "number",
          required: false,
          description: "Page number",
          example: 0,
        },
        {
          name: "size",
          type: "number",
          required: false,
          description: "Page size",
          example: 10,
        },
      ],

      tags: ["Partners", "CRUD"],
    },
    {
      id: "bookings-get-all",
      name: "Get All Bookings",
      method: "GET",
      path: "/api/v1/bookings",
      description: "Retrieve all bookings",
      service: "booking-service",
      parameters: [
        {
          name: "status",
          type: "string",
          required: false,
          description: "Filter by status",
          example: "CONFIRMED",
        },
        {
          name: "partnerId",
          type: "number",
          required: false,
          description: "Filter by partner",
          example: 1,
        },
      ],

      tags: ["Bookings", "CRUD"],
    },
    {
      id: "dashboard-stats",
      name: "Get Dashboard Statistics",
      method: "GET",
      path: "/api/v1/dashboard/stats",
      description: "Get dashboard statistics and metrics",
      service: "user-service",
      tags: ["Dashboard", "Analytics"],
    },
  ];

  const services = Array.from(new Set(apiEndpoints.map((ep) => ep.service)));
  const filteredEndpoints = apiEndpoints.filter(
    (endpoint) =>
      selectedService === "all" || endpoint.service === selectedService,
  );

  const executeTest = async (endpoint: APIEndpoint) => {
    setLoading(true);
    const startTime = Date.now();

    try {
      let url = endpoint.path;

      // Replace path parameters
      if (endpoint.parameters) {
        endpoint.parameters.forEach((param) => {
          if (param.required && parameters[param.name]) {
            url = url.replace(`{${param.name}}`, parameters[param.name]);
          }
        });
      }

      // Add query parameters for GET requests
      if (endpoint.method === "GET" && endpoint.parameters) {
        const queryParams = new URLSearchParams();
        endpoint.parameters.forEach((param) => {
          if (
            parameters[param.name] !== undefined &&
            parameters[param.name] !== ""
          ) {
            queryParams.append(param.name, parameters[param.name]);
          }
        });
        if (queryParams.toString()) {
          url += `?${queryParams.toString()}`;
        }
      }

      let response;
      const responseTime = Date.now() - startTime;

      switch (endpoint.method) {
        case "GET":
          response = await apiService.get(url);
          break;
        case "POST":
          response = await apiService.post(url, JSON.parse(requestBody));
          break;
        case "PUT":
          response = await apiService.put(url, JSON.parse(requestBody));
          break;
        case "DELETE":
          response = await apiService.delete(url);
          break;
        case "PATCH":
          response = await apiService.patch(url, JSON.parse(requestBody));
          break;
      }

      const result: TestResult = {
        endpoint: endpoint.name,
        method: endpoint.method,
        status: 200,
        responseTime,
        success: true,
        response,
        timestamp: new Date(),
      };

      setTestResults((prev) => [result, ...prev.slice(0, 49)]);
    } catch (error: any) {
      const responseTime = Date.now() - startTime;
      const result: TestResult = {
        endpoint: endpoint.name,
        method: endpoint.method,
        status: error.status || 0,
        responseTime,
        success: false,
        error: error.message || "Unknown error",
        timestamp: new Date(),
      };

      setTestResults((prev) => [result, ...prev.slice(0, 49)]);
    } finally {
      setLoading(false);
    }
  };

  const runAllTests = async () => {
    setLoading(true);
    setTestResults([]);

    for (const endpoint of filteredEndpoints) {
      if (endpoint.method === "GET") {
        await executeTest(endpoint);
        await new Promise((resolve) => setTimeout(resolve, 500));
      }
    }

    setLoading(false);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const exportResults = () => {
    const data = JSON.stringify(testResults, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `api-test-results-${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  useEffect(() => {
    if (selectedEndpoint?.requestBody) {
      setRequestBody(JSON.stringify(selectedEndpoint.requestBody, null, 2));
    }
    if (selectedEndpoint?.parameters) {
      const defaultParams: Record<string, any> = {};
      selectedEndpoint.parameters.forEach((param) => {
        if (param.example !== undefined) {
          defaultParams[param.name] = param.example;
        }
      });
      setParameters(defaultParams);
    }
  }, [selectedEndpoint]);

  return (
    <div className="space-y-6" data-oid="7vfi.be">
      {/* Header */}
      <div className="flex items-center justify-between" data-oid="hyqjan7">
        <div data-oid="lwmkfj1">
          <h1 className="text-3xl font-bold text-gray-900" data-oid="mrjjorc">
            API Testing & Documentation
          </h1>
          <p className="text-gray-600 mt-2" data-oid="5t67qgl">
            Test and explore all microservice endpoints with Swagger-like
            interface
          </p>
        </div>
        <div className="flex items-center space-x-3" data-oid="0ue25ou">
          <button
            onClick={() => setShowSwaggerUI(!showSwaggerUI)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
            data-oid="3e8m.c2"
          >
            <Book className="h-4 w-4" data-oid="p4r2i9f" />
            <span data-oid="-m:yeb9">
              {showSwaggerUI ? "Hide" : "Show"} Swagger UI
            </span>
          </button>
          <button
            onClick={runAllTests}
            disabled={loading}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 disabled:opacity-50"
            data-oid="0pqe7rj"
          >
            <Zap className="h-4 w-4" data-oid="9_yh:g6" />
            <span data-oid="tscrv-.">Run All GET Tests</span>
          </button>
          <button
            onClick={exportResults}
            className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
            data-oid="yu7l_29"
          >
            <Download className="h-4 w-4" data-oid="cbrvw1b" />
            <span data-oid="h75-kja">Export Results</span>
          </button>
        </div>
      </div>

      {/* Service Filter */}
      <div className="flex items-center space-x-4" data-oid="6jty0fe">
        <label className="text-sm font-medium text-gray-700" data-oid="o0xyuyr">
          Filter by Service:
        </label>
        <select
          value={selectedService}
          onChange={(e) => setSelectedService(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500 focus:border-transparent"
          data-oid="6.y_sfq"
        >
          <option value="all" data-oid="442wt-q">
            All Services
          </option>
          {services.map((service) => (
            <option key={service} value={service} data-oid="1tmhzhe">
              {service
                .replace("-", " ")
                .replace(/\b\w/g, (l) => l.toUpperCase())}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" data-oid="usqwrlj">
        {/* Endpoints List */}
        <div className="space-y-4" data-oid="_0gljy7">
          <h2
            className="text-xl font-semibold text-gray-900"
            data-oid="ry0h2fu"
          >
            API Endpoints
          </h2>
          <div
            className="space-y-2 max-h-96 overflow-y-auto"
            data-oid="5is._dh"
          >
            {filteredEndpoints.map((endpoint) => (
              <div
                key={endpoint.id}
                onClick={() => setSelectedEndpoint(endpoint)}
                className={`p-4 border rounded-lg cursor-pointer transition-all ${
                  selectedEndpoint?.id === endpoint.id
                    ? "border-teal-500 bg-teal-50"
                    : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                }`}
                data-oid="mje50b2"
              >
                <div
                  className="flex items-center justify-between"
                  data-oid="emt3gos"
                >
                  <div
                    className="flex items-center space-x-3"
                    data-oid="c.cyw7s"
                  >
                    <span
                      className={`px-2 py-1 text-xs font-medium rounded ${
                        endpoint.method === "GET"
                          ? "bg-green-100 text-green-800"
                          : endpoint.method === "POST"
                            ? "bg-blue-100 text-blue-800"
                            : endpoint.method === "PUT"
                              ? "bg-yellow-100 text-yellow-800"
                              : endpoint.method === "DELETE"
                                ? "bg-red-100 text-red-800"
                                : "bg-gray-100 text-gray-800"
                      }`}
                      data-oid="fm0-.v5"
                    >
                      {endpoint.method}
                    </span>
                    <span
                      className="font-medium text-gray-900"
                      data-oid="jeb5nmk"
                    >
                      {endpoint.name}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500" data-oid="weuw1j-">
                    {endpoint.service}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mt-1" data-oid=":sn9gj:">
                  {endpoint.description}
                </p>
                <p
                  className="text-xs text-gray-500 mt-1 font-mono"
                  data-oid="wvvrijk"
                >
                  {endpoint.path}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Test Interface */}
        <div className="space-y-4" data-oid="jpw4duu">
          {selectedEndpoint ? (
            <>
              <div
                className="flex items-center justify-between"
                data-oid="n1vteq3"
              >
                <h2
                  className="text-xl font-semibold text-gray-900"
                  data-oid="e20vc-."
                >
                  Test Endpoint
                </h2>
                <button
                  onClick={() => executeTest(selectedEndpoint)}
                  disabled={loading}
                  className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 disabled:opacity-50"
                  data-oid="4ib2jmu"
                >
                  <Play className="h-4 w-4" data-oid="xvrpjkn" />
                  <span data-oid=":8b965q">
                    {loading ? "Testing..." : "Execute Test"}
                  </span>
                </button>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg" data-oid="_gv46b8">
                <div
                  className="flex items-center space-x-2 mb-2"
                  data-oid="l1tsdpg"
                >
                  <span
                    className={`px-2 py-1 text-xs font-medium rounded ${
                      selectedEndpoint.method === "GET"
                        ? "bg-green-100 text-green-800"
                        : selectedEndpoint.method === "POST"
                          ? "bg-blue-100 text-blue-800"
                          : selectedEndpoint.method === "PUT"
                            ? "bg-yellow-100 text-yellow-800"
                            : selectedEndpoint.method === "DELETE"
                              ? "bg-red-100 text-red-800"
                              : "bg-gray-100 text-gray-800"
                    }`}
                    data-oid="7uzou3k"
                  >
                    {selectedEndpoint.method}
                  </span>
                  <span className="font-mono text-sm" data-oid="ux6_z4b">
                    {selectedEndpoint.path}
                  </span>
                </div>
                <p className="text-sm text-gray-600" data-oid="9igann_">
                  {selectedEndpoint.description}
                </p>
              </div>

              {/* Parameters */}
              {selectedEndpoint.parameters &&
                selectedEndpoint.parameters.length > 0 && (
                  <div data-oid="8ya2xnz">
                    <h3
                      className="text-lg font-medium text-gray-900 mb-2"
                      data-oid="zod_cd9"
                    >
                      Parameters
                    </h3>
                    <div className="space-y-3" data-oid="d.247tq">
                      {selectedEndpoint.parameters.map((param) => (
                        <div key={param.name} data-oid="r1vbc4-">
                          <label
                            className="block text-sm font-medium text-gray-700 mb-1"
                            data-oid="eam470w"
                          >
                            {param.name}{" "}
                            {param.required && (
                              <span className="text-red-500" data-oid="zqxlz27">
                                *
                              </span>
                            )}
                          </label>
                          <input
                            type={param.type === "number" ? "number" : "text"}
                            value={parameters[param.name] || ""}
                            onChange={(e) =>
                              setParameters((prev) => ({
                                ...prev,
                                [param.name]: e.target.value,
                              }))
                            }
                            placeholder={
                              param.example?.toString() || param.description
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                            data-oid="62cv80u"
                          />

                          <p
                            className="text-xs text-gray-500 mt-1"
                            data-oid="_cj9xur"
                          >
                            {param.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              {/* Request Body */}
              {selectedEndpoint.requestBody && (
                <div data-oid="p4np74g">
                  <h3
                    className="text-lg font-medium text-gray-900 mb-2"
                    data-oid="t:j1la."
                  >
                    Request Body
                  </h3>
                  <textarea
                    value={requestBody}
                    onChange={(e) => setRequestBody(e.target.value)}
                    rows={8}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent font-mono text-sm"
                    placeholder="Enter JSON request body..."
                    data-oid="phr1bzp"
                  />
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-12 text-gray-500" data-oid="o_y2dos">
              <Server
                className="h-12 w-12 mx-auto mb-4 text-gray-400"
                data-oid="5msxycx"
              />
              <p data-oid="1qt3yhj">Select an endpoint to test</p>
            </div>
          )}
        </div>
      </div>

      {/* Test Results */}
      {testResults.length > 0 && (
        <div className="space-y-4" data-oid="uo50j6l">
          <div className="flex items-center justify-between" data-oid="5:jwl5u">
            <h2
              className="text-xl font-semibold text-gray-900"
              data-oid="l5ocf:u"
            >
              Test Results
            </h2>
            <button
              onClick={() => setTestResults([])}
              className="text-gray-600 hover:text-gray-800"
              data-oid=":9_26_e"
            >
              Clear Results
            </button>
          </div>
          <div
            className="space-y-2 max-h-96 overflow-y-auto"
            data-oid="99-a1t-"
          >
            {testResults.map((result, index) => (
              <div
                key={index}
                className={`p-4 border rounded-lg ${
                  result.success
                    ? "border-green-200 bg-green-50"
                    : "border-red-200 bg-red-50"
                }`}
                data-oid="sf0rtco"
              >
                <div
                  className="flex items-center justify-between"
                  data-oid="56n88rj"
                >
                  <div
                    className="flex items-center space-x-3"
                    data-oid="lirvfri"
                  >
                    {result.success ? (
                      <CheckCircle
                        className="h-5 w-5 text-green-600"
                        data-oid="9ql-i2m"
                      />
                    ) : (
                      <XCircle
                        className="h-5 w-5 text-red-600"
                        data-oid="bkw14j4"
                      />
                    )}
                    <span className="font-medium" data-oid="-ak:8n5">
                      {result.endpoint}
                    </span>
                    <span
                      className={`px-2 py-1 text-xs font-medium rounded ${
                        result.method === "GET"
                          ? "bg-green-100 text-green-800"
                          : result.method === "POST"
                            ? "bg-blue-100 text-blue-800"
                            : result.method === "PUT"
                              ? "bg-yellow-100 text-yellow-800"
                              : result.method === "DELETE"
                                ? "bg-red-100 text-red-800"
                                : "bg-gray-100 text-gray-800"
                      }`}
                      data-oid="hd_f4m3"
                    >
                      {result.method}
                    </span>
                  </div>
                  <div
                    className="flex items-center space-x-2"
                    data-oid="j:yod3:"
                  >
                    <span className="text-sm text-gray-600" data-oid="s5-v0ut">
                      {result.responseTime}ms
                    </span>
                    <span
                      className={`text-sm font-medium ${
                        result.success ? "text-green-600" : "text-red-600"
                      }`}
                      data-oid="y5mmbo0"
                    >
                      {result.status}
                    </span>
                    <button
                      onClick={() =>
                        copyToClipboard(
                          JSON.stringify(
                            result.response || result.error,
                            null,
                            2,
                          ),
                        )
                      }
                      className="text-gray-400 hover:text-gray-600"
                      data-oid="3d9g4rp"
                    >
                      <Copy className="h-4 w-4" data-oid="vc8dgzv" />
                    </button>
                  </div>
                </div>
                {result.error && (
                  <p className="text-sm text-red-600 mt-2" data-oid="v.ix54k">
                    {result.error}
                  </p>
                )}
                {result.response && (
                  <details className="mt-2" data-oid="dta9_ep">
                    <summary
                      className="text-sm text-gray-600 cursor-pointer"
                      data-oid="5ob4535"
                    >
                      View Response
                    </summary>
                    <pre
                      className="text-xs bg-white p-2 rounded border mt-1 overflow-x-auto"
                      data-oid="yx-ljun"
                    >
                      {JSON.stringify(result.response, null, 2)}
                    </pre>
                  </details>
                )}
                <p className="text-xs text-gray-500 mt-2" data-oid="2jkzigz">
                  {result.timestamp.toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Swagger UI Embed */}
      {showSwaggerUI && (
        <div className="space-y-4" data-oid="ae---9v">
          <h2
            className="text-xl font-semibold text-gray-900"
            data-oid="yq62te7"
          >
            Swagger UI Documentation
          </h2>
          <div className="bg-white border rounded-lg p-4" data-oid="db42afu">
            <div className="text-center py-8 text-gray-500" data-oid="s6c9yhs">
              <Book
                className="h-12 w-12 mx-auto mb-4 text-gray-400"
                data-oid="zcc.95u"
              />
              <p className="mb-4" data-oid="fmis5wb">
                Swagger UI will be embedded here when backend services are
                running
              </p>
              <div className="space-y-2 text-sm" data-oid="ub183_v">
                <p data-oid="hbfoh59">
                  <strong data-oid="a29rwbl">User Service:</strong>{" "}
                  http://localhost:8150/swagger-ui.html
                </p>
                <p data-oid="atx6f3z">
                  <strong data-oid="168crxh">Partner Service:</strong>{" "}
                  http://localhost:8120/swagger-ui.html
                </p>
                <p data-oid="jw6:6gz">
                  <strong data-oid="lh.s-ar">Booking Service:</strong>{" "}
                  http://localhost:8130/swagger-ui.html
                </p>
                <p data-oid="e6v8vr7">
                  <strong data-oid="x4txo6f">Product Service:</strong>{" "}
                  http://localhost:8110/swagger-ui.html
                </p>
                <p data-oid="w316hnb">
                  <strong data-oid=".g175fh">Lookup Service:</strong>{" "}
                  http://localhost:8100/swagger-ui.html
                </p>
                <p data-oid="50-cpa9">
                  <strong data-oid="v064enb">Resource Service:</strong>{" "}
                  http://localhost:8160/swagger-ui.html
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
