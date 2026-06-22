"use client";

import React from "react";
import { Modal as AntdModal } from "antd";

import { useTheme } from "@/components/ThemeProvider";

export default function Modal({ className = "", styles = {}, ...props }) {
  const { isDarkMode } = useTheme();

  const mergedStyles = {
    mask: {
      backdropFilter: "blur(.8px)",
      WebkitBackdropFilter: "blur(.8px)",
      background: isDarkMode ? "rgba(7, 7, 15, 0.8)" : "rgba(220, 220, 230, 0.4)",
      ...styles.mask,
    },
    content: {
      background: isDarkMode ? "rgba(12, 12, 22, 0.92)" : "rgba(255, 255, 255, 0.95)",
      backdropFilter: "blur(24px)",
      WebkitBackdropFilter: "blur(24px)",
      border: isDarkMode ? "1px solid rgba(139, 92, 246, 0.12)" : "1px solid rgba(124, 58, 237, 0.08)",
      borderRadius: "20px",
      boxShadow: isDarkMode
        ? "0 24px 64px rgba(0, 0, 0, 0.55), 0 0 40px rgba(124, 58, 237, 0.08)"
        : "0 24px 64px rgba(124, 58, 237, 0.06), 0 4px 20px rgba(0, 0, 0, 0.04)",
      ...styles.content,
    },
    header: {
      background: "transparent",
      borderBottom: isDarkMode ? "1px solid rgba(139, 92, 246, 0.12)" : "1px solid rgba(124, 58, 237, 0.08)",
      paddingBottom: "14px",
      marginBottom: "16px",
      ...styles.header,
    },
    body: {
      // background: "transparent",
      background: isDarkMode ? "rgba(12, 12, 22, 1)" : "rgba(255, 255, 255, 1)",
      ...styles.body,
    },
    footer: {
      background: "transparent",
      borderTop: isDarkMode ? "1px solid rgba(139, 92, 246, 0.12)" : "1px solid rgba(124, 58, 237, 0.08)",
      paddingTop: "16px",
      marginTop: "16px",
      ...styles.footer,
    },
  };

  return (
    <AntdModal
      className={`gym-modal ${className}`}
      centered
      styles={mergedStyles}
      {...props}
    />
  );
}
