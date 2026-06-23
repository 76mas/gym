"use client";

import React, { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { useTheme } from "@/components/ThemeProvider";
import { usePathname, useRouter } from "next/navigation";

export default function LayoutWrapper({ children }) {
  const { sidebarCollapsed } = useTheme();
  const pathname = usePathname();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // If path is /login, bypass sidebar/header layout completely for a clean fullscreen view
  if (pathname === "/login") {
    return (
      <div className="min-h-screen w-full overflow-hidden bg-[var(--bg-primary)] transition-colors duration-300">
        {children}
      </div>
    );
  }

  // Prevent flash before hydration redirects complete
  if (!mounted) {
    return <div className="min-h-screen bg-[var(--bg-primary)]" />;
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row relative">
      {/* Right floating sidebar */}
      <Sidebar />

      {/* Left main content area */}
      <div
        className="flex-1 flex flex-col transition-all duration-300 ease-in-out relative"
        style={{
          marginRight: "0px",
          minHeight: "100vh",
        }}
      >
        <div
          className={`
            flex-1 p-4 md:p-6 pt-18 md:pt-0 lg:p-8 transition-all duration-300 relative ease-in-out
            pb-28 lg:pt-0 lg:pb-8
            ${sidebarCollapsed ? "lg:mr-[54px]" : "lg:mr-[284px]"}
          `}
        >
          {/* Top Header for Desktop */}
          <Header desktopOnly />

          {/* Main child pages content */}
          <main>{children}</main>
        </div>

        {/* Mobile fixed items rendered AFTER content container to naturally stack on top! */}
        <Header mobileOnly />
      </div>
    </div>
  );
}
