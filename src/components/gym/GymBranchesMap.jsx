"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { useTheme } from "@/components/ThemeProvider";
import BorderGlow from "@/components/BorderGlow";

// Dynamically import Leaflet container to prevent SSR issues
const GymBranchesMapContainer = dynamic(
  () => import("./GymBranchesMapContainer"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full min-h-[380px] bg-[var(--bg-card)] rounded-2xl flex flex-col items-center justify-center gap-3 animate-pulse border border-[var(--border-color)]">
        <div className="w-10 h-10 rounded-full border-3 border-[var(--accent-violet)] border-t-transparent animate-spin" />
        <span className="text-xs font-bold text-[var(--text-secondary)]">
          جاري تحميل خريطة الأفرع المباشرة...
        </span>
      </div>
    ),
  }
);

export default function GymBranchesMap({
  branches = [],
  selectedBranchId,
  onSelectBranch,
  isPickingLocation = false,
  pickedCoords = null,
  onTogglePickMode = null,
  onPickLocation = null,
}) {
  const { isDarkMode } = useTheme();
  const [tileStyle, setTileStyle] = useState("auto"); // 'auto' | 'dark' | 'light' | 'satellite'
  const [resetTrigger, setResetTrigger] = useState(0);

  const validCount = branches.filter(
    (b) => !isNaN(parseFloat(b.lat)) && !isNaN(parseFloat(b.lng))
  ).length;

  const handleResetView = () => {
    if (onSelectBranch) onSelectBranch(null);
    setResetTrigger((prev) => prev + 1);
  };

  const tileOptions = [
    { key: "auto", label: "تلقائي" },
    { key: "dark", label: "داكن" },
    { key: "light", label: "فاتح" },
    { key: "satellite", label: "قمر صناعي" },
  ];

  return (
    <BorderGlow
      edgeSensitivity={30}
      glowColor="270 80 60"
      backgroundColor="var(--bg-card)"
      borderRadius={24}
      glowRadius={50}
      glowIntensity={1}
      coneSpread={25}
      animated={false}
      colors={["#c084fc", "#f472b6", "#38bdf8"]}
      className="w-full overflow-hidden shadow-lg border border-[var(--border-color)]"
    >
      <div className="flex flex-col w-full">
        {/* ── Map Header Toolbar ── */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 sm:p-4 border-b border-[var(--border-color)] bg-[var(--bg-elevated)]/60 backdrop-blur-md select-none">
          {/* Title & Active Counter */}
          <div className="flex items-center gap-2.5">
            <div
              style={{
                background: "var(--avatar-bg)",
                color: "var(--avatar-text)",
                border: "1px solid var(--avatar-border)",
              }}
              className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 shadow-sm"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="1.5em"
                height="1.5em"
                viewBox="0 0 24 24"
              >
                <path d="M0 0h24v24H0z" fill="none" />
                <g fill="none">
                  <path
                    stroke="currentColor"
                    strokeWidth="1.5"
                    d="M5.5 8.757C5.5 6.958 7.067 5.5 9 5.5s3.5 1.458 3.5 3.257c0 1.785-1.117 3.868-2.86 4.613a1.64 1.64 0 0 1-1.28 0c-1.743-.745-2.86-2.828-2.86-4.613Z"
                  />
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="1.5"
                    d="m14 14l6.5 6.5M14 14l-7.605 7.605M14 14l2-2m5.607-5.606L19 9"
                  />
                  <path
                    fill="currentColor"
                    d="M10 9a1 1 0 1 1-2 0a1 1 0 0 1 2 0"
                  />
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="1.5"
                    d="M2 12c0 4.714 0 7.071 1.464 8.535C4.93 22 7.286 22 12 22s7.071 0 8.535-1.465C22 19.072 22 16.714 22 12s0-7.071-1.465-8.536C19.072 2 16.714 2 12 2S4.929 2 3.464 3.464c-.973.974-1.3 2.343-1.409 4.536"
                  />
                </g>
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3
                  style={{ color: "var(--text-primary)" }}
                  className="font-extrabold text-sm sm:text-base leading-tight"
                >
                  خرائط مواقع الأفرع المباشرة
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-500/15 text-emerald-500 border border-emerald-500/30">
                  مباشر ({validCount})
                </span>
              </div>
              <p
                style={{ color: "var(--text-secondary)" }}
                className="text-[11px] font-medium mt-0.5"
              >
                انقر على إحدى النقاط للتوجيه أو انقر على الخريطة لإضافة فرع
              </p>
            </div>
          </div>

          {/* Map Controls: Dedicated Add Branch Button + Tile Style Switcher */}
          <div className="flex items-center gap-2 flex-wrap">
            {/* Dedicated Location Picking Mode Button */}
            <div
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border-color)",
                padding: "3px",
                borderRadius: "14px",
                display: "flex",
                alignItems: "center",
                position: "relative",
              }}
              className="select-none text-xs font-bold"
            >
              {tileOptions.map((opt) => {
                const isSelected = tileStyle === opt.key;
                return (
                  <button
                    key={opt.key}
                    onClick={() => setTileStyle(opt.key)}
                    className={`relative px-2.5 py-1 rounded-[10px] cursor-pointer transition-colors duration-300 z-10 ${
                      isSelected
                        ? "text-[var(--accent-text-solid)] font-black"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                    style={{ background: "transparent", border: "none" }}
                  >
                    {isSelected && (
                      <motion.div
                        layoutId="activeMapTileStyleTab"
                        style={{ background: "var(--accent-violet)" }}
                        className="absolute inset-0 rounded-[10px] z-0"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}
                    <span className="relative z-10">{opt.label}</span>
                  </button>
                );
              })}
            </div>

            {onTogglePickMode && (
              <button
                onClick={onTogglePickMode}
                style={{
                  background: isPickingLocation
                    ? "var(--border-bright)"
                    : "var(--accent-violet)",
                  color: "var(--accent-text-solid)",
                  border: "none",
                  padding: "7px 6px",
                  borderRadius: "12px",
                  fontSize: "12px",
                  fontWeight: "800",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  transition: "all 0.3s ease",
                }}
                className="shrink-0 hover:opacity-90 active:scale-95 select-none"
              >
                <span
                  className={
                    isPickingLocation ? "animate-bounce text-sm" : "text-sm"
                  }
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="1.4em"
                    height="1.4em"
                    viewBox="0 0 24 24"
                    color="var(--accent-text-solid)"
                  >
                    <path d="M0 0h24v24H0z" fill="none" />
                    <g fill="none" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        d="M19.361 17c.746.456 1.139.973 1.139 1.5s-.393 1.044-1.139 1.5s-1.819.835-3.111 1.098s-2.758.402-4.25.402s-2.958-.139-4.25-.402S5.385 20.456 4.639 20S3.5 19.027 3.5 18.5s.393-1.044 1.139-1.5"
                      />
                      <path d="M19.5 10c0 5.018-5.488 8.403-7.075 9.276a.87.87 0 0 1-.85 0C9.988 18.403 4.5 15.018 4.5 10c0-4.5 3.634-7.5 7.5-7.5c4 0 7.5 3 7.5 7.5Z" />
                      <circle cx="12" cy="10" r="3.5" />
                    </g>
                  </svg>
                </span>
                <span>
                  {isPickingLocation
                    ? "تحديد موقع بالنقر (نشط)"
                    : "إضافة فرع بالنقر على الخريطة"}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* ── Active Pick Mode Floating Banner ── */}
        {isPickingLocation && (
          <div className="bg-[var(--accent-violet)]/10 border-y border-[var(--accent-violet)]/30 p-2.5 px-4 flex items-center justify-between gap-3 text-xs select-none backdrop-blur-sm">
            <div className="flex items-center gap-2 text-[var(--accent-violet)] font-bold">
              <span className="w-2.5 h-2.5 flex justify-center items-center rounded-full bg-[var(--accent-violet)] animate-ping shrink-0" />
              <span className="flex   gap-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="1.4em"
                  height="1.4em"
                  viewBox="0 0 24 24"
                  className="text-[var(--accent-violet)]"
                >
                  <path d="M0 0h24v24H0z" fill="none" />
                  <g fill="none" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      d="M19.361 17c.746.456 1.139.973 1.139 1.5s-.393 1.044-1.139 1.5s-1.819.835-3.111 1.098s-2.758.402-4.25.402s-2.958-.139-4.25-.402S5.385 20.456 4.639 20S3.5 19.027 3.5 18.5s.393-1.044 1.139-1.5"
                    />
                    <path d="M19.5 10c0 5.018-5.488 8.403-7.075 9.276a.87.87 0 0 1-.85 0C9.988 18.403 4.5 15.018 4.5 10c0-4.5 3.634-7.5 7.5-7.5c4 0 7.5 3 7.5 7.5Z" />
                    <circle cx="12" cy="10" r="3.5" />
                  </g>
                </svg>
                <p className="">
                  انقر في أي مكان على الخريطة لتحديد موقع الفرع الجديد واستخراج
                  الإحداثيات تلقائياً
                </p>
              </span>
            </div>
            {onTogglePickMode && (
              <button
                onClick={onTogglePickMode}
                className="px-3 py-1 rounded-lg bg-[var(--accent-violet)]  cursor-pointer font-extrabold hover:opacity-90 transition-colors shrink-0"
              >
                إلغاء
              </button>
            )}
          </div>
        )}

        {/* ── Horizontal Branch Quick Selector Bar with Sliding Active Tab ── */}
        {branches.length > 0 && (
          <div className="flex items-center gap-2 p-2.5 px-4 bg-[var(--bg-card)]/80 border-b border-[var(--border-color)] overflow-x-auto scrollbar-hide select-none relative">
            <span className="text-[11px] font-bold text-[var(--text-secondary)] shrink-0 z-10">
              توجيه سريع:
            </span>

            <div
              style={{
                background: "var(--bg-elevated)",
                border: "1px solid var(--border-color)",
                padding: "3px",
                borderRadius: "9999px",
                display: "inline-flex",
                alignItems: "center",
                gap: "2px",
              }}
              className="select-none text-xs font-bold shrink-0"
            >
              {/* All Branches Button */}
              <button
                onClick={() => onSelectBranch && onSelectBranch(null)}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-bold shrink-0 cursor-pointer transition-colors duration-300 z-10 ${
                  !selectedBranchId
                    ? "text-[var(--accent-text-solid)] font-extrabold"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
                style={{ background: "transparent", border: "none" }}
              >
                {!selectedBranchId && (
                  <motion.div
                    layoutId="activeBranchQuickPillTab"
                    style={{ background: "var(--accent-violet)" }}
                    className="absolute inset-0 rounded-full z-0"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                    }}
                  />
                )}
                <span className="relative z-10">الكل ({branches.length})</span>
              </button>

              {/* Individual Branch Buttons */}
              {branches.map((b) => {
                const isSelected = b.id === selectedBranchId;
                const hasCoords =
                  !isNaN(parseFloat(b.lat)) && !isNaN(parseFloat(b.lng));
                return (
                  <button
                    key={b.id}
                    onClick={() => onSelectBranch && onSelectBranch(b.id)}
                    disabled={!hasCoords}
                    className={`relative flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold shrink-0 transition-colors duration-300 cursor-pointer z-10 ${
                      !hasCoords
                        ? "opacity-40 cursor-not-allowed text-[var(--text-muted)]"
                        : isSelected
                          ? "text-[var(--accent-text-solid)] font-extrabold"
                          : "text-[var(--text-primary)] hover:text-[var(--accent-violet-light)]"
                    }`}
                    style={{ background: "transparent", border: "none" }}
                  >
                    {isSelected && (
                      <motion.div
                        layoutId="activeBranchQuickPillTab"
                        style={{ background: "var(--accent-violet)" }}
                        className="absolute inset-0 rounded-full z-0"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="1.4em"
                        height="1.4em"
                        viewBox="0 0 24 24"
                      >
                        <path d="M0 0h24v24H0z" fill="none" />
                        <g fill="none" stroke="currentColor">
                          <path
                            strokeLinecap="round"
                            d="M19.361 17c.746.456 1.139.973 1.139 1.5s-.393 1.044-1.139 1.5s-1.819.835-3.111 1.098s-2.758.402-4.25.402s-2.958-.139-4.25-.402S5.385 20.456 4.639 20S3.5 19.027 3.5 18.5s.393-1.044 1.139-1.5"
                          />
                          <path d="M19.5 10c0 5.018-5.488 8.403-7.075 9.276a.87.87 0 0 1-.85 0C9.988 18.403 4.5 15.018 4.5 10c0-4.5 3.634-7.5 7.5-7.5c4 0 7.5 3 7.5 7.5Z" />
                          <circle cx="12" cy="10" r="3.5" />
                        </g>
                      </svg>
                      <span>{b.name}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ── Leaflet Container Frame ── */}
        <div className="w-full h-[360px] sm:h-[420px] relative z-0">
          <GymBranchesMapContainer
            branches={branches}
            selectedBranchId={selectedBranchId}
            onSelectBranch={onSelectBranch}
            isDarkMode={isDarkMode}
            tileStyle={tileStyle}
            resetTrigger={resetTrigger}
            isPickingLocation={isPickingLocation}
            pickedCoords={pickedCoords}
            onPickLocation={onPickLocation}
          />
        </div>
      </div>
    </BorderGlow>
  );
}
