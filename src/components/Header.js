"use client";

import React, { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Tabs, Tooltip } from "antd";
import { useTheme } from "@/components/ThemeProvider";
import { menuItems } from "./Sidebar";
import Link from "next/link";

// === Icons ===
const ToggleIcon = ({ collapsed }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5 transition-transform duration-300">
    {collapsed ? (
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" /> // Arrow pointing Left in RTL (to expand)
    ) : (
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /> // Arrow pointing Right in RTL (to collapse)
    )}
  </svg>
);

const SunIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m0 13.5V21M4.22 4.22l1.59 1.59m12.38 12.38l1.59 1.59M3 12h2.25m13.5 0H21M4.22 19.78l1.59-1.59m12.38-12.38l1.59-1.59M12 7.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Z" />
  </svg>
);

const MoonIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25c0 5.385 4.365 9.75 9.75 9.75 4.502 0 8.323-3.047 9.502-7.248Z" />
  </svg>
);

export default function Header({ mobileOnly, desktopOnly }) {
  const router = useRouter();
  const pathname = usePathname();
  const { toggleTheme, isDarkMode, sidebarCollapsed, toggleSidebar } = useTheme();
  const [gymInfo, setGymInfo] = useState({
    name: "الخشن",
    logoUrl: "/images/logo1.png",
  });

  // Load gym info on mount / settings update
  useEffect(() => {
    const loadGymInfo = () => {
      const saved = localStorage.getItem("gym-settings");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          setGymInfo({
            name: parsed.name || "الخشن",
            logoUrl: parsed.logoUrl || "/images/logo1.png",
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

  // Title calculation
  const currentItem = menuItems.find((item) => item.href === pathname) || menuItems[0];
  const pageTitle = currentItem ? currentItem.label : "الرئيسية";

  // Mobile Tabs configuration
  const tabItems = menuItems.map((item) => ({
    key: item.href,
    label: (
      <span className="flex items-center gap-1.5 font-bold text-[14px]">
        {item.icon}
        <span>{item.label}</span>
      </span>
    ),
  }));

  const handleTabChange = (key) => {
    router.push(key);
  };

  if (mobileOnly) {
    return (
      <>
        {/* ── Mobile Sticky Header ── */}
        <header
          style={{
            background: "var(--bg-glass-bright)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            borderBottom: "1px solid var(--border-color)",
          }}
          className="lg:hidden fixed top-0 left-0 right-0 z-[100] flex items-center justify-between h-[56px] px-4"
        >
          {/* Brand Bar */}
          <div className="flex items-center gap-3">
            <div
              style={{
                background: "linear-gradient(135deg, var(--accent-violet) 0%, var(--accent-violet-light) 100%)",
                boxShadow: "0 0 20px rgba(99, 102, 241, 0.4)",
              }}
              className="w-8 h-8 rounded-xl flex items-center justify-center overflow-hidden flex-shrink-0"
            >
              {gymInfo.logoUrl ? (
                <img src={gymInfo.logoUrl} alt="Logo" className="w-full h-full object-cover" />
              ) : (
                <svg viewBox="0 0 24 24" fill="white" className="w-4 h-4">
                  <path d="M6.5 5A1.5 1.5 0 0 0 5 6.5v11A1.5 1.5 0 0 0 6.5 19h1a1.5 1.5 0 0 0 1.5-1.5v-11A1.5 1.5 0 0 0 7.5 5h-1zm10 0a1.5 1.5 0 0 0-1.5 1.5v11a1.5 1.5 0 0 0 1.5 1.5h1a1.5 1.5 0 0 0 1.5-1.5v-11A1.5 1.5 0 0 0 17.5 5h-1zM9 11h6v2H9v-2z" />
                </svg>
              )}
            </div>
            <span style={{ color: "var(--text-primary)" }} className="font-extrabold text-[15px] truncate max-w-[180px]">
              {gymInfo.name}
            </span>
          </div>

          <button
            onClick={toggleTheme}
            style={{
              background: "rgba(99, 102, 241, 0.06)",
              border: "1px solid var(--border-color)",
              color: "var(--text-secondary)",
            }}
            className="w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer active:scale-95 transition-all"
          >
            {isDarkMode ? <SunIcon /> : <MoonIcon />}
          </button>
        </header>

        {/* ── Mobile Floating Bottom Bar ── */}
        <nav
          style={{
            background: isDarkMode ? "rgba(10, 15, 30, 0.3)" : "rgba(255, 255, 255, 0.3)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
            border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.08)" : "1px solid rgba(15, 23, 42, 0.08)",
            // boxShadow: isDarkMode 
            //   ? "0 12px 40px -10px rgba(0, 0, 0, 0.6), inset 0 1px 1px rgba(255, 255, 255, 0.05)" 
            //   : "0 12px 30px -10px rgba(15, 23, 42, 0.15), inset 0 1px 1px rgba(255, 255, 255, 0.8)",
          }}
          className="lg:hidden fixed active:scale-97 transition-all duration-300 bottom-6 left-1/2 -translate-x-1/2 z-[100] px-3 py-2 rounded-full flex items-center justify-between gap-1.5 w-[92%] sm:w-[75%] max-w-[480px] select-none"
        >
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.id}
                href={item.href}
                style={{
                  background: isActive
                    ? "linear-gradient(135deg, var(--accent-violet) 0%, var(--accent-violet-light) 100%)"
                    : isDarkMode
                      ? "rgba(255, 255, 255, 0.06)"
                      : "rgba(0, 0, 0, 0.04)",
                  color: isActive
                    ? "#ffffff"
                    : "var(--text-secondary)",
                  // boxShadow: isActive
                  //   ? "0 6px 16px -2px rgba(99, 102, 241, 0.45)"
                  //   : "none",
                  // border: isActive
                  //   ? "1px solid rgba(255, 255, 255, 0.1)"
                  //   : isDarkMode
                  //     ? "1px solid rgba(255, 255, 255, 0.02)"
                  //     : "1px solid rgba(0, 0, 0, 0.01)",
                }}
                className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 active:scale-90 hover:scale-105 cursor-pointer relative group flex-shrink-0"
              >
                <span className="scale-110 flex items-center justify-center">{item.icon}</span>
              </Link>
            );
          })}
        </nav>
      </>
    );
  }

  if (desktopOnly) {
    // ── Desktop Header ──
    return (
      <header
        style={{
          background: "var(--bg-glass-bright)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid var(--border-color)",
          boxShadow: "var(--shadow-main)",
        }}
        className="hidden lg:flex sticky top-4 items-center justify-between h-[72px] px-6 rounded-3xl mb-8 z-40 transition-all duration-300 ease-in-out max-w-7xl mx-auto w-full"
      >
        {/* Right Section: Toggle button and Breadcrumb Title */}
        <div className="flex items-center gap-4">
          <Tooltip title={sidebarCollapsed ? "توسيع شريط القوائم" : "تقليص شريط القوائم"} placement="bottom">
            <button
              onClick={toggleSidebar}
              style={{
                background: "rgba(99, 102, 241, 0.06)",
                border: "1px solid var(--border-color)",
                color: "var(--text-secondary)",
              }}
              className="w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer hover:bg-white/5 active:scale-95 transition-all"
            >
              <ToggleIcon collapsed={sidebarCollapsed} />
            </button>
          </Tooltip>

          <div className="flex flex-col">
            <span style={{ color: "var(--text-muted)" }} className="text-[11px] font-bold">
              لوحة التحكم / {pageTitle}
            </span>
            <h1 style={{ color: "var(--text-primary)" }} className="text-[16px] font-black leading-tight mt-0.5">
              {pageTitle}
            </h1>
          </div>
        </div>

        {/* Left Section: Gym Info & Status indicator */}
        <div className="flex items-center gap-4">
          {/* Gym Name & Badge */}
          <div className="flex items-center gap-2">
            <span
              className="pulse-dot w-2 h-2 rounded-full flex-shrink-0"
              style={{ background: "#10b981", boxShadow: "0 0 6px rgba(16,185,129,0.6)" }}
            />
            <span style={{ color: "var(--text-secondary)" }} className="text-[13px] font-bold">
              {gymInfo.name}
            </span>
          </div>

          <div style={{ width: "1px", height: "20px", background: "var(--border-color)" }} />

          {/* Theme Quick Action Toggle */}
          <Tooltip title="تغيير المظهر" placement="bottom">
            <button
              onClick={toggleTheme}
              style={{
                background: "rgba(99, 102, 241, 0.06)",
                border: "1px solid var(--border-color)",
                color: "var(--text-secondary)",
              }}
              className="w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer hover:bg-white/5 active:scale-95 transition-all"
            >
              {isDarkMode ? <SunIcon /> : <MoonIcon />}
            </button>
          </Tooltip>
        </div>
      </header>
    );
  }

  // Fallback return if no props are passed
  return (
    <>
      {/* ── Desktop Header ── */}
      <header
        style={{
          background: "var(--bg-glass-bright)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid var(--border-color)",
          boxShadow: "var(--shadow-main)",
        }}
        className="hidden lg:flex items-center justify-between h-[72px] px-6 rounded-3xl mb-8 z-40 relative max-w-7xl mx-auto w-full"
      >
        {/* Right Section: Toggle button and Breadcrumb Title */}
        <div className="flex items-center gap-4">
          <Tooltip title={sidebarCollapsed ? "توسيع شريط القوائم" : "تقليص شريط القوائم"} placement="bottom">
            <button
              onClick={toggleSidebar}
              style={{
                background: "rgba(99, 102, 241, 0.06)",
                border: "1px solid var(--border-color)",
                color: "var(--text-secondary)",
              }}
              className="w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer hover:bg-white/5 active:scale-95 transition-all"
            >
              <ToggleIcon collapsed={sidebarCollapsed} />
            </button>
          </Tooltip>

          <div className="flex flex-col">
            <span style={{ color: "var(--text-muted)" }} className="text-[11px] font-bold">
              لوحة التحكم / {pageTitle}
            </span>
            <h1 style={{ color: "var(--text-primary)" }} className="text-[16px] font-black leading-tight mt-0.5">
              {pageTitle}
            </h1>
          </div>
        </div>

        {/* Left Section: Gym Info & Status indicator */}
        <div className="flex items-center gap-4">
          {/* Gym Name & Badge */}
          <div className="flex items-center gap-2">
            <span
              className="pulse-dot w-2 h-2 rounded-full flex-shrink-0"
              style={{ background: "#10b981", boxShadow: "0 0 6px rgba(16,185,129,0.6)" }}
            />
            <span style={{ color: "var(--text-secondary)" }} className="text-[13px] font-bold">
              {gymInfo.name}
            </span>
          </div>

          <div style={{ width: "1px", height: "20px", background: "var(--border-color)" }} />

          {/* Theme Quick Action Toggle */}
          <Tooltip title="تغيير المظهر" placement="bottom">
            <button
              onClick={toggleTheme}
              style={{
                background: "rgba(99, 102, 241, 0.06)",
                border: "1px solid var(--border-color)",
                color: "var(--text-secondary)",
              }}
              className="w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer hover:bg-white/5 active:scale-95 transition-all"
            >
              {isDarkMode ? <SunIcon /> : <MoonIcon />}
            </button>
          </Tooltip>
        </div>
      </header>

      {/* ── Mobile Sticky Header ── */}
      <header
        style={{
          background: "var(--bg-glass-bright)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderBottom: "1px solid var(--border-color)",
        }}
        className="lg:hidden fixed top-0 left-0 right-0 z-[100] flex items-center justify-between h-[56px] px-4"
      >
        {/* Brand Bar */}
        <div className="flex items-center gap-3">
          <div
            style={{
              background: "linear-gradient(135deg, var(--accent-violet) 0%, var(--accent-violet-light) 100%)",
              boxShadow: "0 0 20px rgba(99, 102, 241, 0.4)",
            }}
            className="w-8 h-8 rounded-xl flex items-center justify-center overflow-hidden flex-shrink-0"
          >
            {gymInfo.logoUrl ? (
              <img src={gymInfo.logoUrl} alt="Logo" className="w-full h-full object-cover" />
            ) : (
              <svg viewBox="0 0 24 24" fill="white" className="w-4 h-4">
                <path d="M6.5 5A1.5 1.5 0 0 0 5 6.5v11A1.5 1.5 0 0 0 6.5 19h1a1.5 1.5 0 0 0 1.5-1.5v-11A1.5 1.5 0 0 0 7.5 5h-1zm10 0a1.5 1.5 0 0 0-1.5 1.5v11a1.5 1.5 0 0 0 1.5 1.5h1a1.5 1.5 0 0 0 1.5-1.5v-11A1.5 1.5 0 0 0 17.5 5h-1zM9 11h6v2H9v-2z" />
              </svg>
            )}
          </div>
          <span style={{ color: "var(--text-primary)" }} className="font-extrabold text-[15px] truncate max-w-[180px]">
            {gymInfo.name}
          </span>
        </div>

        <button
          onClick={toggleTheme}
          style={{
            background: "rgba(99, 102, 241, 0.06)",
            border: "1px solid var(--border-color)",
            color: "var(--text-secondary)",
          }}
          className="w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer active:scale-95 transition-all"
        >
          {isDarkMode ? <SunIcon /> : <MoonIcon />}
        </button>
      </header>

      {/* ── Mobile Floating Bottom Bar ── */}
      {/* <nav
        style={{
          background: isDarkMode ? "rgba(10, 15, 30, 0.1)" : "rgba(255, 255, 255, 0.1)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          border: isDarkMode ? "0.5px solid rgba(255, 255, 255, 0.08)" : "0.5px solid rgba(15, 23, 42, 0.08)",
          boxShadow: isDarkMode 
            ? "0 4px 16px -10px rgba(0, 0, 0, 0.1), inset 0 1px 1px rgba(255, 255, 255, 0.05)" 
            : "0 4px 16px -10px rgba(15, 23, 42, 0.15), inset 0 1px 1px rgba(255, 255, 255, 0.8)",
        }}
        className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] px-4 py-2 rounded-full flex items-center justify-between gap-1.5 w-[52%] max-w-[420px] select-none"
      >
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.id}
              href={item.href}
              style={{
                background: isActive
                  ? "linear-gradient(135deg, var(--accent-violet) 0%, var(--accent-violet-light) 100%)"
                  : isDarkMode
                    ? "rgba(255, 255, 255, 0.6)"
                    : "rgba(0, 0, 0, 0.04)",
                color: isActive
                  ? "#ffffff"
                  : "var(--text-secondary)",
                boxShadow: isActive
                  ? "0 6px 16px -2px rgba(99, 102, 241, 0.45)"
                  : "none",
                border: isActive
                  ? "1px solid rgba(255, 255, 255, 0.1)"
                  : isDarkMode
                    ? "1px solid rgba(255, 255, 255, 0.02)"
                    : "1px solid rgba(0, 0, 0, 0.01)",
              }}
              className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 active:scale-90 hover:scale-105 cursor-pointer relative group"
            >
              <span className="scale-110 flex items-center justify-center">{item.icon}</span>
            </Link>
          );
        })}
      </nav> */}
    </>
  );
}
