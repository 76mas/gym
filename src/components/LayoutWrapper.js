"use client";

import React, { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { useTheme } from "@/components/ThemeProvider";
import { usePathname, useRouter } from "next/navigation";
import { UnsavedChangesProvider } from "@/context/UnsavedChangesContext";
import BranchSwitchingOverlay from "@/components/BranchSwitchingOverlay";
import GradualBlur from "@/components/gradualBlurbuttom";

export default function LayoutWrapper({ children, host }) {
  const { sidebarCollapsed } = useTheme();
  const pathname = usePathname();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  const [gymInfo, setGymInfo] = useState({
    name: "الخشن",
    managerName: "الكابتن محمود",
    logoUrl: "/images/logo.png",
  });

  useEffect(() => {
    const loadGymInfo = () => {
      const saved = localStorage.getItem("gym-settings");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          setGymInfo({
            name: parsed.name || "الخشن",
            managerName: parsed.managerName || "الكابتن محمود",
            logoUrl: parsed.logoUrl || "/images/logo.png",
          });
        } catch (e) {
          console.error(e);
        }
      }
    };

    loadGymInfo();
    window.addEventListener("gymSettingsUpdated", loadGymInfo);
    return () => {
      window.removeEventListener("gymSettingsUpdated", loadGymInfo);
    };
  }, []);

  useEffect(() => {
    setMounted(true);
  }, []);

  const cleanHost = host ? host.split(":")[0] : "";
  const parts = cleanHost.split(".");
  const IS_LOCALHOST = cleanHost.includes("localhost");

  let subdomain = null;
  if (IS_LOCALHOST) {
    if (parts.length >= 2) {
      subdomain = parts[0];
    }
  } else {
    // For custom domains (e.g. flex.alkhashin.site)
    if (parts.length > 2) {
      subdomain = parts[0];
    }
  }

  const hasSubdomain = subdomain && subdomain !== "www";

  const isGymPage =
    pathname === "/" ||
    pathname.startsWith("/members") ||
    pathname.startsWith("/packages") ||
    pathname.startsWith("/workouts") ||
    pathname.startsWith("/analysis") ||
    pathname.startsWith("/settings") ||
    pathname.startsWith("/branches") ||
    pathname.startsWith("/admins") ||
    pathname.startsWith("/login") ||
    pathname.startsWith("/view/");

  const isShopAdminPage = pathname && pathname.startsWith("/shopadmin");
  const isSharedAdmin =
    pathname.startsWith("/shopadmin") ||
    pathname.startsWith("/login") ||
    pathname.startsWith("/view");

  const isShopFrontend = hasSubdomain
    ? !isSharedAdmin
    : !isGymPage && !isShopAdminPage;

  // If path is /login, view, or public shop, bypass sidebar/header layout completely for a clean fullscreen view
  if (
    pathname === "/login" ||
    pathname.startsWith("/view/") ||
    isShopFrontend
  ) {
    const bgClass = isShopFrontend ? "bg-white" : "bg-[var(--bg-primary)]";
    return (
      <div
        className={`min-h-screen w-full ${bgClass} transition-colors duration-300`}
      >
        {children}
      </div>
    );
  }

  // Prevent flash before hydration redirects complete
  if (!mounted) {
    return <div className="min-h-screen bg-[var(--bg-primary)]" />;
  }

  return (
    <UnsavedChangesProvider>
      <BranchSwitchingOverlay />
      <div className="min-h-screen w-full  flex flex-col lg:flex-row relative">
        {/* Background Watermark Logo */}
        <div className="fixed top-12 left-12 pointer-events-none select-none z-0 opacity-[0.15] dark:opacity-[0.1] transition-opacity duration-300">
          <img
            src={gymInfo.logoUrl}
            alt="شعار الخلفية"
            className="w-[30vw] h-[30vw] max-w-[450px] max-h-[450px] min-w-[200px] min-h-[200px] object-contain rounded-full"
          />
        </div>

        {/* Right floating sidebar */}
        <Sidebar />

        {/* Left main content area */}
        <div className="flex-1 flex flex-col w-full relative z-10">
          <div
            className={`
              flex-1 p-4 md:p-6 pt-18 md:pt-0  lg:p-8 transition-[margin] duration-300 relative ease-in-out
              pb-28 lg:pt-0 lg:pb-8
              ${sidebarCollapsed ? "lg:mr-[104px]" : "lg:mr-[284px]"}
            `}
          >
            {/* Top Header for Desktop */}
            <Header desktopOnly />

            {/* Main child pages content */}
            <main className="max-w-7xl mx-auto w-full">{children}</main>
          </div>

          {/* Bottom gradual blur + tint fog overlay (fixed to viewport bottom, floating above scrolling content) */}
          <GradualBlur
            target="page"
            position="bottom"
            height="3.2rem"
            strength={1.5}
            divCount={8}
            curve="bezier"
            exponential={true}
            tint="var(--bg-primary)"
            tintOpacity={0.92}
            tintStop="25%"
            featherRight={sidebarCollapsed ? 60 : 75}
            zIndex={35}
            className="pointer-events-none transition-[right] duration-300 ease-in-out hidden lg:block"
            style={{
              position: "fixed",
              bottom: 0,
              left: 0,
              right: sidebarCollapsed ? "104px" : "284px",
              width: "auto",
            }}
          />

          {/* Mobile fixed items rendered AFTER content container to naturally stack on top! */}
          <Header mobileOnly />
        </div>
      </div>
    </UnsavedChangesProvider>
  );
}
