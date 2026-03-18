import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import {
  MapPin,
  ChevronLeft,
  ChevronRight,
  LogOut,
  User,
  Home,
  Users,
  Building,
  UserCheck,
  UserCog,
} from "lucide-react";

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

const navItems = [
  { path: "/dashboard", label: "Dashboard", icon: Home },
  { path: "/users", label: "Users", icon: Users },
  { path: "/partners", label: "Partners", icon: Building },
  { path: "/agents", label: "Agents", icon: UserCheck },
  { path: "/operators", label: "Operators", icon: UserCog },
];

export default function Sidebar({ isCollapsed, onToggle }: SidebarProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div
      className={`bg-card/95 border-r border-border backdrop-blur-sm transition-all duration-300 shadow-lg ${
        isCollapsed ? "w-16" : "w-60"
      } flex flex-col h-screen fixed left-0 top-0 z-40`}
    >
      {/* Header */}
      <div className="p-3 border-b border-border flex-shrink-0">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <div className="flex items-center space-x-2">
              <div className="p-1 bg-primary/10 rounded-lg">
                <MapPin className="h-5 w-5 text-primary" />
              </div>
              <span className="font-bold text-base text-foreground">Uhuru Travel</span>
            </div>
          )}
          {isCollapsed && (
            <div className="p-1 bg-primary/10 rounded-lg mx-auto">
              <MapPin className="h-5 w-5 text-primary" />
            </div>
          )}
          <Button variant="ghost" size="sm" onClick={onToggle} className="p-1 h-7 w-7">
            {isCollapsed ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
          </Button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center px-2.5 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                isActive
                  ? "bg-primary/10 text-primary border border-primary/30"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground border border-transparent"
              } ${isCollapsed ? "justify-center" : "justify-start"}`}
              title={isCollapsed ? item.label : undefined}
            >
              <item.icon className={`h-4 w-4 ${isCollapsed ? "" : "mr-2.5"} flex-shrink-0`} />
              {!isCollapsed && <span className="truncate">{item.label}</span>}
            </button>
          );
        })}
      </nav>

      {/* User Section */}
      <div className="border-t border-border p-3 flex-shrink-0 mt-auto">
        {!isCollapsed ? (
          <div className="space-y-2.5">
            <div className="flex items-center space-x-2.5 p-1.5 bg-muted rounded-lg">
              <div className="h-7 w-7 bg-primary/10 rounded-full flex items-center justify-center">
                <User className="h-3.5 w-3.5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {user?.firstName} {user?.lastName}
                </p>
                <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={logout} className="w-full justify-start text-muted-foreground hover:text-foreground">
              <LogOut className="h-3.5 w-3.5 mr-1.5" />
              Sign Out
            </Button>
          </div>
        ) : (
          <div className="space-y-1.5">
            <Button variant="ghost" size="sm" className="w-full p-1.5" title="Profile">
              <User className="h-3.5 w-3.5" />
            </Button>
            <Button variant="ghost" size="sm" onClick={logout} className="w-full p-1.5" title="Sign Out">
              <LogOut className="h-3.5 w-3.5" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
