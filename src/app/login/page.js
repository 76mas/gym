"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { message } from "antd";
import { useTheme } from "@/components/ThemeProvider";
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
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-5 h-5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M2.25 6.622c0-1.277.949-2.3 2.198-2.3h1.86a2.25 2.25 0 0 1 2.224 1.81c.204.9.497 1.77.868 2.593A2.25 2.25 0 0 1 8.878 11.14l-1.948 1.948a12.01 12.01 0 0 0 5.78 5.78l1.948-1.948a2.25 2.25 0 0 1 2.513-.48c.821.37 1.69.663 2.593.868a2.25 2.25 0 0 1 1.81 2.224v1.86c0 1.25-1.021 2.25-2.25 2.25h-.34c-11.75 0-21.25-9.5-21.25-21.25v-.34Z"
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
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-5 h-5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12c1.386 4.178 5.32 7.178 9.963 7.178 1.488 0 2.9-.308 4.185-.865m2.774-2.774a9.983 9.983 0 0 0 2.766-3.539c-1.386-4.178-5.32-7.178-9.963-7.178-1.488 0-2.9.308-4.185.865L12 12m0 0H8.25m3.75 0v3.75m9.75-9.75-16.5 16.5"
    />
  </svg>
);

const DumbbellIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="2em"
    height="2em"
    viewBox="0 0 24 24"
    className="text-white"
  >
    <path
      fill="currentColor"
      d="M20.5 10.5h-1v-2c0-.825-.675-1.5-1.5-1.5h-2v1h-8v-1h-2c-.825 0-1.5.675-1.5 1.5v2h-1c-.825 0-1.5.675-1.5 1.5v1c0 .825.675 1.5 1.5 1.5h1v2c0 .825.675 1.5 1.5 1.5h2v-1h8v1h2c.825 0 1.5-.675 1.5-1.5v-2h1c.825 0 1.5-.675 1.5-1.5v-1c0-.825-.675-1.5-1.5-1.5zm-15 4.5h-1v-4h1v4zm1.5-5.5h1v6h-1v-6zm9.5 6.5h-8v-6h8v6zm2-.5h-1v-6h1v6zm2-.5h-1v-4h1v4z"
    />
  </svg>
);

