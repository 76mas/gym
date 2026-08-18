"use client";

import { useEffect, useState } from "react";
import { Spin } from "antd";
import { LoadingOutlined } from "@ant-design/icons";
import { motion, AnimatePresence } from "framer-motion";

const BranchIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="2.4rem"
    height="2.4rem"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path
      fill="currentColor"
      d="M6.72 16.64a1 1 0 1 1 .56 1.92c-.5.146-.86.3-1.091.44c.238.143.614.303 1.136.452C8.48 19.782 10.133 20 12 20s3.52-.218 4.675-.548c.523-.149.898-.309 1.136-.452c-.23-.14-.59-.294-1.09-.44a1 1 0 0 1 .559-1.92c.668.195 1.28.445 1.75.766c.435.299.97.82.97 1.594c0 .783-.548 1.308-.99 1.607c-.478.322-1.103.573-1.786.768C15.846 21.77 14 22 12 22s-3.846-.23-5.224-.625c-.683-.195-1.308-.446-1.786-.768c-.442-.3-.99-.824-.99-1.607c0-.774.535-1.295.97-1.594c.47-.321 1.082-.571 1.75-.766M12 7.5c-1.54 0-2.502 1.667-1.732 3c.357.619 1.017 1 1.732 1c1.54 0 2.502-1.667 1.732-3A2 2 0 0 0 12 7.5"
      className="duoicon-primary-layer"
    />
    <path
      fill="currentColor"
      d="M12 2a7.5 7.5 0 0 1 7.5 7.5c0 2.568-1.4 4.656-2.85 6.14a16.4 16.4 0 0 1-1.853 1.615c-.594.446-1.952 1.282-1.952 1.282a1.71 1.71 0 0 1-1.69 0a21 21 0 0 1-1.952-1.282A16.4 16.4 0 0 1 7.35 15.64C5.9 14.156 4.5 12.068 4.5 9.5A7.5 7.5 0 0 1 12 2"
      opacity=".3"
    />
  </svg>
);

export default function BranchSwitchingOverlay() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleBranchChange = () => {
      setVisible(true);
      setTimeout(() => setVisible(false), 700);
    };

    window.addEventListener("gymBranchChanged", handleBranchChange);
    return () =>
      window.removeEventListener("gymBranchChanged", handleBranchChange);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="branch-switch-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 99999,
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <motion.div
            initial={{ scale: 0.82, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.82, opacity: 0, y: 12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border-color)",
              borderRadius: "22px",
              padding: "40px 56px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              width: "200px",
              height: "200px",
              gap: "16px",
              boxShadow: "0 32px 80px rgba(0,0,0,0.45)",
            }}
          >
            {/* Branch Icon */}
            <span style={{ color: "var(--accent-violet)" }}>
              <BranchIcon />
            </span>

            {/* Spinner */}
            <Spin />

            {/* Label */}
            <span
              style={{
                color: "var(--text-secondary)",
                fontWeight: 700,
                fontSize: "0.9rem",
                letterSpacing: "0.03em",
                whiteSpace: "nowrap",
              }}
            >
              جارِ تغيير الفرع...
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
