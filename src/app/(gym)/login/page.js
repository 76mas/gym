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
    xmlns="http://www.w3.org/2000/svg"
    width="1.3em"
    height="1.3em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path
      fill="currentColor"
      fillOpacity="0"
      stroke="currentColor"
      strokeDasharray="62"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M8 3c0.5 0 2.5 4.5 2.5 5c0 1 -1.5 2 -2 3c-0.5 1 0.5 2 1.5 3c0.39 0.39 2 2 3 1.5c1 -0.5 2 -2 3 -2c0.5 0 5 2 5 2.5c0 2 -1.5 3.5 -3 4c-1.5 0.5 -2.5 0.5 -4.5 0c-2 -0.5 -3.5 -1 -6 -3.5c-2.5 -2.5 -3 -4 -3.5 -6c-0.5 -2 -0.5 -3 0 -4.5c0.5 -1.5 2 -3 4 -3Z"
    >
      <animate
        fill="freeze"
        attributeName="stroke-dashoffset"
        dur="0.6s"
        values="62;0"
      />
      <animate
        fill="freeze"
        attributeName="fill-opacity"
        begin="0.7s"
        dur="0.4s"
        to="1"
      />
    </path>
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
    width="1.3em"
    height="1.3em"
    viewBox="0 0 16 16"
  >
    <path d="M0 0h16v16H0z" fill="none" />
    <path
      fill="currentColor"
      d="m10.12 10.827l4.026 4.027a.5.5 0 0 0 .708-.708l-13-13a.5.5 0 1 0-.708.708l3.23 3.23A6 6 0 0 0 3.2 6.182a6.7 6.7 0 0 0-1.117 1.982c-.021.061-.047.145-.047.145l-.018.062s-.076.497.355.611a.5.5 0 0 0 .611-.355l.001-.003l.008-.025l.035-.109a5.7 5.7 0 0 1 .945-1.674a5 5 0 0 1 1.124-1.014L6.675 7.38a2.5 2.5 0 1 0 3.446 3.446m-.74-.74A1.5 1.5 0 1 1 7.413 8.12zM6.32 4.2l.854.854Q7.564 5 8 5c2.044 0 3.286.912 4.028 1.817a5.7 5.7 0 0 1 .945 1.674q.025.073.035.109l.008.025v.003l.001.001a.5.5 0 0 0 .966-.257v-.003l-.001-.004l-.004-.013a2 2 0 0 0-.06-.187a6.7 6.7 0 0 0-1.117-1.982C11.905 5.089 10.396 4 8.002 4c-.618 0-1.177.072-1.681.199"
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

  return (
    <div className="relative min-h-screen bg-[var(--bg-primary)] w-full flex items-center justify-center p-4 md:p-8 select-none">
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
          border: "1px solid var(--border-color)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          boxShadow: isDarkMode
            ? "0 25px 50px -12px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.05)"
            : "0 25px 50px -12px rgba(15, 23, 42, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.9)",
        }}
        className="w-full max-w-[460px] bg-[var(--bg-card)] rounded-[32px] p-8 md:p-10 z-10 transition-all duration-300 transform scale-100"
      >
        <div className="flex flex-col items-center text-center mb-8">
          {/* Logo Gym Barbell Wrapper */}
          <div
            style={{
              background:
                "linear-gradient(135deg, var(--accent-violet) 0%, var(--accent-violet-light) 100%)",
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
            لوحة إدارة الاشتراكات واللاعبين لنظام{" "}
            <span className="text-[var(--accent-violet-light)] font-bold">
              الخشن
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
                placeholder="07XXXXXXXXX"
                style={{
                  background: "var(--bg-secondary)",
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
            </div>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                style={{
                  background: "var(--bg-secondary)",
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
            }}
            className="w-full h-12 rounded-2xl text-[var(--accent-text-solid)] font-extrabold text-[15px] flex items-center justify-center cursor-pointer hover:opacity-95 active:scale-98 disabled:opacity-70 transition-all mt-4"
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
