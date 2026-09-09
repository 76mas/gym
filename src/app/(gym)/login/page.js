"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { message, BorderBeam } from "antd";
import { useTheme } from "@/components/ThemeProvider";
import LoginBackground from "@/components/loginbackground";

import { themeBeamGradients } from "@/components/Header";
import { Login } from "./action";

// === Icons ===
const SunIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-5 h-5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 3v2.25m0 13.5V21M4.22 4.22l1.59 1.59m12.38 12.38l1.59 1.59M3 12h2.25m13.5 0H21M4.22 19.78l1.59-1.59m12.38-12.38l1.59-1.59M12 7.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Z"
    />
  </svg>
);

const MoonIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-5 h-5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25c0 5.385 4.365 9.75 9.75 9.75 4.502 0 8.323-3.047 9.502-7.248Z"
    />
  </svg>
);

const PhoneIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.25em"
    height="1.25em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M8 3c0.5 0 2.5 4.5 2.5 5c0 1 -1.5 2 -2 3c-0.5 1 0.5 2 1.5 3c0.39 0.39 2 2 3 1.5c1 -0.5 2 -2 3 -2c0.5 0 5 2 5 2.5c0 2 -1.5 3.5 -3 4c-1.5 0.5 -2.5 0.5 -4.5 0c-2 -0.5 -3.5 -1 -6 -3.5c-2.5 -2.5 -3 -4 -3.5 -6c-0.5 -2 -0.5 -3 0 -4.5c0.5 -1.5 2 -3 4 -3Z"
    />
  </svg>
);

const LockIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-5 h-5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z"
    />
  </svg>
);

const EyeIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-5 h-5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"
    />
    <circle
      cx="12"
      cy="12"
      r="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const EyeSlashIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.4em"
    height="1.4em"
    viewBox="0 0 32 32"
  >
    <path d="M0 0h32v32H0z" fill="none" />
    <path
      fill="currentColor"
      d="m20.523 21.937l7.77 7.77a1 1 0 0 0 1.414-1.414l-26-26a1 1 0 1 0-1.414 1.414l5.156 5.157c-4.116 3.28-5.37 8.242-5.438 8.515l-.003.011a.503.503 0 0 0 .98.22c.068-.29 1.204-5.015 5.146-8.061l3.927 3.926A6 6 0 0 0 9.998 18c0 3.31 2.69 6 6 6c1.804 0 3.425-.8 4.525-2.063m-.708-.708A4.99 4.99 0 0 1 15.998 23c-2.76 0-5-2.24-5-5c0-1.53.688-2.9 1.77-3.816zm-4.262-9.213l1.016 1.016a5.005 5.005 0 0 1 4.397 4.397l1.016 1.016q.016-.22.016-.445a6.005 6.005 0 0 0-6.445-5.984m-4.99-4.99l.76.761C12.669 7.295 14.218 7 15.999 7c10.46 0 12.91 10.18 13.01 10.61c.06.23.26.39.49.39q.021 0 .047-.005q.03-.004.063-.005c.27-.06.44-.33.38-.6v-.004C29.92 17.116 27.19 6 15.997 6c-2.096 0-3.895.39-5.436 1.026"
    />
  </svg>
);

const DumbbellIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="2.2em"
    height="2.2em"
    viewBox="0 0 24 24"
    className="text-white drop-shadow-md"
  >
    <path
      fill="currentColor"
      d="M20.5 10.5h-1v-2c0-.825-.675-1.5-1.5-1.5h-2v1h-8v-1h-2c-.825 0-1.5.675-1.5 1.5v2h-1c-.825 0-1.5.675-1.5 1.5v1c0 .825.675 1.5 1.5 1.5h1v2c0 .825.675 1.5 1.5 1.5h2v-1h8v1h2c.825 0 1.5-.675 1.5-1.5v-2h1c.825 0 1.5-.675 1.5-1.5v-1c0-.825-.675-1.5-1.5-1.5zm-15 4.5h-1v-4h1v4zm1.5-5.5h1v6h-1v-6zm9.5 6.5h-8v-6h8v6zm2-.5h-1v-6h1v6zm2-.5h-1v-4h1v4z"
    />
  </svg>
);

