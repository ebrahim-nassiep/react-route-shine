
import React from 'react';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import {
  Home,
  Users,
  UserCheck,
  Briefcase,
  Car,
  DollarSign,
  Truck,
  Wrench,
  MapPin,
  Map,
  Building,
  Package,
  Layers,
  ShoppingCart,
  Calculator,
  Calendar,
  Settings,
  UserCog,
} from "lucide-react";

const menuItems = [
  {
    title: "Dashboard",
    icon: Home,
    url: "/",
  },
  {
    title: "Users",
    icon: Users,
    url: "/users",
  },
  {
    title: "Partners",
    icon: Briefcase,
    url: "/partners",
  },
  {
    title: "Agents",
    icon: UserCheck,
    url: "/agents",
  },
  {
    title: "Operators",
    icon: UserCog,
    url: "/operators",
  },
];

const managementItems = [
  {
    title: "Resources",
    icon: Package,
    url: "/resources",
  },
  {
    title: "Vehicle Pricing",
    icon: Car,
    url: "/vehicle-pricing",
  },
  {
    title: "Staff Pricing",
    icon: DollarSign,
    url: "/staff-pricing",
  },
  {
    title: "Suppliers",
    icon: Truck,
    url: "/suppliers",
  },
  {
    title: "Services",
    icon: Wrench,
    url: "/services",
  },
];

const locationItems = [
  {
    title: "Cities",
    icon: Building,
    url: "/cities",
  },
  {
    title: "Zones",
    icon: Map,
    url: "/zones",
  },
  {
    title: "Locations",
    icon: MapPin,
    url: "/locations",
  },
];

const productItems = [
  {
    title: "Product Categories",
    icon: Layers,
    url: "/product-categories",
  },
  {
    title: "Product Sub-Categories",
    icon: Package,
    url: "/product-sub-categories",
  },
  {
    title: "Products",
    icon: ShoppingCart,
    url: "/products",
  },
];

const operationItems = [
  {
    title: "Price Calculator",
    icon: Calculator,
    url: "/price-calculator",
  },
  {
    title: "Bookings",
    icon: Calendar,
    url: "/bookings",
  },
  {
    title: "Operations",
    icon: Settings,
    url: "/operations",
  },
  {
    title: "Field Staff Assignments",
    icon: UserCog,
    url: "/field-staff-assignments",
  },
];

export function DashboardSidebar() {
  return (
    <Sidebar className="border-r bg-sidebar">
      <SidebarHeader className="p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-dashboard-primary text-white">
            <MapPin className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-sidebar-foreground">Halo Africa</h2>
          </div>
        </div>
      </SidebarHeader>
      
      <SidebarContent className="px-3">
        <SidebarGroup>
          <SidebarGroupLabel>Main</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild className="hover:bg-sidebar-accent">
                    <a href={item.url} className="flex items-center gap-3">
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Management</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {managementItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild className="hover:bg-sidebar-accent">
                    <a href={item.url} className="flex items-center gap-3">
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Locations</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {locationItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild className="hover:bg-sidebar-accent">
                    <a href={item.url} className="flex items-center gap-3">
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Products</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {productItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild className="hover:bg-sidebar-accent">
                    <a href={item.url} className="flex items-center gap-3">
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Operations</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {operationItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild className="hover:bg-sidebar-accent">
                    <a href={item.url} className="flex items-center gap-3">
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-dashboard-primary flex items-center justify-center text-white text-sm font-medium">
            A
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-sidebar-foreground">Admin User</p>
            <p className="text-xs text-muted-foreground truncate">admin@halo.com</p>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
