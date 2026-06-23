"use client";

import React from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { useTheme } from "@/components/ThemeProvider";

export default function LayoutWrapper({ children }) {
  const { sidebarCollapsed } = useTheme();

  return (
    <div className="min-h-screen flex flex-col lg:flex-row relative">
      {/* Right floating sidebar */}
      <Sidebar />

      {/* Left main content area */}
      <div
        className="flex-1 flex flex-col transition-all duration-300 ease-in-out"
        style={{
          marginRight: "0px",
          minHeight: "100vh",
        }}
      >
        <div
          className={`
            flex-1 p-4 md:p-6 lg:p-8 transition-all duration-300 ease-in-out
            pt-20 pb-28 lg:pt-8 lg:pb-8
            ${sidebarCollapsed ? "lg:mr-[104px]" : "lg:mr-[284px]"}
          `}
        >
          {/* Top Header */}
          <Header />

          {/* Main child pages content */}
          <main>{children}</main>
        </div>
      </div>
    </div>
  );
}