export default function LoginPage() {
  const router = useRouter();
  const { toggleTheme, isDarkMode, colorTheme, themes } = useTheme();

  const beamColor = React.useMemo(() => {
    const currentThemeGradients =
      themeBeamGradients[colorTheme] || themeBeamGradients.indigo;
    return isDarkMode
      ? currentThemeGradients.dark
      : currentThemeGradients.light;
  }, [colorTheme, isDarkMode]);

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [savedCredentials, setSavedCredentials] = useState({
    phone: "07701234567",
    password: "adminpassword123",
    gymName: "الخشن",
    logoUrl: "/images/logo.png",
  });

  // Load correct credentials from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("gym-settings");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setSavedCredentials({
          phone: parsed.phone || "07701234567",
          password: parsed.password || "adminpassword123",
          gymName: parsed.name || "الخشن",
          logoUrl: "/images/logo.png",
        });
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!phone || !password) {
      message.error("يرجى إدخال رقم الهاتف وكلمة المرور");
      return;
    }
    setIsLoading(true);

    try {
      const res = await Login(phone, password);
      if (res.success) {
        const gymData = res.gym || {};
        const userData = res.user || {};
        // Match settings page localStorage format for gym branding consistency
        const newSettings = {
          phone: gymData.phone || phone,
          name: gymData.name || "الخشن",
          managerName: gymData.managerName || "الكابتن محمود",
          adminName: userData.name || null,
          role: userData.role || gymData.role || "SUPER_ADMIN",
          logoUrl: gymData.logoUrl || "/images/logo.png",
          uniqueName: gymData.uniqueName || "",
        };
        localStorage.setItem("gym-settings", JSON.stringify(newSettings));
        window.dispatchEvent(new Event("gymSettingsUpdated"));

        // إذا كان الأدمن مرتبط بفرع محدد، نحدد فرعه تلقائياً في localStorage
        if (gymData.branchId) {
          localStorage.setItem("selected-branch-id", String(gymData.branchId));
        } else {
          localStorage.setItem("selected-branch-id", "0");
        }

        setSavedCredentials({
          phone: newSettings.phone,
          password: password,
          gymName: newSettings.name,
          logoUrl: newSettings.logoUrl,
        });

        message.success("تم تسجيل الدخول بنجاح! جاري التوجيه...");
        router.replace("/");
      } else {
        message.error(res.error || "فشل تسجيل الدخول");
        setIsLoading(false);
      }
    } catch (err) {
      console.error("Login component error:", err);
      message.error("حدث خطأ غير متوقع. يرجى المحاولة لاحقاً.");
      setIsLoading(false);
    }
  };

  // Determine dynamic background wave colors matching the theme & mode
  const currentTheme = themes?.[colorTheme] || themes?.indigo;
  const primaryColor = isDarkMode
    ? currentTheme?.primary?.dark || "#6366f1"
    : currentTheme?.primary?.light || "#4f46e5";
  const secondaryColor = isDarkMode
    ? currentTheme?.waveColors?.dark?.secondary || "#a855f7"
    : currentTheme?.waveColors?.light?.secondary || "#06b6d4";

  const plasmaColors = [primaryColor, secondaryColor];

  return (
    <div
      className={`relative min-h-screen w-full flex items-center justify-center p-4 md:p-8 overflow-hidden select-none transition-colors duration-500 ${
        isDarkMode ? "bg-[#090b10]" : "bg-[#f8fafc]"
      }`}
    >
      {/* ── Dynamic WebGL Plasma Wave Background ── */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <LoginBackground
          colors={plasmaColors}
          isDark={isDarkMode}
          speed1={0.03}
          speed2={0.035}
          focalLength={0.8}
          bend1={0.9}
          bend2={0.6}
          className="w-full h-full"
        />

        {/* Ambient atmospheric overlay & vignette */}
        {isDarkMode ? (
          <>
            <div className="absolute inset-0 bg-gradient-to-b from-[#090b10]/40 via-transparent to-[#090b10]/80 pointer-events-none" />
            <div
              className="absolute inset-0 pointer-events-none opacity-30"
              style={{
                background: `radial-gradient(circle at 50% 50%, color-mix(in srgb, ${primaryColor} 20%, transparent) 0%, transparent 60%)`,
              }}
            />
          </>
        ) : (
          <>
            <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-slate-100/50 pointer-events-none" />
            <div
              className="absolute inset-0 pointer-events-none opacity-35"
              style={{
                background: `radial-gradient(circle at 50% 50%, color-mix(in srgb, ${primaryColor} 14%, transparent) 0%, transparent 65%)`,
              }}
            />
          </>
        )}
      </div>

      {/* ── Theme Switcher Toggle ── */}
      <div className="absolute top-6 left-6 z-50">
        <button
          onClick={toggleTheme}
          type="button"
          aria-label="تبديل المظهر"
          style={{
            background: isDarkMode
              ? "rgba(22, 24, 32, 0.75)"
              : "rgba(255, 255, 255, 0.8)",
            borderColor: isDarkMode
              ? "rgba(255, 255, 255, 0.1)"
              : "rgba(226, 232, 240, 0.9)",
            color: isDarkMode ? "#f9fafb" : "#0f172a",
          }}
          className="w-11 h-11 rounded-2xl border backdrop-blur-xl flex items-center justify-center cursor-pointer active:scale-90 hover:scale-105 transition-all duration-200 shadow-md"
        >
          {isDarkMode ? (
            <span>
              <SunIcon />
            </span>
          ) : (
            <span>
              <MoonIcon />
            </span>
          )}
        </button>
      </div>

      {/* ── Glassmorphism Login Card ── */}

      <BorderBeam
        color={beamColor}
        count={2}
        duration={25}
        size={250}
        style={{ zIndex: 20 }}
      >
        <div
          style={{
            background: isDarkMode
              ? "rgba(15, 17, 23, 0.65)"
              : "rgba(255, 255, 255, 0.88)",
            border: isDarkMode
              ? "1px solid rgba(255, 255, 255, 0.1)"
              : "1px solid rgba(226, 232, 240, 0.9)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
          }}
          className="relative z-10 w-full max-w-[460px] rounded-[62px] p-8 md:p-10 transition-all duration-300 transform scale-100"
        >
          <div className="flex flex-col items-center text-center mb-8">
            {/* Logo Gym Barbell Wrapper with glow */}
            <div
              style={{
                background:
                  "linear-gradient(135deg, var(--accent-violet) 0%, var(--accent-violet-light) 100%)",
              }}
              className="w-16 h-16 rounded-[22px] flex items-center justify-center mb-5 transform hover:rotate-6 hover:scale-105 transition-all duration-300"
            >
              {savedCredentials.logoUrl &&
              !savedCredentials.logoUrl.startsWith("/logo.png") ? (
                <img
                  src={savedCredentials.logoUrl}
                  alt="Logo"
                  className="w-full h-full object-cover rounded-[22px]"
                />
              ) : (
                <DumbbellIcon />
              )}
            </div>

            <h1
              style={{ color: isDarkMode ? "#f9fafb" : "#0f172a" }}
              className="text-2xl font-black tracking-tight leading-tight"
            >
              بوابة دخول {savedCredentials.gymName || "الخشن"}
            </h1>
            <p
              style={{ color: isDarkMode ? "#9ca3af" : "#475569" }}
              className="text-[14px] font-semibold mt-2.5 max-w-[280px]"
            >
              لوحة إدارة الاشتراكات واللاعبين لنظام{" "}
              <span className="text-[var(--accent-violet-light)] font-bold">
                {savedCredentials.gymName || "الخشن"}
              </span>
            </p>
          </div>

          <form onSubmit={handleLogin} className="flex flex-col gap-5">
            {/* Phone Field */}
            <div className="flex flex-col gap-2">
              <label
                style={{ color: isDarkMode ? "#cbd5e1" : "#334155" }}
                className="text-[13px] font-bold"
              >
                رقم الهاتف
              </label>
              <div className="relative">
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="07XXXXXXXXX"
                  style={{
                    background: isDarkMode
                      ? "rgba(255, 255, 255, 0.05)"
                      : "#f8fafc",
                    borderColor: isDarkMode
                      ? "rgba(255, 255, 255, 0.1)"
                      : "#e2e8f0",
                    color: isDarkMode ? "#f9fafb" : "#0f172a",
                  }}
                  className="w-full h-12 pr-11 pl-4 rounded-2xl border text-[15px] font-semibold outline-none focus:border-[var(--accent-violet-light)] focus:bg-white focus:ring-2 focus:ring-[var(--accent-violet)]/20 transition-all placeholder:text-slate-400"
                  dir="ltr"
                />
                <span
                  style={{ color: isDarkMode ? "#64748b" : "#94a3b8" }}
                  className="absolute right-4 top-1/2 -translate-y-1/2"
                >
                  <PhoneIcon />
                </span>
              </div>
            </div>

            {/* Password Field */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <label
                  style={{ color: isDarkMode ? "#cbd5e1" : "#334155" }}
                  className="text-[13px] font-bold"
                >
                  كلمة المرور
                </label>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  style={{
                    background: isDarkMode
                      ? "rgba(255, 255, 255, 0.05)"
                      : "#f8fafc",
                    borderColor: isDarkMode
                      ? "rgba(255, 255, 255, 0.1)"
                      : "#e2e8f0",
                    color: isDarkMode ? "#f9fafb" : "#0f172a",
                  }}
                  className="w-full h-12 pr-11 pl-12 rounded-2xl border text-[15px] font-semibold outline-none focus:border-[var(--accent-violet-light)] focus:bg-white focus:ring-2 focus:ring-[var(--accent-violet)]/20 transition-all placeholder:text-slate-400"
                  dir="ltr"
                />
                <span
                  style={{ color: isDarkMode ? "#64748b" : "#94a3b8" }}
                  className="absolute right-4 top-1/2 -translate-y-1/2"
                >
                  <LockIcon />
                </span>

                {/* Show/Hide Button */}
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ color: isDarkMode ? "#64748b" : "#94a3b8" }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 hover:text-[var(--accent-violet-light)] active:scale-90 transition-all p-1"
                  aria-label={
                    showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"
                  }
                >
                  {showPassword ? <EyeSlashIcon /> : <EyeIcon />}
                </button>
              </div>
            </div>

            {/* Login Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              style={{
                background:
                  "linear-gradient(135deg, var(--accent-violet) 0%, var(--accent-violet-light) 100%)",
              }}
              className="w-full h-12 rounded-2xl text-[var(--accent-text-solid)] font-extrabold text-[15px] flex items-center justify-center cursor-pointer hover:opacity-95 hover:shadow-lg active:scale-98 disabled:opacity-70 transition-all mt-4"
            >
              {isLoading ? (
                <div className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
              ) : (
                "تسجيل الدخول"
              )}
            </button>
          </form>

          <div className="mt-8 text-center border-t border-slate-200/80 dark:border-white/10 pt-5">
            <span
              style={{ color: isDarkMode ? "#64748b" : "#94a3b8" }}
              className="text-[12px] font-semibold tracking-wider"
            >
              نظام الخشن المتكامل لإدارة الصالات الرياضية © 2026
            </span>
          </div>
        </div>
      </BorderBeam>
    </div>
  );
}
