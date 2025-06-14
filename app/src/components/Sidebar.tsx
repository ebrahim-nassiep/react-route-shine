import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { routes, routeGroups } from "@/config/routes.config";
import {
  MapPin,
  ChevronLeft,
  ChevronRight,
  LogOut,
  User,
  ChevronDown,
} from "lucide-react";

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

// Group routes for organized display
const groupedRoutes = routes.reduce(
  (acc, route) => {
    const group = route.group || "other";
    if (!acc[group]) {
      acc[group] = [];
    }
    acc[group].push(route);
    return acc;
  },
  {} as Record<string, typeof routes>,
);

export default function Sidebar({ isCollapsed, onToggle }: SidebarProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [activeItem, setActiveItem] = useState(location.pathname);

  const [expandedGroups, setExpandedGroups] = useState<string[]>(["core"]);

  const handleNavigation = (href: string) => {
    setActiveItem(href);
    navigate(href);
  };

  const toggleGroup = (group: string) => {
    setExpandedGroups((prev) =>
      prev.includes(group) ? prev.filter((g) => g !== group) : [...prev, group],
    );
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <div
      className={`bg-white/95 dark:bg-slate-800/50 border-r-2 border-slate-300 dark:border-slate-700 backdrop-blur-sm transition-all duration-300 shadow-lg ${
        isCollapsed ? "w-16" : "w-60"
      } flex flex-col h-screen fixed left-0 top-0 z-40`}
      data-oid="eb53.qb"
    >
      {/* Header */}
      <div
        className="p-3 border-b-2 border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/80 flex-shrink-0"
        data-oid="wl:a8v7"
      >
        <div className="flex items-center justify-between" data-oid="ft5z-r_">
          {!isCollapsed && (
            <div className="flex items-center space-x-2" data-oid="zfup8dk">
              <div
                className="p-1 bg-blue-100 dark:bg-blue-600/20 rounded-lg border border-blue-200 dark:border-blue-600/30"
                data-oid="9eypecx"
              >
                <MapPin
                  className="h-5 w-5 text-blue-600 dark:text-blue-400"
                  data-oid="sv3x0xa"
                />
              </div>
              <span
                className="font-bold text-base text-slate-900 dark:text-white"
                data-oid="qoqpg:t"
              >
                Uhuru Travel
              </span>
            </div>
          )}
          {isCollapsed && (
            <div
              className="p-1 bg-blue-100 dark:bg-blue-600/20 rounded-lg border border-blue-200 dark:border-blue-600/30 mx-auto"
              data-oid="dndsmog"
            >
              <MapPin
                className="h-5 w-5 text-blue-600 dark:text-blue-400"
                data-oid=".vmtpvv"
              />
            </div>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggle}
            className="p-1 h-7 w-7 text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700/50 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm"
            data-oid="xgv895d"
          >
            {isCollapsed ? (
              <ChevronRight className="h-3.5 w-3.5" data-oid="67wu971" />
            ) : (
              <ChevronLeft className="h-3.5 w-3.5" data-oid="1q7zap:" />
            )}
          </Button>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav
        className="flex-1 overflow-y-auto py-3 min-h-0 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-slate-300 dark:scrollbar-thumb-slate-600"
        data-oid="t81uu-1"
      >
        <div className="space-y-0.5 px-2" data-oid=".va92y-">
          {routes.map((route) => {
            const Icon = route.icon;
            const isActive = activeItem === route.path;

            return (
              <button
                key={route.path}
                onClick={() => handleNavigation(route.path)}
                className={`w-full flex items-center px-2.5 py-1.5 text-sm font-medium rounded-md transition-all duration-200 ${
                  isActive
                    ? "bg-blue-100 dark:bg-blue-600/20 text-blue-700 dark:text-blue-400 border border-blue-300 dark:border-blue-600/30 shadow-sm"
                    : "text-slate-700 dark:text-gray-300 hover:bg-slate-100 dark:hover:bg-slate-700/50 hover:text-slate-900 dark:hover:text-white hover:shadow-sm border border-transparent hover:border-slate-200 dark:hover:border-slate-600"
                } ${isCollapsed ? "justify-center" : "justify-start"}`}
                title={isCollapsed ? route.label : route.description}
                data-oid="u9s6:2r"
              >
                <Icon
                  className={`h-4 w-4 ${isCollapsed ? "" : "mr-2.5"} flex-shrink-0`}
                  data-oid="cbw5cvw"
                />
                {!isCollapsed && (
                  <span className="truncate" data-oid="zikh89a">
                    {route.label}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* User Profile Section - Fixed at Bottom */}
      <div
        className="border-t-2 border-slate-200 dark:border-slate-700 p-3 flex-shrink-0 mt-auto bg-slate-50/50 dark:bg-slate-800/80"
        data-oid="-u3b880"
      >
        {!isCollapsed ? (
          <div className="space-y-2.5" data-oid="g5.:nfo">
            <div
              className="flex items-center space-x-2.5 p-1.5 bg-white dark:bg-slate-700/50 rounded-lg border border-slate-200 dark:border-slate-600 shadow-sm"
              data-oid="92rqm.r"
            >
              <div
                className="h-7 w-7 bg-blue-100 dark:bg-blue-600/20 rounded-full flex items-center justify-center border border-blue-200 dark:border-blue-600/30"
                data-oid="z:a1fga"
              >
                <User
                  className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400"
                  data-oid="1_zg4d:"
                />
              </div>
              <div className="flex-1 min-w-0" data-oid="-3-an65">
                <p
                  className="text-sm font-medium text-slate-900 dark:text-white truncate"
                  data-oid="8nekyir"
                >
                  {user?.firstName} {user?.lastName}
                </p>
                <p
                  className="text-xs text-slate-600 dark:text-gray-400 truncate"
                  data-oid="c_nd18i"
                >
                  {user?.email}
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="w-full justify-start text-slate-700 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700/50 border border-slate-200 dark:border-slate-600 shadow-sm hover:shadow-md transition-all"
              data-oid="1n5.20t"
            >
              <LogOut className="h-3.5 w-3.5 mr-1.5" data-oid="4cb1uys" />
              Sign Out
            </Button>
          </div>
        ) : (
          <div className="space-y-1.5" data-oid="5qbfg1f">
            <Button
              variant="ghost"
              size="sm"
              className="w-full p-1.5 text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700/50 border border-slate-200 dark:border-slate-600 shadow-sm"
              title="Profile"
              data-oid="gc8y7c_"
            >
              <User className="h-3.5 w-3.5" data-oid="yn-g:1j" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="w-full p-1.5 text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700/50 border border-slate-200 dark:border-slate-600 shadow-sm"
              title="Sign Out"
              data-oid="h7ktgh5"
            >
              <LogOut className="h-3.5 w-3.5" data-oid="vj5abtb" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
