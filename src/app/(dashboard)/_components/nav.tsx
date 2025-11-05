"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CalendarDays,
  Building2,
  Stethoscope,
  Users,
  Wallet,
  FlaskConical,
  Pill,
  Settings,
} from "lucide-react";

import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/appointments", icon: CalendarDays, label: "Appointments" },
  { href: "/departments", icon: Building2, label: "Departments" },
  { href: "/doctors", icon: Stethoscope, label: "Doctors" },
  { href: "/patients", icon: Users, label: "Patients" },
  { href: "/income", icon: Wallet, label: "Income" },
  { href: "/lab", icon: FlaskConical, label: "Lab" },
  { href: "/pharmacy", icon: Pill, label: "Pharmacy" },
];

const bottomNavItems = [
  { href: "/settings", icon: Settings, label: "Settings" },
];

export default function Nav() {
  const pathname = usePathname();

  const renderNavItems = (items: typeof navItems) => {
    return items.map((item) => {
      const isActive = pathname === item.href;
      return (
        <SidebarMenuItem key={item.href}>
          <Link href={item.href}>
            <SidebarMenuButton
              isActive={isActive}
              tooltip={{ children: item.label, side: "right" }}
            >
              <item.icon className="h-5 w-5" />
              <span>{item.label}</span>
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      );
    });
  };

  return (
    <div className="flex flex-col justify-between h-full">
      <SidebarMenu>{renderNavItems(navItems)}</SidebarMenu>
      <SidebarMenu>{renderNavItems(bottomNavItems)}</SidebarMenu>
    </div>
  );
}
