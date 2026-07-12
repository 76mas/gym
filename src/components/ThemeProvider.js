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
  "--bg-glass": "rgba(255, 255, 255, 0.75)", // خلفية شريط الهيدر العلوي شبه الشفافة (تأثير الزجاج المضبب)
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
      // === ألوان الهوية البصرية للثيم الملكي المضيء ===
      "--accent-violet": "#4f46e5", // اللون الرئيسي للهوية (الأزرار الأساسية، الروابط النشطة، إلخ)
      "--accent-violet-light": "#6366f1", // لون التحويم (Hover) والدرجة المضيئة المكملة للتدرجات
      "--border-bright": "rgba(99, 102, 241, 0.25)", // حدود المدخلات النشطة والعناصر المحددة
      "--avatar-bg": "rgba(99, 102, 241, 0.08)", // خلفية الأيقونات الرمزية وعنصر القائمة الجانبية النشط
      "--avatar-border": "rgba(99, 102, 241, 0.15)", // حدود الأيقونات الرمزية والـ Active Item border
      "--avatar-text": "#4f46e5", // نصوص الأيقونات الرمزية
      "--hero-text-secondary": "#4f46e5", // نصوص المسميات داخل البطاقة الترحيبية
    },
    darkVars: {
      ...defaultDarkVars,
      // === ألوان الهوية البصرية للثيم الملكي المظلم ===
      "--bg-primary": "#09090b", // خلفية الصفحة العامة المظلمة (قريب جداً من السواد مع تلميح بنفسجي باهت)
      "--accent-violet": "#5f55fa", // اللون الفوسفوري المميز بالأزرار النشطة والـ Focus بالوضع المظلم
      "--accent-violet-light": "#818cf8", // لون التحويم للمدخلات والأيقونات بالوضع المظلم
      "--border-bright": "rgba(99, 102, 241, 0.35)", // الحدود المضيئة للمدخلات المحددة بالوضع المظلم
      "--avatar-bg": "rgba(99, 102, 241, 0.15)", // خلفية العنصر المختار بالقائمة الجانبية (Sidebar Active Item)
      "--avatar-border": "rgba(99, 102, 241, 0.25)", // حدود العنصر المختار بالقائمة الجانبية
      "--avatar-text": "#a5b4fc", // نصوص العنصر المختار وعنصر الـ Avatar بالوضع المظلم
      "--hero-bg": "#060809",
      "--hero-border": "rgba(99, 102, 241, 0.2)", // حدود البطاقة الترحيبية
      "--hero-text-secondary": "#818cf8", // نصوص البطاقة الترحيبية بالوضع المظلم
      "--hero-orb-1":
        "radial-gradient(circle, rgba(99, 102, 241, 0.1) 0%, transparent 70%)", // الإضاءة التفاعلية الدائرية بالوضع المظلم
    },
  },

  lime: {
    id: "lime",
    name: "الفسفوري الرياضي (Lime)",
    color: "#bbff00",
    primary: { light: "#bbff00", dark: "#bbff00" },
    waveColors: {
      light: { primary: "#bbff00", secondary: "#7a9300" }, // ألوان داكنة للفسفوري لتظهر بوضوح تام على الخلفية البيضاء
      dark: { primary: "#bbff00", secondary: "#d4ff4d" },
    },
    lightVars: {
      ...defaultLightVars,
      "--accent-violet": "#bbff00",
      "--accent-violet-light": "#9ecb00", // درجة أغمق قليلاً ومناسبة للقراءة في الوضع الفاتح
      "--border-bright": "rgba(187, 255, 0, 0.3)",
      "--avatar-bg": "rgba(187, 255, 0, 0.12)",
      "--avatar-border": "rgba(187, 255, 0, 0.25)",
      "--avatar-text": "#5c7e00", // لون نص داكن وواضح ومريح للعين على الخلفيات الفاتحة
      "--hero-text-secondary": "#bbff00",
      "--accent-text-solid": "#070900", // نص أسود للأزرار الصلبة لأن الخلفية فسفورية ساطعة
    },
    darkVars: {
      ...defaultDarkVars,
      "--bg-primary": "#070900", // خلفية داكنة جداً مائلة للزيتوني الفاتم لتتماشى مع الهوية
      "--accent-violet": "#bbff00",
      "--accent-violet-light": "#d4ff4d", // درجة أفتح تشع بوضوح في الوضع الداكن
      "--border-bright": "rgba(187, 255, 0, 0.4)",
      "--avatar-bg": "rgba(187, 255, 0, 0.2)",
      "--avatar-border": "rgba(187, 255, 0, 0.35)",
      "--avatar-text": "#bbff00",
      "--hero-bg": "#050700",
      "--hero-border": "rgba(187, 255, 0, 0.25)",
      "--hero-text-secondary": "#d4ff4d",
      "--hero-orb-1":
        "radial-gradient(circle, rgba(187, 255, 0, 0.15) 0%, transparent 70%)",
      "--accent-text-solid": "#070900", // نص أسود للأزرار الصلبة حتى بالوضع الداكن
    },
  },
  "blood-red": {
    id: "blood-red",
    name: "الأحمر الدموي الداكن (Blood Red)",
    color: "#800000", // اللون الظاهري في القائمة (ماروني/دموي متزن)
    primary: { light: "#800000", dark: "#b30000" }, // درجة أفتح قليلاً في الداكن لتشع بوضوح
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
      "--avatar-text": "#4d0000", // نص دموي داكن جداً ومريح للقراءة
      "--hero-text-secondary": "#800000",
    },
    darkVars: {
      ...defaultDarkVars,
      "--bg-primary": "#060807", // خلفية سوداء بلمحة دموية داكنة جداً
      "--accent-violet": "#e60000", // أحمر قاني يشع في الظلام للـ accents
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
      light: { primary: "#00d6a1", secondary: "#009670" }, // أخضر غامق مشبع للوضع المضيء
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
      light: { primary: "#9d0080", secondary: "#c2009e" }, // وردي غامق مشبع للوضع المضيء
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
      light: { primary: "#44bff3", secondary: "#44bff3" }, // أزرق غامق مشبع للوضع المضيء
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
};

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("dark"); // Default is dark as requested
  const [colorTheme, setColorTheme] = useState("indigo");
  const [colorPickerOpen, setColorPickerOpen] = useState(false);
  const pathname = usePathname();
  const isShopAdmin = pathname && pathname.startsWith("/shopadmin");

  useEffect(() => {
    const savedTheme = localStorage.getItem("gym-theme") || "dark";
    setTheme(savedTheme);
    const savedColorTheme = localStorage.getItem("gym-color-theme") || "indigo";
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
    const activeThemeData = themesData[colorTheme] || themesData.indigo;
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

  const currentThemeData = themesData[colorTheme] || themesData.indigo;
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
            colorTextLightSolid: colorTheme === "lime" ? "#000000" : "#ffffff",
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
            Checkbox: {
              colorPrimary: primaryColor,
              colorText: textColor,
              colorPrimaryHover: primaryColor,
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
