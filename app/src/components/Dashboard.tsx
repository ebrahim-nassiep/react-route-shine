import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Sidebar from "@/components/Sidebar";
import ThemeToggle from "@/components/ThemeToggle";

export default function Dashboard() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { user } = useAuth();

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900"
      data-oid="2qd4wl1"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10" data-oid="obq3q3:">
        <div
          className="absolute inset-0 bg-gradient-to-br from-blue-200/20 to-purple-200/20 dark:from-blue-900/20 dark:to-purple-900/20"
          data-oid="fp6bt87"
        ></div>
      </div>

      {/* Sidebar */}
      <Sidebar
        isCollapsed={sidebarCollapsed}
        onToggle={toggleSidebar}
        data-oid=":z09mq6"
      />

      {/* Main Content */}
      <div
        className={`flex flex-col min-h-screen relative z-10 transition-all duration-300 ${
          sidebarCollapsed ? "ml-16" : "ml-60"
        }`}
        data-oid="229nhy9"
      >
        {/* Header */}
        <header
          className="sticky top-0 bg-white/95 dark:bg-slate-800/50 border-b-2 border-slate-300 dark:border-slate-700 backdrop-blur-sm px-5 py-3 shadow-sm z-30"
          data-oid="1p6:qv2"
        >
          <div className="flex items-center justify-between" data-oid="tjqzd.p">
            <div data-oid="a9hlqnq">
              <h1
                className="text-xl font-bold text-slate-900 dark:text-white"
                data-oid=":769dl1"
              >
                Dashboard
              </h1>
              <p
                className="text-slate-700 dark:text-gray-300"
                data-oid="pbd2ovm"
              >
                Welcome back, {user?.firstName}!
              </p>
            </div>
            <ThemeToggle
              className="text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white border border-slate-300 dark:border-slate-600 shadow-sm"
              data-oid="w0q7bbr"
            />
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 p-6" data-oid="rxsqsqv">
          {/* Overview Stats */}
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
            data-oid="4:4qs8f"
          >
            <Card
              className="bg-white/95 dark:bg-slate-800/50 border-slate-300 dark:border-slate-700 backdrop-blur-sm shadow-lg hover:shadow-xl transition-shadow"
              data-oid="pc:njbq"
            >
              <CardHeader
                className="pb-2 border-b border-slate-200 dark:border-slate-700"
                data-oid=".njae7t"
              >
                <CardTitle
                  className="text-sm font-medium text-slate-700 dark:text-gray-300"
                  data-oid="7sr64k1"
                >
                  Total Partners
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4" data-oid="5c9f.77">
                <div
                  className="text-3xl font-bold text-slate-900 dark:text-white"
                  data-oid="n2188mi"
                >
                  3
                </div>
                <p
                  className="text-xs text-slate-600 dark:text-gray-400 mt-1"
                  data-oid="i.f63t_"
                >
                  $0.00
                </p>
              </CardContent>
            </Card>

            <Card
              className="bg-white/95 dark:bg-slate-800/50 border-slate-300 dark:border-slate-700 backdrop-blur-sm shadow-lg hover:shadow-xl transition-shadow"
              data-oid="g7lit8."
            >
              <CardHeader
                className="pb-2 border-b border-slate-200 dark:border-slate-700"
                data-oid="f0rmcnp"
              >
                <CardTitle
                  className="text-sm font-medium text-slate-700 dark:text-gray-300"
                  data-oid="hzpwtye"
                >
                  Total Users
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4" data-oid="ahuq00z">
                <div
                  className="text-3xl font-bold text-slate-900 dark:text-white"
                  data-oid=".ioa8ks"
                >
                  6
                </div>
                <p
                  className="text-xs text-slate-600 dark:text-gray-400 mt-1"
                  data-oid="19lrgf_"
                >
                  $0.00
                </p>
              </CardContent>
            </Card>

            <Card
              className="bg-white/95 dark:bg-slate-800/50 border-slate-300 dark:border-slate-700 backdrop-blur-sm shadow-lg hover:shadow-xl transition-shadow"
              data-oid="aypasz3"
            >
              <CardHeader
                className="pb-2 border-b border-slate-200 dark:border-slate-700"
                data-oid="9eg30d0"
              >
                <CardTitle
                  className="text-sm font-medium text-slate-700 dark:text-gray-300"
                  data-oid="6kqcvvc"
                >
                  Active Agents
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4" data-oid="q4o.4_h">
                <div
                  className="text-3xl font-bold text-slate-900 dark:text-white"
                  data-oid="6q891ft"
                >
                  3
                </div>
                <p
                  className="text-xs text-slate-600 dark:text-gray-400 mt-1"
                  data-oid="ka9bzo4"
                >
                  $0.00
                </p>
              </CardContent>
            </Card>

            <Card
              className="bg-white/95 dark:bg-slate-800/50 border-slate-300 dark:border-slate-700 backdrop-blur-sm shadow-lg hover:shadow-xl transition-shadow"
              data-oid="u3nbpxh"
            >
              <CardHeader
                className="pb-2 border-b border-slate-200 dark:border-slate-700"
                data-oid="3z508_l"
              >
                <CardTitle
                  className="text-sm font-medium text-slate-700 dark:text-gray-300"
                  data-oid="2cz_qzn"
                >
                  Total Operators
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4" data-oid="thr1gbz">
                <div
                  className="text-3xl font-bold text-slate-900 dark:text-white"
                  data-oid="b_ngp_v"
                >
                  2
                </div>
                <p
                  className="text-xs text-slate-600 dark:text-gray-400 mt-1"
                  data-oid="dsg.5-d"
                >
                  $0.00
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Revenue by Product Category */}
          <div className="mb-8" data-oid="kt11iv8">
            <h3
              className="text-lg font-semibold text-slate-900 dark:text-white mb-4"
              data-oid="j.ps-o_"
            >
              Revenue by Product Category
            </h3>
            <div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
              data-oid=":phs7gv"
            >
              {[
                { name: "Activities & Extras", amount: "R0.00" },
                { name: "Chauffeur Drive Services", amount: "R0.00" },
                { name: "Coach Charter", amount: "R0.00" },
                { name: "Escorted Day Tours", amount: "R0.00" },
                { name: "Meet & Greet", amount: "R0.00" },
                { name: "Multi Centre Holidays", amount: "R0.00" },
                { name: "Private Transfer Services", amount: "R0.00" },
                { name: "Vehicle and Guide Charter", amount: "R0.00" },
              ].map((category) => (
                <Card
                  key={category.name}
                  className="bg-white/95 dark:bg-slate-800/50 border-slate-300 dark:border-slate-700 backdrop-blur-sm shadow-md hover:shadow-lg transition-shadow"
                  data-oid="t.oksk7"
                >
                  <CardContent className="p-4" data-oid="6q.-is9">
                    <p
                      className="text-sm text-slate-700 dark:text-gray-300 mb-2 font-medium"
                      data-oid="f3iijd9"
                    >
                      {category.name}
                    </p>
                    <p
                      className="text-2xl font-bold text-slate-900 dark:text-white"
                      data-oid="rc4zmbg"
                    >
                      {category.amount}
                    </p>
                    <p
                      className="text-xs text-slate-600 dark:text-gray-400"
                      data-oid="2il5_-m"
                    >
                      $0.00
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Revenue by Region */}
          <div className="mb-8" data-oid="3gm454i">
            <h3
              className="text-lg font-semibold text-slate-900 dark:text-white mb-4"
              data-oid="qhs5h9s"
            >
              Revenue by Region
            </h3>
            <div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
              data-oid="jydin3n"
            >
              {[
                { name: "Cape Town", amount: "R8,385.00" },
                { name: "Durban", amount: "R24,995.00" },
                { name: "Garden Route", amount: "R36,560.00" },
                { name: "Hazyview", amount: "R38,895.00" },
                { name: "Hoedspruit", amount: "R43,172.00" },
                { name: "Johannesburg", amount: "R41,099.00" },
                { name: "Kasane", amount: "R22,897.00" },
                { name: "Livingstone", amount: "R8,280.00" },
                { name: "Port Elizabeth", amount: "R29,558.00" },
                { name: "Victoria Falls", amount: "R11,077.00" },
                { name: "Windhoek", amount: "R14,775.00" },
              ].map((region) => (
                <Card
                  key={region.name}
                  className="bg-white/95 dark:bg-slate-800/50 border-slate-300 dark:border-slate-700 backdrop-blur-sm shadow-md hover:shadow-lg transition-shadow"
                  data-oid="rg7x3ww"
                >
                  <CardContent className="p-4" data-oid="dxnolxv">
                    <p
                      className="text-sm text-slate-700 dark:text-gray-300 mb-2 font-medium"
                      data-oid=":e_b1r0"
                    >
                      {region.name}
                    </p>
                    <p
                      className="text-2xl font-bold text-slate-900 dark:text-white"
                      data-oid="1_xnsx1"
                    >
                      {region.amount}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
