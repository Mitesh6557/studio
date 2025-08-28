"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  ArrowRightLeft,
  PiggyBank,
} from "lucide-react";
import { FinFlowLogo } from "@/components/icons";
import { Separator } from "../ui/separator";

const menuItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/budgets", label: "Budgets", icon: PiggyBank },
  { href: "/transactions", label: "Transactions", icon: ArrowRightLeft },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <>
      <div className="flex items-center gap-2 p-4">
        <FinFlowLogo className="h-8 w-8 text-primary" />
        <h1 className="text-2xl font-semibold text-primary">FinFlow</h1>
      </div>
      <Separator />
      <SidebarMenu className="p-4">
        {menuItems.map((item) => (
          <SidebarMenuItem key={item.href}>
            <Link href={item.href} legacyBehavior passHref>
              <SidebarMenuButton
                as="a"
                isActive={pathname === item.href}
                tooltip={item.label}
                href={item.href}
              >
                <item.icon />
                <span>{item.label}</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </>
  );
}
