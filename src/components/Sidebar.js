"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Avatar, Button } from "antd";
import { useTheme } from "@/components/ThemeProvider";

// === Icons ===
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
const HomeIcon = () => (
<svg xmlns="http://www.w3.org/2000/svg" width="1.4em" height="1.4em" viewBox="0 0 24 24">
	<path d="M0 0h24v24H0z" fill="none" />
	<path fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.5" d="M9.75 3h-4c-.698 0-1.047 0-1.33.086A2 2 0 0 0 3.085 4.42C3 4.703 3 5.052 3 5.75s0 1.047.086 1.33A2 2 0 0 0 4.42 8.415c.284.086.633.086 1.331.086h4c.698 0 1.047 0 1.33-.086a2 2 0 0 0 1.334-1.333c.086-.284.086-.633.086-1.331s0-1.047-.086-1.33a2 2 0 0 0-1.333-1.334C10.797 3 10.448 3 9.75 3ZM21 9.75v-4c0-.698 0-1.047-.086-1.33a2 2 0 0 0-1.333-1.334C19.297 3 18.948 3 18.25 3s-1.047 0-1.33.086a2 2 0 0 0-1.334 1.333c-.086.284-.086.633-.086 1.331v4c0 .698 0 1.047.086 1.33a2 2 0 0 0 1.333 1.334c.284.086.633.086 1.331.086s1.047 0 1.33-.086a2 2 0 0 0 1.334-1.333C21 10.797 21 10.448 21 9.75Zm-4.08 11.164c.283.086.632.086 1.33.086s1.047 0 1.33-.086a2 2 0 0 0 1.334-1.333c.086-.284.086-.633.086-1.331s0-1.047-.086-1.33a2 2 0 0 0-1.333-1.334c-.284-.086-.633-.086-1.331-.086s-1.047 0-1.33.086a2 2 0 0 0-1.334 1.333c-.086.284-.086.633-.086 1.331s0 1.047.086 1.33a2 2 0 0 0 1.333 1.334ZM8.5 11.5H7c-1.886 0-2.828 0-3.414.586S3 13.614 3 15.5V17c0 1.886 0 2.828.586 3.414S5.114 21 7 21h1.5c1.886 0 2.828 0 3.414-.586S12.5 18.886 12.5 17v-1.5c0-1.886 0-2.828-.586-3.414S10.386 11.5 8.5 11.5Z" />
</svg>

);
const UsersIcon = () => (
<svg xmlns="http://www.w3.org/2000/svg" width="1.4em" height="1.4em" viewBox="0 0 24 24">
	<path d="M0 0h24v24H0z" fill="none" />
	<path fill="currentColor" d="M15.5 7.5a3.5 3.5 0 1 1-7 0a3.5 3.5 0 0 1 7 0" />
	<path fill="currentColor" d="M19.5 7.5a2.5 2.5 0 1 1-5 0a2.5 2.5 0 0 1 5 0m-15 0a2.5 2.5 0 1 0 5 0a2.5 2.5 0 0 0-5 0" opacity=".4" />
	<path fill="currentColor" d="M18 16.5c0 1.933-2.686 3.5-6 3.5s-6-1.567-6-3.5S8.686 13 12 13s6 1.567 6 3.5" />
	<path fill="currentColor" d="M22 16.5c0 1.38-1.79 2.5-4 2.5s-4-1.12-4-2.5s1.79-2.5 4-2.5s4 1.12 4 2.5m-20 0C2 17.88 3.79 19 6 19s4-1.12 4-2.5S8.21 14 6 14s-4 1.12-4 2.5" opacity=".4" />
</svg>

);
const PackageIcon = () => (
<svg xmlns="http://www.w3.org/2000/svg" width="1.4em" height="1.4em" viewBox="0 0 24 24">
	<path d="M0 0h24v24H0z" fill="none" />
	<path fill="currentColor" fillRule="evenodd" d="M7.292 4.786A5.97 5.97 0 0 0 3 10.416l-.001.18v2.323q.155-.001.305.064a21.54 21.54 0 0 0 17.39 0A.75.75 0 0 1 21 12.92v-2.503a5.97 5.97 0 0 0-4.291-5.63c-.278-.091-1.12-.254-1.506-.324c-2.12-.36-4.286-.36-6.406 0c-.405.076-1.272.248-1.506.324M10 11.926a.747.747 0 0 0-.75.745c0 .411.336.745.75.745h4c.414 0 .75-.334.75-.745a.747.747 0 0 0-.75-.745z" clipRule="evenodd" />
	<path fill="currentColor" d="M8.873 3.992A2.25 2.25 0 0 1 11 2.49h2c.983 0 1.82.626 2.126 1.502c.045.13.068.28.077.47c.386.07 1.227.233 1.505.324v-.061c0-.339-.011-.782-.165-1.222A3.75 3.75 0 0 0 13 1h-2a3.75 3.75 0 0 0-3.544 2.503c-.153.44-.165.883-.165 1.222v.06c.233-.075 1.1-.247 1.505-.323c.01-.19.032-.34.077-.47M21 14.477q-1.352.573-2.75.966v1.2a.75.75 0 0 1-.75.746a.75.75 0 0 1-.75-.745v-.832A23.06 23.06 0 0 1 3 14.477v1.546a4.495 4.495 0 0 0 3.539 4.381c3.597.794 7.325.794 10.923 0A4.495 4.495 0 0 0 21 16.023z" opacity=".5" />
</svg>

);
const WorkoutIcon = () => (
 <svg xmlns="http://www.w3.org/2000/svg" width="1.4em" height="1.4em" viewBox="0 0 24 24">
	<path d="M0 0h24v24H0z" fill="none" />
	<path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M11 21h-1c-3.771 0-5.657 0-6.828-1.172S2 16.771 2 13v-3c0-3.771 0-5.657 1.172-6.828S6.229 2 10 2h2c3.771 0 5.657 0 6.828 1.172S20 6.229 20 10v.5m-2.593 3.904a.638.638 0 0 1 1.186 0l.037.093a5.1 5.1 0 0 0 2.873 2.873l.093.037a.638.638 0 0 1 0 1.186l-.093.037a5.1 5.1 0 0 0-2.873 2.873l-.037.093a.638.638 0 0 1-1.186 0l-.037-.093a5.1 5.1 0 0 0-2.873-2.873l-.093-.037a.638.638 0 0 1 0-1.186l.093-.037a5.1 5.1 0 0 0 2.873-2.873zM7 7h8m-8 4.5h8M7 16h4" />
</svg>

);
const ChartIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-[18px] h-[18px]">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z"/>
  </svg>
);
const LogoutIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15M12 9l-3 3m0 0 3 3m-3-3h12.75"/>
  </svg>
);
const MenuIcon = ({ open }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
    {open
      ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12"/>
      : <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"/>}
  </svg>
);

const menuItems = [
  { id: "home", label: "الرئيسية", icon: <HomeIcon />, href: "/" },
  { id: "members", label: "اللاعبين", icon: <UsersIcon />, href: "/members" },
  { id: "packages", label: "الاشتراكات", icon: <PackageIcon />, href: "/packages" },
  { id: "workouts", label: "مناهج التدريب", icon: <WorkoutIcon />, href: "/workouts" },
  // { id: "reports", label: "التقارير", icon: <ChartIcon /> },
];

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeItem, setActiveItem] = useState(null);
  const { toggleTheme, isDarkMode } = useTheme();

  useEffect(() => {
    const currentPath = window.location.pathname;
    const activeItem = menuItems.find((item) => item.href === currentPath);
    setActiveItem(activeItem ? activeItem.id : null);
  }, []);

  return (
    <>
      {/* ── Mobile Header Bar ── */}
      <header
        style={{
          background: "var(--bg-glass-bright)",
          borderBottom: "1px solid var(--border-color)",
          backdropFilter: "blur(20px)",
        }}
        className="fixed top-0 left-0 right-0 h-16 flex items-center justify-between px-5 z-50 lg:hidden"
      >
        <div className="flex items-center gap-3">
          {/* Logo */}
          <div
            style={{
              background: "linear-gradient(135deg, #7c3aed, #a855f7)",
              boxShadow: "0 0 20px rgba(124,58,237,0.4)",
            }}
            className="w-8 h-8 rounded-xl flex items-center justify-center"
          >
            <svg viewBox="0 0 24 24" fill="white" className="w-4 h-4">
              <path d="M6.5 5A1.5 1.5 0 0 0 5 6.5v11A1.5 1.5 0 0 0 6.5 19h1a1.5 1.5 0 0 0 1.5-1.5v-11A1.5 1.5 0 0 0 7.5 5h-1zm10 0a1.5 1.5 0 0 0-1.5 1.5v11a1.5 1.5 0 0 0 1.5 1.5h1a1.5 1.5 0 0 0 1.5-1.5v-11A1.5 1.5 0 0 0 17.5 5h-1zM9 11h6v2H9v-2z"/>
            </svg>
          </div>
          <span style={{ color: "var(--text-primary)" }} className="font-bold text-sm">نادي سعدون</span>
        </div>
        <button
          style={{ color: "var(--text-secondary)" }}
          className="p-2 rounded-xl hover:bg-white/5 transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          <MenuIcon open={isOpen} />
        </button>
      </header>

      {/* ── Overlay ── */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          style={{ background: "rgba(5,5,12,0.45)", backdropFilter: "blur(4px)" }}
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* ── Floating Sidebar ── */}
      <aside
        style={{
          background: "var(--bg-glass-bright)",
          backdropFilter: "blur(28px)",
          WebkitBackdropFilter: "blur(28px)",
          border: "1px solid var(--border-bright)",
          boxShadow: "var(--shadow-main), inset 0 1px 0 rgba(255,255,255,0.03)",
        }}
        className={`
          fixed top-4 bottom-4 right-4 w-[268px] rounded-4xl
          flex flex-col z-50 transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "translate-x-[280px] lg:translate-x-0"}
        `}
      >
        {/* ── Brand ── */}
        <div
          className="p-5 pb-0"
        >
          <div className="flex items-center gap-3 mb-6">
            <div
              style={{
                background: "linear-gradient(135deg, #7c3aed 0%, #a855f7 100%)",
                boxShadow: "0 0 24px rgba(124,58,237,0.5)",
              }}
              className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0"
            >
              <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
                <path d="M6.5 5A1.5 1.5 0 0 0 5 6.5v11A1.5 1.5 0 0 0 6.5 19h1a1.5 1.5 0 0 0 1.5-1.5v-11A1.5 1.5 0 0 0 7.5 5h-1zm10 0a1.5 1.5 0 0 0-1.5 1.5v11a1.5 1.5 0 0 0 1.5 1.5h1a1.5 1.5 0 0 0 1.5-1.5v-11A1.5 1.5 0 0 0 17.5 5h-1zM9 11h6v2H9v-2z"/>
              </svg>
            </div>
            <div>
              <h2 style={{ color: "var(--text-primary)" }} className="font-extrabold text-[15px] leading-tight">نادي سعدون</h2>
              <span
                style={{
                  background: "linear-gradient(90deg, #a855f7, #7c3aed)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
                className="text-[11px] font-semibold tracking-wide"
              >
                إدارة المشتركين
              </span>
            </div>
          </div>

          {/* ── Divider ── */}
          <div style={{ height: "1px", background: "var(--border-color)" }} className="mb-4" />
        </div>

        {/* ── Navigation ── */}
        <nav className="flex-1 px-3 overflow-y-auto">
          <p style={{ color: "var(--text-muted)" }} className="text-[10px] font-bold uppercase tracking-widest px-3 mb-3">
            القائمة الرئيسية
          </p>
          <div className="flex flex-col gap-1">
            {menuItems.map((item) => {
              const isActive = activeItem === item.id;
              return (
                <Link href={item.href}
                  key={item.id}
                  onClick={() => { setActiveItem(item.id); setIsOpen(false); }}
                  style={
                    isActive
                      ? {
                          background: "linear-gradient(135deg, rgba(124,58,237,0.28) 0%, rgba(168,85,247,0.15) 100%)",
                          border: "1px solid rgba(124,58,237,0.35)",
                          color: "var(--accent-violet-light)",
                          boxShadow: "0 2px 16px rgba(124,58,237,0.15)",

                        }
                      : {
                          background: "transparent",
                          border: "1px solid transparent",
                          color: "var(--text-secondary)",
                          cursor: "pointer"
                        }
                  }
                  className="nav-item w-full flex items-center gap-3 px-4 py-3 rounded-[18px] text-sm font-semibold transition-all duration-200 text-right"
                >
                  <span style={{ color: isActive ? "var(--accent-violet-light)" : "var(--text-muted)" }} className="flex-shrink-0">
                    {item.icon}
                  </span>
                  <span className="flex-1 text-[17px] text-right">{item.label}</span>
                  {isActive && (
                    <span
                      style={{ background: "var(--accent-violet)", boxShadow: "0 0 8px rgba(124,58,237,0.6)" }}
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    />
                  )}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* ── Gym Status Badge & Footer ── */}
        <div className="px-4 pb-4">
          {/* <div
            style={{
              background: "rgba(16,185,129,0.08)",
              border: "1px solid rgba(16,185,129,0.2)",
              borderRadius: "17px",
            }}
            className="flex items-center gap-3 px-4 py-1 mb-3"
          >
            <span
              className="pulse-dot w-2 h-2 rounded-full flex-shrink-0"
              style={{ background: "#10b981", boxShadow: "0 0 6px rgba(16,185,129,0.6)" }}
            />
            <div>
              <p style={{ color: "#10b981" }} className="text-[15px] font-bold">الصالة نشطة</p>
              <p style={{ color: "var(--text-muted)" }} className="text-[12px]">جميع الأنظمة تعمل</p>
            </div>
          </div> */}

          {/* ── Theme Toggle ── */}
          <div className="mb-3">
            <button
              onClick={toggleTheme}
              style={{
                background: "rgba(139, 92, 246, 0.06)",
                border: "1px solid var(--border-color)",
                color: "var(--text-secondary)",
                borderRadius: "14px",
                width: "100%",
                padding: "10px 14px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
              className="hover:bg-white/5 active:scale-98"
            >
              <span className="text-[14px] font-bold">المظهر {isDarkMode ? "المضيء" : "المظلم"}</span>
              <span style={{ color: "var(--accent-violet-light)" }} className="flex items-center">
                {isDarkMode ? <SunIcon /> : <MoonIcon />}
              </span>
            </button>
          </div>

          {/* ── Divider ── */}
          <div style={{ height: "1px", background: "var(--border-color)" }} className="mb-3" />

          {/* ── User Profile ── */}
          <div className="flex items-center gap-3">
            <Avatar
              name="ك س"
              size="sm"
              style={{
                background: "linear-gradient(135deg, #7c3aed, #a855f7)",
                color: "white",
                fontWeight: "bold",
                fontSize: "11px",
                flexShrink: 0,
                border: "2px solid rgba(124,58,237,0.5)",
              }}
            />
            <div className="flex-1 min-w-0">
              <h4 style={{ color: "var(--text-primary)" }} className="font-bold text-[15px] truncate">
                الكابتن محمود
              </h4>
              <p style={{ color: "var(--text-muted)" }} className="text-[13px] truncate">مدير الصالة</p>
            </div>
            <button
              style={{ color: "var(--text-muted)" }}
              className="p-2 rounded-lg hover:bg-white/5 hover:text-red-400 transition-colors flex-shrink-0"
            >
              <LogoutIcon />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