export default function LoginPage() {
  const router = useRouter();
  const { toggleTheme, isDarkMode } = useTheme();

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [savedCredentials, setSavedCredentials] = useState({
    phone: "07701234567",
    password: "adminpassword123",
    gymName: "الخشن",
    logoUrl: "/images/logo1.png",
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
          logoUrl: "/images/logo1.png",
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
        // Match settings page localStorage format for gym branding consistency
        const newSettings = {
          phone: res.gym.phone,
          name: res.gym.name,
          logoUrl: res.gym.logoUrl || "/images/logo1.png",
          uniqueName: res.gym.uniqueName,
        };
        localStorage.setItem("gym-settings", JSON.stringify(newSettings));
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

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center p-4 md:p-8 select-none">
      {/* ── Background Glow Orbs ── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div
          className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] rounded-full opacity-35 blur-[120px] transition-all duration-1000"
          style={{
            background:
              "radial-gradient(circle, var(--accent-violet) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute -bottom-[10%] -right-[10%] w-[50%] h-[50%] rounded-full opacity-35 blur-[120px] transition-all duration-1000"
          style={{
            background: "radial-gradient(circle, #06b6d4 0%, transparent 70%)",
          }}
        />
      </div>

      {/* ── Theme Switcher ── */}
      <div className="absolute top-6 left-6 z-50">
        <button
          onClick={toggleTheme}
          style={{
            background: "var(--bg-glass-bright)",
            border: "1px solid var(--border-color)",
            color: "var(--text-secondary)",
          }}
          className="w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer active:scale-95 transition-all shadow-md"
        >
          {isDarkMode ? <SunIcon /> : <MoonIcon />}
        </button>
      </div>

      {/* ── Glassmorphism Login Card ── */}
      <div
        style={{
          background: isDarkMode
            ? "rgba(17, 24, 39, 0.75)"
            : "rgba(255, 255, 255, 0.85)",
          border: "1px solid var(--border-color)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          boxShadow: isDarkMode
            ? "0 25px 50px -12px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.05)"
            : "0 25px 50px -12px rgba(15, 23, 42, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.9)",
        }}
        className="w-full max-w-[460px] rounded-[32px] p-8 md:p-10 z-10 transition-all duration-300 transform scale-100"
      >
        <div className="flex flex-col items-center text-center mb-8">
          {/* Logo Gym Barbell Wrapper */}
          <div
            style={{
              background:
                "linear-gradient(135deg, var(--accent-violet) 0%, var(--accent-violet-light) 100%)",
              boxShadow: "0 10px 24px rgba(99, 102, 241, 0.35)",
            }}
            className="w-16 h-16 rounded-[22px] flex items-center justify-center mb-5 transform hover:rotate-6 transition-all duration-300"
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
            style={{ color: "var(--text-primary)" }}
            className="text-2xl font-black tracking-tight leading-tight"
          >
            بوابة دخول الخشن
          </h1>
          <p
            style={{ color: "var(--text-secondary)" }}
            className="text-[14px] font-semibold mt-2.5 max-w-[280px]"
          >
            لوحة إدارة الاشتراكات واللاعبين لـ{" "}
            <span className="text-[var(--accent-violet-light)] font-bold">
              {savedCredentials.gymName}
            </span>
          </p>
        </div>

        <form onSubmit={handleLogin} className="flex flex-col gap-5">
          {/* Phone Field */}
          <div className="flex flex-col gap-2">
            <label
              style={{ color: "var(--text-secondary)" }}
              className="text-[13px] font-bold"
            >
              رقم الهاتف
            </label>
            <div className="relative">
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="07701234567"
                style={{
                  background: isDarkMode ? "rgba(9, 13, 22, 0.6)" : "#f8fafc",
                  border: "1px solid var(--border-color)",
                  color: "var(--text-primary)",
                }}
                className="w-full h-12 pr-11 pl-4 rounded-2xl text-[15px] font-semibold outline-none focus:border-[var(--accent-violet-light)] transition-all"
                dir="ltr"
              />
              <span
                style={{ color: "var(--text-muted)" }}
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
                style={{ color: "var(--text-secondary)" }}
                className="text-[13px] font-bold"
              >
                كلمة المرور
              </label>
              <a
                href="#"
                style={{ color: "var(--accent-violet-light)" }}
                className="text-[12px] font-bold hover:underline"
              >
                نسيت كلمة المرور؟
              </a>
            </div>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                style={{
                  background: isDarkMode ? "rgba(9, 13, 22, 0.6)" : "#f8fafc",
                  border: "1px solid var(--border-color)",
                  color: "var(--text-primary)",
                }}
                className="w-full h-12 pr-11 pl-12 rounded-2xl text-[15px] font-semibold outline-none focus:border-[var(--accent-violet-light)] transition-all"
                dir="ltr"
              />
              <span
                style={{ color: "var(--text-muted)" }}
                className="absolute right-4 top-1/2 -translate-y-1/2"
              >
                <LockIcon />
              </span>

              {/* Show/Hide Button */}
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{ color: "var(--text-muted)" }}
                className="absolute left-4 top-1/2 -translate-y-1/2 hover:text-[var(--text-primary)] active:scale-95 transition-all"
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
              boxShadow: "0 6px 20px rgba(99, 102, 241, 0.3)",
            }}
            className="w-full h-12 rounded-2xl text-white font-extrabold text-[15px] flex items-center justify-center cursor-pointer hover:opacity-95 active:scale-98 disabled:opacity-70 transition-all mt-4"
          >
            {isLoading ? (
              <div className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
            ) : (
              "تسجيل الدخول"
            )}
          </button>
        </form>

        <div className="mt-8 text-center border-t border-[var(--border-color)] pt-5">
          <span
            style={{ color: "var(--text-muted)" }}
            className="text-[12px] font-semibold tracking-wider uppercase"
          >
            نظام الخشن المتكامل لإدارة الصالات الرياضية © 2026
          </span>
        </div>
      </div>
    </div>
  );
}
