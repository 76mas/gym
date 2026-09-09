"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { ConfigProvider, theme as antdTheme } from "antd";
import { usePathname } from "next/navigation";
import ThemeSelectorModal from "./ThemeSelectorModal";

const ThemeContext = createContext();

// === توثيق متغيرات الوضع المضيء (Light Mode Variables Documentation) ===
// تؤثر هذه المتغيرات على خلفيات الكروت، الصفحات والمكونات في جميع الثيمات بالوضع المضيء (موحد وبخلفية بيضاء/رمادية هادئة)
const defaultLightVars = {
  "--bg-primary": "#f1f5f9", // الخلفية العامة لصفحات لوحة التحكم (الخلفية الرمادية الفاتحة)
  "--bg-secondary": "#ffffff", // خلفية القائمة الجانبية والكروت والجداول
  "--bg-card": "#ffffff", // خلفية بطاقات البيانات والمدخلات الرئيسية
  "--bg-elevated": "#e2e8f0", // خلفية العناصر المرتفعة ورؤوس الجداول (Table Headers)
  "--border-color": "rgba(15, 23, 42, 0.08)", // حدود الكروت الرفيعة والفاصل بين العناصر
  "--bg-glass": "rgba(255, 255, 255)", // خلفية شريط الهيدر العلوي شبه الشفافة (تأثير الزجاج المضبب)
  "--bg-glass-bright": "rgba(255, 255, 255, 0.9)", // خلفية الهيدر العلوي في وضع التركيز أو التثبيت
  "--modal-bg": "rgba(255, 255, 255, 0.98)", // خلفية النوافذ المنبثقة (Modals)
  "--modal-input-bg": "#f8fafc", // خلفية حقول الإدخال داخل النوافذ المنبثقة
  "--modal-btn-default-bg": "#ffffff", // لون أزرار المودال الافتراضية
  "--modal-btn-default-hover-bg": "#f1f5f9", // لون أزرار المودال عند التحويم (hover)

  // Unified Clean White Hero Banner for Light Mode (with primary colored wave/rings)
  "--hero-bg": "#ffffff",
  "--hero-border": "rgba(15, 23, 42, 0.08)",
  "--hero-shadow": "0 10px 30px rgba(0, 0, 0, 0.02)",
  "--hero-text-title": "var(--text-primary)",
  "--hero-text-desc": "var(--text-secondary)",
  "--hero-orb-1": "transparent",
  "--accent-text-solid": "#ffffff", // لون النص داخل الأزرار الصلبة ذات اللون الأساسي (افتراضياً أبيض)
};

// === توثيق متغيرات الوضع المظلم (Dark Mode Variables Documentation) ===
// تؤثر هذه المتغيرات على خلفية كروت وتفاصيل لوحة التحكم بالوضع المظلم (ثابتة بلون كربوني وسواد عميق لجميع الثيمات)
const defaultDarkVars = {
  "--bg-secondary": "#0e0f0f", // خلفية الكروت والـ Sidebar والمودلات والجداول (فحمي داكن جداً ورياضي فاخر)
  "--bg-card": "#0e0f0f", // خلفية بطاقات الإحصائيات والمعلومات الأساسية
  "--bg-elevated": "#0e0f0f", // خلفية رؤوس الجداول والقوائم المنسدلة والعناصر المرتفعة
  "--border-color": "rgba(255, 255, 255, 0.06)", // حدود الكروت والمدخلات بالوضع الليلي لمنع تشتت العين
  "--bg-glass": "#0e0f0f", // خلفية الهيدر العلوي شبه الشفافة بالوضع الليلي
  "--bg-glass-bright": "#0e0f0f", // خلفية الهيدر العلوي المثبت بالوضع الليلي
  "--modal-bg": "#161616", // خلفية المودالات بالوضع الليلي
  "--modal-input-bg": "#161616", // خلفية حقول الإدخال والمدخلات الرقمية والمنسدلة (تمنح عمقاً داخلياً)
  "--modal-btn-default-bg": "rgba(34, 36, 35, 0.5)", // خلفية الأزرار الافتراضية بالمودالات
  "--modal-btn-default-hover-bg": "rgba(34, 36, 35, 0.8)", // خلفية أزرار المودالات عند التحويم

  // Default dark hero text variables
  "--hero-text-title": "#ffffff",
  "--hero-text-desc": "#9ca3af",
  "--accent-text-solid": "#ffffff", // لون النص داخل الأزرار الصلبة بالوضع الداكن (افتراضياً أبيض)
};

