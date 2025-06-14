import React, { useState, useEffect } from "react";
import {
  Play,
  Square,
  CheckCircle,
  XCircle,
  Clock,
  Download,
  Trash2,
  AlertTriangle,
  Activity,
  Database,
  Users,
  Building,
  Calendar,
} from "lucide-react";
import {
  apiTestService,
  type TestSession,
  type TestSuite,
  type TestResult,
} from "../services/apiTestService";

export default function ApiEndToEndTest() {
  const [testSession, setTestSession] = useState<TestSession | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [selectedSuite, setSelectedSuite] = useState<string | null>(null);

  useEffect(() => {
    apiTestService.setProgressCallback((session) => {
      setTestSession(session);
    });
  }, []);

  const handleStartTests = async () => {
    setIsRunning(true);
    setTestSession(null);
    setSelectedSuite(null);

    try {
      await apiTestService.runFullTestSuite();
    } catch (error) {
      console.error("Test suite failed:", error);
    } finally {
      setIsRunning(false);
    }
  };

  const handleStopTests = () => {
    setIsRunning(false);
    // In a real implementation, you would cancel ongoing requests
  };

  const handleExportResults = () => {
    if (!testSession) return;

    const results = apiTestService.exportResults();
    const blob = new Blob([results], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `api-test-results-${testSession.id}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCleanupData = async () => {
    if (!testSession) return;

    try {
      await apiTestService.cleanupTestData();
      alert("Test data cleanup completed (simulated)");
    } catch (error) {
      console.error("Cleanup failed:", error);
      alert("Cleanup failed: " + (error as Error).message);
    }
  };

  const getStatusIcon = (status: TestResult["status"]) => {
    switch (status) {
      case "pending":
        return <Clock className="h-4 w-4 text-gray-400" data-oid="tur:kxb" />;
      case "success":
        return (
          <CheckCircle className="h-4 w-4 text-green-500" data-oid="57jn7u-" />
        );
      case "failed":
        return <XCircle className="h-4 w-4 text-red-500" data-oid="6:xfvco" />;
      default:
        return (
          <AlertTriangle
            className="h-4 w-4 text-yellow-500"
            data-oid="azqpp6j"
          />
        );
    }
  };

  const getSuiteIcon = (suiteName: string) => {
    switch (suiteName) {
      case "User Service":
        return <Users className="h-5 w-5" data-oid="uvgbag_" />;
      case "Partner Service":
        return <Building className="h-5 w-5" data-oid="2cnv954" />;
      case "Booking Service":
        return <Calendar className="h-5 w-5" data-oid="n36_oxq" />;
      default:
        return <Database className="h-5 w-5" data-oid="fyovh6w" />;
    }
  };

  const getStatusColor = (status: TestResult["status"]) => {
    switch (status) {
      case "success":
        return "text-green-600 bg-green-50 border-green-200";
      case "failed":
        return "text-red-600 bg-red-50 border-red-200";
      case "pending":
        return "text-gray-600 bg-gray-50 border-gray-200";
      default:
        return "text-yellow-600 bg-yellow-50 border-yellow-200";
    }
  };

  const formatDuration = (startTime: string, endTime?: string) => {
    const start = new Date(startTime).getTime();
    const end = endTime ? new Date(endTime).getTime() : Date.now();
    const duration = Math.round((end - start) / 1000);
    return `${duration}s`;
  };

  return (
    <div className="space-y-6 p-4 lg:p-6 max-w-7xl" data-oid=".2qlztx">
      {/* Header */}
      <div className="flex items-center justify-between" data-oid="jd_s9jg">
        <div data-oid="d45.rse">
          <h1
            className="text-3xl font-bold text-foreground flex items-center gap-3"
            data-oid="g5-jl12"
          >
            <Activity className="h-8 w-8 text-primary" data-oid=":s3-frn" />
            End-to-End API Testing
          </h1>
          <p className="text-muted-foreground mt-2" data-oid="um4gk7s">
            Comprehensive testing of all microservice APIs with real data
            validation
          </p>
        </div>

        <div className="flex items-center space-x-3" data-oid="_gp6qlw">
          {testSession && (
            <>
              <button
                onClick={handleExportResults}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
                data-oid="jo:syqb"
              >
                <Download className="h-4 w-4" data-oid="1e.t0lo" />
                <span data-oid="3p99ykh">Export Results</span>
              </button>

              <button
                onClick={handleCleanupData}
                className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
                data-oid="wrx84cc"
              >
                <Trash2 className="h-4 w-4" data-oid="m3z2ol8" />
                <span data-oid="xm2m98q">Cleanup Data</span>
              </button>
            </>
          )}

          {!isRunning ? (
            <button
              onClick={handleStartTests}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg flex items-center space-x-2 transition-colors text-lg font-semibold"
              data-oid="53bs5ul"
            >
              <Play className="h-5 w-5" data-oid="41u29eo" />
              <span data-oid="bdkq3w2">Start Full Test Suite</span>
            </button>
          ) : (
            <button
              onClick={handleStopTests}
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg flex items-center space-x-2 transition-colors text-lg font-semibold"
              data-oid="6rhl04q"
            >
              <Square className="h-5 w-5" data-oid="li3qv5a" />
              <span data-oid="tqe55x:">Stop Tests</span>
            </button>
          )}
        </div>
      </div>

      {/* Test Progress Summary */}
      {testSession && (
        <div
          className="bg-card rounded-lg border border-border p-6"
          data-oid="kq1p2hs"
        >
          <div
            className="flex items-center justify-between mb-4"
            data-oid="vi2gr2s"
          >
            <h2
              className="text-xl font-semibold text-foreground"
              data-oid="3.f1kpn"
            >
              Test Session Summary
            </h2>
            <div className="flex items-center space-x-2" data-oid="tsj_h-3">
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  testSession.status === "completed"
                    ? "bg-green-100 text-green-800"
                    : testSession.status === "running"
                      ? "bg-blue-100 text-blue-800"
                      : "bg-red-100 text-red-800"
                }`}
                data-oid="-6-wah3"
              >
                {testSession.status.toUpperCase()}
              </span>
              <span
                className="text-sm text-muted-foreground"
                data-oid="-8hi2o8"
              >
                Duration:{" "}
                {formatDuration(testSession.startTime, testSession.endTime)}
              </span>
            </div>
          </div>

          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4"
            data-oid="1z7r_q_"
          >
            <div className="text-center" data-oid="h2tvvr2">
              <div
                className="text-2xl font-bold text-foreground"
                data-oid="8k1iard"
              >
                {testSession.summary.totalSuites}
              </div>
              <div className="text-sm text-muted-foreground" data-oid="ti3nfba">
                Test Suites
              </div>
            </div>
            <div className="text-center" data-oid="za:bnfu">
              <div
                className="text-2xl font-bold text-foreground"
                data-oid="7xk_3d7"
              >
                {testSession.summary.totalTests}
              </div>
              <div className="text-sm text-muted-foreground" data-oid="6t19fse">
                Total Tests
              </div>
            </div>
            <div className="text-center" data-oid="b-z89n8">
              <div
                className="text-2xl font-bold text-green-600"
                data-oid="t06es9b"
              >
                {testSession.summary.passedTests}
              </div>
              <div className="text-sm text-muted-foreground" data-oid="zkqrz8e">
                Passed
              </div>
            </div>
            <div className="text-center" data-oid="j47icvz">
              <div
                className="text-2xl font-bold text-red-600"
                data-oid="y2hc34h"
              >
                {testSession.summary.failedTests}
              </div>
              <div className="text-sm text-muted-foreground" data-oid="1b15.nj">
                Failed
              </div>
            </div>
          </div>

          {testSession.summary.totalTests > 0 && (
            <div
              className="w-full bg-gray-200 rounded-full h-3"
              data-oid="ad8_asn"
            >
              <div
                className="bg-green-500 h-3 rounded-full transition-all duration-300"
                style={{
                  width: `${(testSession.summary.passedTests / testSession.summary.totalTests) * 100}%`,
                }}
                data-oid="iis2z:m"
              />
            </div>
          )}
        </div>
      )}

      {/* Test Suites */}
      {testSession && testSession.suites.length > 0 && (
        <div className="space-y-4" data-oid=":j94raj">
          <h2
            className="text-xl font-semibold text-foreground"
            data-oid="jadpald"
          >
            Test Suites
          </h2>

          <div
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
            data-oid="svx84nl"
          >
            {testSession.suites.map((suite, index) => (
              <div
                key={index}
                className={`border rounded-lg p-4 cursor-pointer transition-all ${
                  selectedSuite === suite.name
                    ? "border-primary bg-primary/5"
                    : "border-border bg-card hover:border-primary/50"
                }`}
                onClick={() =>
                  setSelectedSuite(
                    selectedSuite === suite.name ? null : suite.name,
                  )
                }
                data-oid="cf1q_rx"
              >
                <div
                  className="flex items-center justify-between mb-3"
                  data-oid="9d9mk7f"
                >
                  <div
                    className="flex items-center space-x-2"
                    data-oid="0_d9qem"
                  >
                    {getSuiteIcon(suite.name)}
                    <h3
                      className="font-semibold text-foreground"
                      data-oid="uwh_b4f"
                    >
                      {suite.name}
                    </h3>
                  </div>
                  <div
                    className={`px-2 py-1 rounded text-xs font-medium ${
                      suite.status === "completed"
                        ? "bg-green-100 text-green-800"
                        : suite.status === "running"
                          ? "bg-blue-100 text-blue-800"
                          : suite.status === "failed"
                            ? "bg-red-100 text-red-800"
                            : "bg-gray-100 text-gray-800"
                    }`}
                    data-oid="iqp2:7m"
                  >
                    {suite.status}
                  </div>
                </div>

                <p
                  className="text-sm text-muted-foreground mb-3"
                  data-oid="sj9eneu"
                >
                  {suite.description}
                </p>

                <div
                  className="flex justify-between text-sm"
                  data-oid="w3ls9vk"
                >
                  <span className="text-green-600" data-oid="a126ilw">
                    {suite.passedTests} passed
                  </span>
                  <span className="text-red-600" data-oid="vi30vw3">
                    {suite.failedTests} failed
                  </span>
                  <span className="text-muted-foreground" data-oid="d6g0e73">
                    {suite.totalTests} total
                  </span>
                </div>

                {suite.totalTests > 0 && (
                  <div
                    className="w-full bg-gray-200 rounded-full h-2 mt-2"
                    data-oid="ye288_n"
                  >
                    <div
                      className="bg-green-500 h-2 rounded-full transition-all duration-300"
                      style={{
                        width: `${(suite.passedTests / suite.totalTests) * 100}%`,
                      }}
                      data-oid="paukdy:"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Detailed Test Results */}
      {selectedSuite && testSession && (
        <div
          className="bg-card rounded-lg border border-border p-6"
          data-oid="v_1giax"
        >
          <h3
            className="text-lg font-semibold text-foreground mb-4"
            data-oid="943bvh8"
          >
            {selectedSuite} - Detailed Results
          </h3>

          <div className="space-y-3" data-oid="z8pcswq">
            {testSession.suites
              .find((suite) => suite.name === selectedSuite)
              ?.tests.map((test, index) => (
                <div
                  key={index}
                  className={`border rounded-lg p-4 ${getStatusColor(test.status)}`}
                  data-oid="quiu1bm"
                >
                  <div
                    className="flex items-center justify-between mb-2"
                    data-oid="gmlp087"
                  >
                    <div
                      className="flex items-center space-x-2"
                      data-oid="5dl91sb"
                    >
                      {getStatusIcon(test.status)}
                      <span className="font-medium" data-oid="4g14_:t">
                        {test.testName}
                      </span>
                    </div>
                    <div
                      className="flex items-center space-x-4 text-sm"
                      data-oid="6upo.5:"
                    >
                      <span className="font-mono" data-oid=".ez097n">
                        {test.method}
                      </span>
                      {test.responseTime && (
                        <span data-oid="dstyu3i">{test.responseTime}ms</span>
                      )}
                    </div>
                  </div>

                  <div
                    className="text-sm text-muted-foreground mb-2"
                    data-oid="aa9-2:h"
                  >
                    {test.endpoint}
                  </div>

                  {test.error && (
                    <div
                      className="bg-red-100 border border-red-200 rounded p-2 text-sm text-red-800"
                      data-oid="vebu:.d"
                    >
                      <strong data-oid="yglzgsa">Error:</strong> {test.error}
                    </div>
                  )}

                  {test.data && test.status === "success" && (
                    <div
                      className="bg-green-100 border border-green-200 rounded p-2 text-sm text-green-800"
                      data-oid="3kcm360"
                    >
                      <strong data-oid="_yo-z87">Success:</strong>{" "}
                      {Array.isArray(test.data)
                        ? `Returned ${test.data.length} items`
                        : "Operation completed successfully"}
                    </div>
                  )}
                </div>
              ))}
          </div>
        </div>
      )}

      {/* Getting Started */}
      {!testSession && !isRunning && (
        <div
          className="bg-blue-50 border border-blue-200 rounded-lg p-6"
          data-oid="fql07-b"
        >
          <h3
            className="text-lg font-semibold text-blue-900 mb-3"
            data-oid="gybi.6k"
          >
            🚀 Ready to Test Your APIs?
          </h3>
          <div className="text-blue-800 space-y-2" data-oid="kdv26p4">
            <p data-oid="ocl1yb0">
              This comprehensive test suite will validate:
            </p>
            <ul
              className="list-disc list-inside space-y-1 ml-4"
              data-oid="jgsx.hf"
            >
              <li data-oid="6ihdoge">
                <strong data-oid="1:3omhx">User Service:</strong>{" "}
                Authentication, user management, roles & permissions
              </li>
              <li data-oid="o1.eqqo">
                <strong data-oid="kz777mm">Partner Service:</strong> Partner
                CRUD operations, agent management
              </li>
              <li data-oid="67ht_68">
                <strong data-oid="u6s5_9:">Booking Service:</strong> Booking
                creation, status updates, statistics
              </li>
              <li data-oid="mfkaywk">
                <strong data-oid="qzshn_m">Location Service:</strong> Cities,
                regions, and location data
              </li>
              <li data-oid="nv3okn9">
                <strong data-oid="dcjk3ti">Product Service:</strong> Product
                categories and management
              </li>
            </ul>
            <p className="mt-3" data-oid="3yduru3">
              <strong data-oid="_9y64lx">Note:</strong> Test data will be
              created during testing. Use the cleanup function to remove test
              data after completion.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
