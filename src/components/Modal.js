"use client";

import React from "react";
import { Modal as AntdModal } from "antd";

import { useTheme } from "@/components/ThemeProvider";

export default function Modal({ className = "", styles = {}, closable = false, ...props }) {
  const { isDarkMode } = useTheme();

  const mergedStyles = {
    mask: {
      backdropFilter: "blur(4px)",
      WebkitBackdropFilter: "blur(4px)",
      background: isDarkMode ? "rgba(0, 0, 0, 0.6)" : "rgba(15, 23, 42, 0.35)",
      ...styles.mask,
    },
    content: {
      background: "var(--modal-bg)",
      backdropFilter: "blur(24px)",
      WebkitBackdropFilter: "blur(24px)",
      border: "1px solid var(--border-color)",
      borderRadius: "20px",
      boxShadow: "var(--modal-shadow)",
      ...styles.content,
    },
    header: {
      background: "transparent",
      borderBottom: "1px solid var(--border-color)",
      paddingBottom: "14px",
      marginBottom: "16px",
      ...styles.header,
    },
    body: {
      background: "transparent", // Transparent to guarantee visual consistency
      ...styles.body,
    },
    footer: {
      background: "transparent",
      borderTop: "1px solid var(--border-color)",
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
      closable={closable}
      {...props}
    />
  );
}