export const themesData = {
  indigo: {
    id: "indigo",
    name: "البنفسجي الملكي (Indigo)",
    color: "#4f46e5",
    primary: { light: "#4f46e5", dark: "#5f55fa" },
    waveColors: {
      light: { primary: "#4f46e5", secondary: "#6366f1" },
      dark: { primary: "#5f55fa", secondary: "#818cf8" },
    },
    lightVars: {
      ...defaultLightVars,
      "--accent-violet": "#4f46e5",
      "--accent-violet-light": "#6366f1",
      "--border-bright": "rgba(99, 102, 241, 0.25)",
      "--avatar-bg": "rgba(99, 102, 241, 0.08)",
      "--avatar-border": "rgba(99, 102, 241, 0.15)",
      "--avatar-text": "#4f46e5",
      "--hero-text-secondary": "#4f46e5",
    },
    darkVars: {
      ...defaultDarkVars,
      "--bg-primary": "#09090b",
      "--accent-violet": "#5f55fa",
      "--accent-violet-light": "#818cf8",
      "--border-bright": "rgba(99, 102, 241, 0.35)",
      "--avatar-bg": "rgba(99, 102, 241, 0.15)",
      "--avatar-border": "rgba(99, 102, 241, 0.25)",
      "--avatar-text": "#a5b4fc",
      "--hero-bg": "#060809",
      "--hero-border": "rgba(99, 102, 241, 0.2)",
      "--hero-text-secondary": "#818cf8",
      "--hero-orb-1":
        "radial-gradient(circle, rgba(99, 102, 241, 0.1) 0%, transparent 70%)",
    },
  },

  lime: {
    id: "lime",
    name: "الفسفوري الرياضي (Lime)",
    color: "#bbff00",
    primary: { light: "#bbff00", dark: "#bbff00" },
    waveColors: {
      light: { primary: "#bbff00", secondary: "#7a9300" },
      dark: { primary: "#bbff00", secondary: "#d4ff4d" },
    },
    lightVars: {
      ...defaultLightVars,
      "--accent-violet": "#bbff00",
      "--accent-violet-light": "#9ecb00",
      "--border-bright": "rgba(187, 255, 0, 0.3)",
      "--avatar-bg": "rgba(187, 255, 0, 0.12)",
      "--avatar-border": "rgba(187, 255, 0, 0.25)",
      "--avatar-text": "#5c7e00",
      "--hero-text-secondary": "#bbff00",
      "--accent-text-solid": "#070900",
    },
    darkVars: {
      ...defaultDarkVars,
      "--bg-primary": "#070900",
      "--accent-violet": "#bbff00",
      "--accent-violet-light": "#d4ff4d",
      "--border-bright": "rgba(187, 255, 0, 0.4)",
      "--avatar-bg": "rgba(187, 255, 0, 0.2)",
      "--avatar-border": "rgba(187, 255, 0, 0.35)",
      "--avatar-text": "#bbff00",
      "--hero-bg": "#050700",
      "--hero-border": "rgba(187, 255, 0, 0.25)",
      "--hero-text-secondary": "#d4ff4d",
      "--hero-orb-1":
        "radial-gradient(circle, rgba(187, 255, 0, 0.15) 0%, transparent 70%)",
      "--accent-text-solid": "#070900",
    },
  },

  teal: {
    id: "teal",
    name: "التركواز النيون (Teal)",
    color: "#1cf7d0",
    primary: { light: "#15ebd3", dark: "#1cf7d0" },
    waveColors: {
      light: { primary: "#1cf7d0", secondary: "#15ebd3" },
      dark: { primary: "#1cf7d0", secondary: "#5eead4" },
    },
    lightVars: {
      ...defaultLightVars,
      "--accent-violet": "#15ebd3",
      "--accent-violet-light": "#1cf7d0",
      "--border-bright": "rgba(28, 247, 208, 0.35)",
      "--avatar-bg": "rgba(28, 247, 208, 0.12)",
      "--avatar-border": "rgba(28, 247, 208, 0.25)",
      "--avatar-text": "#078a76",
      "--hero-text-secondary": "#15ebd3",
      "--accent-text-solid": "#070900", // نص أسود داكن للأزرار الصلبة
    },
    darkVars: {
      ...defaultDarkVars,
      "--bg-primary": "#040a09",
      "--accent-violet": "#1cf7d0",
      "--accent-violet-light": "#5eead4",
      "--border-bright": "rgba(28, 247, 208, 0.4)",
      "--avatar-bg": "rgba(28, 247, 208, 0.2)",
      "--avatar-border": "rgba(28, 247, 208, 0.35)",
      "--avatar-text": "#1cf7d0",
      "--hero-bg": "#020706",
      "--hero-border": "rgba(28, 247, 208, 0.25)",
      "--hero-text-secondary": "#5eead4",
      "--hero-orb-1":
        "radial-gradient(circle, rgba(28, 247, 208, 0.15) 0%, transparent 70%)",
      "--accent-text-solid": "#070900", // نص أسود داكن للأزرار الصلبة
    },
  },

  orange: {
    id: "orange",
    name: "البرتقالي الرياضي (Orange)",
    color: "#df4e00",
    primary: { light: "#df4e00", dark: "#ff5e0b" },
    waveColors: {
      light: { primary: "#df4e00", secondary: "#b33e00" },
      dark: { primary: "#df4e00", secondary: "#ff7733" },
    },
    lightVars: {
      ...defaultLightVars,
      "--accent-violet": "#df4e00",
      "--accent-violet-light": "#f96315",
      "--border-bright": "rgba(223, 78, 0, 0.3)",
      "--avatar-bg": "rgba(223, 78, 0, 0.1)",
      "--avatar-border": "rgba(223, 78, 0, 0.25)",
      "--avatar-text": "#802d00",
      "--hero-text-secondary": "#df4e00",
      // "--accent-text-solid": "#160708", // نص داكن #411517 للأزرار الصلبة
    },
    darkVars: {
      ...defaultDarkVars,
      "--bg-primary": "#0a0604",
      "--accent-violet": "#df4e00",
      "--accent-violet-light": "#ff7733",
      "--border-bright": "rgba(223, 78, 0, 0.4)",
      "--avatar-bg": "rgba(223, 78, 0, 0.2)",
      "--avatar-border": "rgba(223, 78, 0, 0.35)",
      "--avatar-text": "#ff7733",
      "--hero-bg": "#080403",
      "--hero-border": "rgba(223, 78, 0, 0.25)",
      "--hero-text-secondary": "#ff9966",
      "--hero-orb-1":
        "radial-gradient(circle, rgba(223, 78, 0, 0.15) 0%, transparent 70%)",
      // "--accent-text-solid": "#160708", // نص داكن #411517 للأزرار الصلبة
    },
  },

  "blood-red": {
    id: "blood-red",
    name: "الأحمر الدموي الداكن (Blood Red)",
    color: "#800000",
    primary: { light: "#800000", dark: "#b30000" },
    waveColors: {
      light: { primary: "#e60000", secondary: "#a60000" },
      dark: { primary: "#e60000", secondary: "#ff4d4d" },
    },
    lightVars: {
      ...defaultLightVars,
      "--accent-violet": "#800000",
      "--accent-violet-light": "#a60000",
      "--border-bright": "rgba(128, 0, 0, 0.25)",
      "--avatar-bg": "rgba(128, 0, 0, 0.08)",
      "--avatar-border": "rgba(128, 0, 0, 0.2)",
      "--avatar-text": "#4d0000",
      "--hero-text-secondary": "#800000",
    },
    darkVars: {
      ...defaultDarkVars,
      "--bg-primary": "#060807",
      "--accent-violet": "#e60000",
      "--accent-violet-light": "#ff4d4d",
      "--border-bright": "rgba(230, 0, 0, 0.3)",
      "--avatar-bg": "rgba(230, 0, 0, 0.15)",
      "--avatar-border": "rgba(230, 0, 0, 0.25)",
      "--avatar-text": "#ff4d4d",
      "--hero-bg": "#0a0303",
      "--hero-border": "rgba(230, 0, 0, 0.2)",
      "--hero-text-secondary": "#ffa6a6",
      "--hero-orb-1":
        "radial-gradient(circle, rgba(230, 0, 0, 0.12) 0%, transparent 70%)",
    },
  },

  mint: {
    id: "mint",
    name: "الأخضر الرياضي (Mint)",
    color: "#00d6a1",
    primary: { light: "#00a87e", dark: "#00d6a1" },
    waveColors: {
      light: { primary: "#00d6a1", secondary: "#009670" },
      dark: { primary: "#00d6a1", secondary: "#47ffd0" },
    },
    lightVars: {
      ...defaultLightVars,
      "--accent-violet": "#00a87e",
      "--accent-violet-light": "#00a87e",
      "--border-bright": "rgba(0, 214, 161, 0.3)",
      "--avatar-bg": "rgba(0, 214, 161, 0.1)",
      "--avatar-border": "rgba(0, 214, 161, 0.2)",
      "--avatar-text": "#008563",
      "--hero-text-secondary": "#00a87e",
    },
    darkVars: {
      ...defaultDarkVars,
      "--bg-primary": "#060807",
      "--accent-violet": "#00a87e",
      "--accent-violet-light": "#00a87e",
      "--border-bright": "rgba(0, 214, 161, 0.4)",
      "--avatar-bg": "rgba(0, 214, 161, 0.2)",
      "--avatar-border": "rgba(0, 214, 161, 0.3)",
      "--avatar-text": "#47ffd0",
      "--hero-bg": "#060809",
      "--hero-border": "rgba(0, 214, 161, 0.25)",
      "--hero-text-secondary": "#47ffd0",
      "--hero-orb-1":
        "radial-gradient(circle, rgba(0, 214, 161, 0.15) 0%, transparent 70%)",
    },
  },

  rose: {
    id: "rose",
    name: "الوردي الناري (Rose)",
    color: "#d600af",
    primary: { light: "#ae008e", dark: "#d600af" },
    waveColors: {
      light: { primary: "#9d0080", secondary: "#c2009e" },
      dark: { primary: "#d600af", secondary: "#f352d6" },
    },
    lightVars: {
      ...defaultLightVars,
      "--accent-violet": "#ae008e",
      "--accent-violet-light": "#d600af",
      "--border-bright": "rgba(214, 0, 175, 0.25)",
      "--avatar-bg": "rgba(214, 0, 175, 0.08)",
      "--avatar-border": "rgba(214, 0, 175, 0.15)",
      "--avatar-text": "#ae008e",
      "--hero-text-secondary": "#ae008e",
    },
    darkVars: {
      ...defaultDarkVars,
      "--bg-primary": "#060807",
      "--accent-violet": "#d600af",
      "--accent-violet-light": "#f352d6",
      "--border-bright": "rgba(214, 0, 175, 0.35)",
      "--avatar-bg": "rgba(214, 0, 175, 0.18)",
      "--avatar-border": "rgba(214, 0, 175, 0.28)",
      "--avatar-text": "#f352d6",
      "--hero-bg": "#060809",
      "--hero-border": "rgba(214, 0, 175, 0.2)",
      "--hero-text-secondary": "#f352d6",
      "--hero-orb-1":
        "radial-gradient(circle, rgba(214, 0, 175, 0.1) 0%, transparent 70%)",
    },
  },

  cyan: {
    id: "cyan",
    name: "الأزرق الجليدي (Cyan)",
    color: "#44bff3",
    primary: { light: "#0ea5e9", dark: "#44bff3" },
    waveColors: {
      light: { primary: "#44bff3", secondary: "#44bff3" },
      dark: { primary: "#44bff3", secondary: "#44bff3" },
    },
    lightVars: {
      ...defaultLightVars,
      "--accent-violet": "#0ea5e9",
      "--accent-violet-light": "#44bff3",
      "--border-bright": "rgba(68, 191, 243, 0.3)",
      "--avatar-bg": "rgba(68, 191, 243, 0.1)",
      "--avatar-border": "rgba(68, 191, 243, 0.2)",
      "--avatar-text": "#0284c7",
      "--hero-text-secondary": "#0ea5e9",
    },
    darkVars: {
      ...defaultDarkVars,
      "--bg-primary": "#060809",
      "--accent-violet": "#44bff3",
      "--accent-violet-light": "#8ee3ff",
      "--border-bright": "rgba(68, 191, 243, 0.4)",
      "--avatar-bg": "rgba(68, 191, 243, 0.2)",
      "--avatar-border": "rgba(68, 191, 243, 0.3)",
      "--avatar-text": "#8ee3ff",
      "--hero-bg": "#060809",
      "--hero-border": "rgba(68, 191, 243, 0.25)",
      "--hero-text-secondary": "#8ee3ff",
      "--hero-orb-1":
        "radial-gradient(circle, rgba(68, 191, 243, 0.15) 0%, transparent 70%)",
    },
  },

  "neon-green": {
    id: "neon-green",
    name: "النيون الرياضي (Neon Green)",
    color: "#00ff91",
    primary: { light: "#00ff91", dark: "#00ff91" },
    waveColors: {
      light: { primary: "#00ff91", secondary: "#00b365" },
      dark: { primary: "#00ff91", secondary: "#52ffac" },
    },
    lightVars: {
      ...defaultLightVars,
      "--accent-violet": "#00ff91",
      "--accent-violet-light": "#00cc74",
      "--border-bright": "rgba(0, 255, 145, 0.35)",
      "--avatar-bg": "rgba(0, 255, 145, 0.12)",
      "--avatar-border": "rgba(0, 255, 145, 0.25)",
      "--avatar-text": "#007a44",
      "--hero-text-secondary": "#00a85d",
      "--accent-text-solid": "#051008",
    },
    darkVars: {
      ...defaultDarkVars,
      "--bg-primary": "#030805",
      "--accent-violet": "#00ff91",
      "--accent-violet-light": "#52ffac",
      "--border-bright": "rgba(0, 255, 145, 0.4)",
      "--avatar-bg": "rgba(0, 255, 145, 0.2)",
      "--avatar-border": "rgba(0, 255, 145, 0.35)",
      "--avatar-text": "#00ff91",
      "--hero-bg": "#020704",
      "--hero-border": "rgba(0, 255, 145, 0.25)",
      "--hero-text-secondary": "#52ffac",
      "--hero-orb-1":
        "radial-gradient(circle, rgba(0, 255, 145, 0.15) 0%, transparent 70%)",
      "--accent-text-solid": "#051008",
    },
  },

  monochrome: {
    id: "monochrome",
    name: "الأسود والأبيض (Monochrome)",
    color: "#232323",
    primary: { light: "#232323", dark: "#e1e1e1" },
    waveColors: {
      light: { primary: "#232323", secondary: "#555555" },
      dark: { primary: "#e1e1e1", secondary: "#8c8c8c" },
    },
    lightVars: {
      ...defaultLightVars,
      "--accent-violet": "#232323",
      "--accent-violet-light": "#3f3f3f",
      "--border-bright": "rgba(35, 35, 35, 0.25)",
      "--avatar-bg": "rgba(35, 35, 35, 0.08)",
      "--avatar-border": "rgba(35, 35, 35, 0.15)",
      "--avatar-text": "#232323",
      "--hero-text-secondary": "#232323",
      "--accent-text-solid": "#ffffff",
    },
    darkVars: {
      ...defaultDarkVars,
      "--bg-primary": "#080808",
      "--accent-violet": "#e1e1e1",
      "--accent-violet-light": "#ffffff",
      "--border-bright": "rgba(225, 225, 225, 0.25)",
      "--avatar-bg": "rgba(225, 225, 225, 0.12)",
      "--avatar-border": "rgba(225, 225, 225, 0.2)",
      "--avatar-text": "#e1e1e1",
      "--hero-bg": "#080808",
      "--hero-border": "rgba(225, 225, 225, 0.15)",
      "--hero-text-secondary": "#e1e1e1",
      "--hero-orb-1":
        "radial-gradient(circle, rgba(225, 225, 225, 0.08) 0%, transparent 70%)",
      "--accent-text-solid": "#171717",
    },
  },
};

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("dark");
  const [colorTheme, setColorTheme] = useState("monochrome");
  const [colorPickerOpen, setColorPickerOpen] = useState(false);
  const pathname = usePathname();
  const isShopAdmin = pathname && pathname.startsWith("/shopadmin");

  useEffect(() => {
    const savedTheme = localStorage.getItem("gym-theme") || "dark";
    setTheme(savedTheme);
    const savedColorTheme =
      localStorage.getItem("gym-color-theme") || "monochrome";
    setColorTheme(savedColorTheme);
  }, []);

  const isDarkMode = theme === "dark";

  // Apply Light/Dark class
  useEffect(() => {
    localStorage.setItem("gym-theme", theme);
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add("dark");
      root.classList.remove("light");
    } else {
      root.classList.add("light");
      root.classList.remove("dark");
    }
  }, [theme, isDarkMode]);

  // Apply CSS Custom Variables for the dynamic theme
  useEffect(() => {
    localStorage.setItem("gym-color-theme", colorTheme);
    const root = window.document.documentElement;
    const activeThemeData =
      themesData[colorTheme] ||
      themesData.monochrome ||
      themesData["neon-green"] ||
      themesData.indigo;
    const targetVars = isDarkMode
      ? activeThemeData.darkVars
      : activeThemeData.lightVars;

    Object.entries(targetVars).forEach(([key, val]) => {
      root.style.setProperty(key, val);
    });
  }, [colorTheme, isDarkMode]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const currentThemeData =
    themesData[colorTheme] ||
    themesData.monochrome ||
    themesData["neon-green"] ||
    themesData.indigo;
  const primaryColor = isDarkMode
    ? currentThemeData.primary.dark
    : currentThemeData.primary.light;

  const varsObj = isDarkMode
    ? currentThemeData.darkVars
    : currentThemeData.lightVars;

  const modalBg = varsObj["--bg-secondary"];
  const textColor = isDarkMode ? "#f9fafb" : "#0f172a";
  const inputBg = varsObj["--modal-input-bg"];
  const border = varsObj["--border-color"];
  const cardBg = varsObj["--bg-card"];
  const elevatedBg = varsObj["--bg-elevated"];
  const tableHeaderBg = varsObj["--bg-elevated"];

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const toggleSidebar = () => {
    setSidebarCollapsed((prev) => !prev);
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
        isDarkMode,
        sidebarCollapsed,
        toggleSidebar,
        colorTheme,
        setColorTheme,
        themes: themesData,
        colorPickerOpen,
        setColorPickerOpen,
      }}
    >
      <ConfigProvider
        direction="rtl"
        theme={{
          algorithm: isDarkMode
            ? antdTheme.darkAlgorithm
            : antdTheme.defaultAlgorithm,
          token: {
            colorPrimary: primaryColor,
            borderRadius: 14,
            fontFamily: "inherit",
            colorTextLightSolid: varsObj["--accent-text-solid"] || "#ffffff",
          },
          components: {
            Card: {
              colorBgContainer: cardBg,
              colorBorderSecondary: border,
            },
            Table: {
              colorBgContainer: cardBg,
              colorHeaderBg: tableHeaderBg,
              colorBorder: border,
              colorRowHoverBg: isDarkMode
                ? `${primaryColor}14`
                : `${primaryColor}0d`,
            },
            Modal: {
              colorBgElevated: modalBg,
              colorTextHeading: textColor,
              colorIcon: textColor,
              colorIconHover: primaryColor,
              borderRadiusLG: 24,
            },
            Input: {
              colorBgContainer: inputBg,
              colorBorder: border,
              colorText: textColor,
              colorTextPlaceholder: isDarkMode ? "#5e5a7e" : "#9ca3af",
              borderRadius: 12,
              controlHeight: 44,
              activeBorderColor: primaryColor,
              hoverBorderColor: primaryColor,
            },
            InputNumber: {
              colorBgContainer: inputBg,
              colorBorder: border,
              colorText: textColor,
              colorTextPlaceholder: isDarkMode ? "#5e5a7e" : "#9ca3af",
              borderRadius: 12,
              controlHeight: 44,
              activeBorderColor: primaryColor,
              hoverBorderColor: primaryColor,
            },
            Select: {
              colorBgContainer: inputBg,
              colorBorder: border,
              colorText: textColor,
              borderRadius: 12,
              controlHeight: 44,
            },
            Button: {
              colorTextLightSolid: varsObj["--accent-text-solid"] || "#ffffff",
              primaryColor: varsObj["--accent-text-solid"] || "#ffffff",
            },
            Checkbox: {
              colorPrimary: primaryColor,
              colorText: textColor,
              colorPrimaryHover: primaryColor,
              colorWhite: varsObj["--accent-text-solid"] || "#ffffff",
              checkColor: varsObj["--accent-text-solid"] || "#ffffff",
            },
            Tooltip: {
              colorTextLightSolid: "#ffffff",
            },
            Message: {
              contentBg: modalBg,
              contentColor: textColor,
            },
          },
        }}
      >
        {children}
        <ThemeSelectorModal />
      </ConfigProvider>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
