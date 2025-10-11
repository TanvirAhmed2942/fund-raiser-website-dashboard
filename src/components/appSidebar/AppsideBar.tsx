"use client";

import React from "react";
import { LucideChartSpline, Settings, ChevronRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import Image from "next/image";
import { FaUsers } from "react-icons/fa";
import { PiBellBold } from "react-icons/pi";
import { useState } from "react";
import provideIcon from "@/utils/provideIcon";
import { GiMagnifyingGlass } from "react-icons/gi";
import { Button } from "../ui/button";
import { RiLogoutCircleRLine } from "react-icons/ri";

type SidebarItem = {
  name: string;
  path: string;
  icon: React.ComponentType | string;
  hasSubmenu?: boolean;
  isCustomIcon?: boolean;
};

const sidebars: SidebarItem[] = [
  { name: "Analytics", path: "/", icon: LucideChartSpline },
  {
    name: "Monitoring",
    path: "/monitoring",
    icon: GiMagnifyingGlass,
  },
  {
    name: "Users",
    path: "/users",
    icon: FaUsers,
  },
  {
    name: "Notifications    ",
    path: "/notifications",
    icon: PiBellBold,
    isCustomIcon: false,
  },

  { name: "Settings", path: "/settings", icon: Settings, hasSubmenu: true },
];

export function AppSidebar() {
  const pathname = usePathname();
  const [openSubmenus, setOpenSubmenus] = useState<{ [key: string]: boolean }>(
    {}
  );

  const toggleSubmenu = (itemName: string) => {
    setOpenSubmenus((prev) => ({
      ...prev,
      [itemName]: !prev[itemName],
    }));
  };

  const isActive = (path: string) => {
    if (path === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(path);
  };

  const policyPages = [
    { name: "Terms & Conditions", path: "/policies/terms-&-conditions" },
    { name: "Privacy Policy", path: "/policies/privacy-policy" },
    { name: "Cookie Policy", path: "/policies/cookie-policy" },
    { name: "Refund Policy", path: "/policies/refund-policy" },
    { name: "Shipping Policy", path: "/policies/shipping-policy" },
  ];

  return (
    <Sidebar>
      <SidebarContent className="bg-[#00705d] text-white">
        <SidebarGroup>
          <SidebarGroupLabel className="flex flex-col justify-center items-center my-7 ">
            <Image
              src="/Logo.png"
              alt="logo"
              width={200}
              height={200}
              className="w-1/2 h-16 object-contain mt-10"
            />

            <h1 className="text-bold text-white text-2xl mt-2">
              Admin Dashboard
            </h1>
          </SidebarGroupLabel>

          <SidebarGroupContent className="mt-16">
            <SidebarMenu>
              {sidebars.map((item) => (
                <SidebarMenuItem key={item.name}>
                  {item.hasSubmenu ? (
                    <>
                      <SidebarMenuButton
                        onClick={() => toggleSubmenu(item.name)}
                        className={`w-full hover:bg-yellow-500 active:bg-yellow-500 ${
                          isActive(item.path) ? "bg-yellow-500" : ""
                        }`}
                      >
                        {item.isCustomIcon
                          ? provideIcon({ name: item.icon as string })
                          : React.createElement(
                              item.icon as React.ComponentType
                            )}
                        <span>{item.name}</span>
                        <ChevronRight
                          className={`ml-auto transition-transform ${
                            openSubmenus[item.name] ? "rotate-90" : ""
                          }`}
                        />
                      </SidebarMenuButton>
                      {openSubmenus[item.name] && (
                        <SidebarMenuSub>
                          {policyPages.map((policy) => (
                            <SidebarMenuSubItem key={policy.name}>
                              <SidebarMenuSubButton asChild>
                                <Link
                                  href={policy.path}
                                  className={`hover:bg-yellow-500 text-white ${
                                    isActive(policy.path) ? "bg-yellow-500" : ""
                                  }`}
                                >
                                  {policy.name}
                                </Link>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          ))}
                        </SidebarMenuSub>
                      )}
                    </>
                  ) : (
                    <SidebarMenuButton
                      asChild
                      className={`hover:bg-yellow-500 ${
                        isActive(item.path) ? "bg-yellow-500" : ""
                      }`}
                    >
                      <Link href={item.path}>
                        {item.isCustomIcon
                          ? provideIcon({ name: item.icon as string })
                          : React.createElement(
                              item.icon as React.ComponentType
                            )}
                        <span>{item.name}</span>
                      </Link>
                    </SidebarMenuButton>
                  )}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="bg-[#00705d] text-white">
        <SidebarGroupLabel className="text-bold text-2xl mb-4">
          <Button className="w-full flex items-center gap-2 bg-yellow-500 hover:bg-amber-400">
            <RiLogoutCircleRLine />
            Logout
          </Button>
        </SidebarGroupLabel>
      </SidebarFooter>
    </Sidebar>
  );
}
