"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { ConfigProvider, theme as antdTheme } from "antd";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("dark"); // Default is dark as requested

  useEffect(() => {
    const savedTheme = localStorage.getItem("gym-theme") || "dark";
    setTheme(savedTheme);
  }, []);

  useEffect(() => {
    localStorage.setItem("gym-theme", theme);
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      root.classList.remove("light");
    } else {
      root.classList.add("light");
      root.classList.remove("dark");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const isDarkMode = theme === "dark";
  const modalBg = isDarkMode ? "#111827" : "#ffffff";
  const textColor = isDarkMode ? "#f9fafb" : "#0f172a";
  const inputBg = isDarkMode ? "rgba(9, 13, 22, 0.6)" : "#f8fafc";
  const border = isDarkMode ? "rgba(255, 255, 255, 0.08)" : "rgba(15, 23, 42, 0.08)";
  const primaryColor = "#4f46e5";

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const toggleSidebar = () => {
    setSidebarCollapsed((prev) => !prev);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, isDarkMode, sidebarCollapsed, toggleSidebar }}>
      <ConfigProvider
        direction="rtl"
        theme={{
          algorithm: isDarkMode ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
          token: {
            colorPrimary: primaryColor,
            borderRadius: 14,
            fontFamily: "inherit",
          },
          components: {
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
              hoverBorderColor: "rgba(124, 58, 237, 0.5)",
            },
            InputNumber: {
              colorBgContainer: inputBg,
              colorBorder: border,
              colorText: textColor,
              colorTextPlaceholder: isDarkMode ? "#5e5a7e" : "#9ca3af",
              borderRadius: 12,
              controlHeight: 44,
              activeBorderColor: primaryColor,
              hoverBorderColor: "rgba(124, 58, 237, 0.5)",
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
          },
        }}
      >
        {children}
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
