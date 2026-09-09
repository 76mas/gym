"use client";

import React, { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { BorderBeam, Select, Tabs, Tooltip } from "antd";
import { useTheme } from "@/components/ThemeProvider";
import { gymMenuItems, shopMenuItems } from "./Sidebar";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { getBranches } from "@/app/(gym)/branches/action";
import { getSessionUser } from "@/app/(gym)/action";

const BranchIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.4em"
    height="1.4em"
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
      className="duoicon-secondary-layer"
      opacity=".3"
    />
  </svg>
);
const GymIcon = ({ sidebarCollapsed }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={sidebarCollapsed ? "1.1em" : "1.5em"}
    height={sidebarCollapsed ? "1.1em" : "1.5em"}
    viewBox="0 0 50 50"
  >
    <path d="M0 0h50v50H0z" fill="none" />
    <path
      fill="currentColor"
      d="M17.96 44.87c.37.4.35 1.04-.05 1.42l-2.17 2.03c-.4.38-1.04.35-1.41-.05L1.68 34.64c-.37-.4-.35-1.04.05-1.42l2.17-2.03a.996.996 0 0 1 1.41.05zM34.1 19.22c.37.4.35 1.04-.05 1.42L20.38 33.41c-.4.38-1.04.35-1.41-.05l-3.26-3.52c-.37-.4-.35-1.04.05-1.42l13.67-12.77c.4-.37 1.04-.35 1.41.05l3.27 3.52zm-11.49 21.3c.37.4.35 1.04-.05 1.42l-2.17 2.03c-.4.38-1.04.35-1.41-.05L6.34 30.29c-.37-.4-.35-1.04.05-1.42l2.17-2.03c.4-.37 1.04-.35 1.41.05l12.65 13.63zm21.06-20.81c.37.4.35 1.04-.05 1.42l-2.17 2.03c-.4.38-1.04.35-1.41-.05L27.4 9.48c-.37-.4-.35-1.04.05-1.42l2.18-2.03c.4-.37 1.04-.35 1.41.05l12.64 13.63zm4.64-4.34c.37.4.35 1.04-.05 1.42l-2.17 2.03c-.4.38-1.04.35-1.41-.05L32.04 5.14c-.37-.4-.35-1.04.05-1.42l2.17-2.03a.997.997 0 0 1 1.41.05l12.64 13.64z"
    />
  </svg>
);
// === Icons ===
const ToggleIcon = ({ collapsed }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-5 h-5 transition-transform duration-300"
  >
    {collapsed ? (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15.75 19.5 8.25 12l7.5-7.5"
      /> // Arrow pointing Left in RTL (to expand)
    ) : (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8.25 4.5l7.5 7.5-7.5 7.5"
      /> // Arrow pointing Right in RTL (to collapse)
    )}
  </svg>
);

const ColorIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    viewBox="0 0 100 100"
  >
    <path d="M0 0h100v100H0z" fill="none" />
    <path
      fill="currentColor"
      d="M44.55 10.521C18.234 10.521 0 31.574 0 42.101c0 10.525 5.263 18.42 15.79 18.42s15.789 2.631 15.789 10.526c0 10.527 7.895 18.421 18.42 18.421c34.211 0 50-18.42 50-36.842c0-31.579-23.87-42.105-55.449-42.105m-7.024 10.526a6.58 6.58 0 1 1 0 13.159a6.58 6.58 0 0 1 0-13.159m21.053 0a6.58 6.58 0 1 1 0 13.159a6.58 6.58 0 0 1 0-13.159M77.63 31.574a6.579 6.579 0 1 1 0 13.157a6.579 6.579 0 0 1 0-13.157m-58.526 1.263a6.58 6.58 0 1 1 0 13.158a6.58 6.58 0 0 1 0-13.158M54 63.152a7.895 7.895 0 0 1 7.895 7.895c0 4.36-5.535 7.895-9.895 7.895a7.895 7.895 0 0 1-7.895-7.895c0-4.36 5.535-7.895 9.895-7.895"
      color="currentColor"
    />
  </svg>
);

const ShopIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.5em"
    height="1.5em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path
      fill="currentColor"
      d="M14.5 21.991V18.5c0-.935 0-1.402-.201-1.75a1.5 1.5 0 0 0-.549-.549C13.402 16 12.935 16 12 16s-1.402 0-1.75.201a1.5 1.5 0 0 0-.549.549c-.201.348-.201.815-.201 1.75v3.491z"
    />
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M5.732 12c-.89 0-1.679-.376-2.232-.967V14c0 3.771 0 5.657 1.172 6.828c.943.944 2.348 1.127 4.828 1.163h5c2.48-.036 3.885-.22 4.828-1.163C20.5 19.657 20.5 17.771 20.5 14v-2.966a3.06 3.06 0 0 1-5.275-1.789l-.073-.728a3.167 3.167 0 1 1-6.307.038l-.069.69A3.06 3.06 0 0 1 5.732 12m8.768 6.5v3.491h-5V18.5c0-.935 0-1.402.201-1.75a1.5 1.5 0 0 1 .549-.549C10.598 16 11.065 16 12 16s1.402 0 1.75.201a1.5 1.5 0 0 1 .549.549c.201.348.201.815.201 1.75"
      clipRule="evenodd"
      opacity=".5"
    />
    <path
      fill="currentColor"
      d="M9.5 2h5l.652 6.517a3.167 3.167 0 1 1-6.304 0z"
    />
    <path
      fill="currentColor"
      d="M3.33 5.351c.178-.89.267-1.335.448-1.696a3 3 0 0 1 1.889-1.548C6.057 2 6.51 2 7.418 2h2.083l-.725 7.245a3.06 3.06 0 1 1-6.044-.904zm17.34 0c-.178-.89-.267-1.335-.448-1.696a3 3 0 0 0-1.888-1.548C17.944 2 17.49 2 16.582 2H14.5l.725 7.245a3.06 3.06 0 1 0 6.043-.904z"
      opacity=".7"
    />
  </svg>
);

const SunIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.4em"
    height="1.4em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <defs>
      <mask id="SVGvG6RIdLi">
        <path
          fill="#fff"
          d="M12 6c3.31 0 6 2.69 6 6c0 3.31 -2.69 6 -6 6c-3.31 0 -6 -2.69 -6 -6c0 -3.31 2.69 -6 6 -6Z"
        >
          <animate
            fill="freeze"
            attributeName="d"
            dur="0.4s"
            values="M12 2c5.52 0 10 4.48 10 10c0 5.52 -4.48 10 -10 10c-5.52 0 -10 -4.48 -10 -10c0 -5.52 4.48 -10 10 -10Z;M12 6c3.31 0 6 2.69 6 6c0 3.31 -2.69 6 -6 6c-3.31 0 -6 -2.69 -6 -6c0 -3.31 2.69 -6 6 -6Z"
          />
        </path>
        <path d="M22 -4c3.31 0 6 2.69 6 6c0 3.31 -2.69 6 -6 6c-3.31 0 -6 -2.69 -6 -6c0 -3.31 2.69 -6 6 -6Z">
          <animate
            fill="freeze"
            attributeName="d"
            dur="0.4s"
            values="M18 -4c5.52 0 10 4.48 10 10c0 5.52 -4.48 10 -10 10c-5.52 0 -10 -4.48 -10 -10c0 -5.52 4.48 -10 10 -10Z;M22 -4c3.31 0 6 2.69 6 6c0 3.31 -2.69 6 -6 6c-3.31 0 -6 -2.69 -6 -6c0 -3.31 2.69 -6 6 -6Z"
          />
          <set fill="freeze" attributeName="opacity" begin="0.4s" to="0" />
        </path>
      </mask>
    </defs>
    <path fill="currentColor" d="M0 0h24v24H0z" mask="url(#SVGvG6RIdLi)" />
    <g
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    >
      <path d="M12 21v1M21 12h1M12 3v-1M3 12h-1" opacity="0">
        <animateTransform
          attributeName="transform"
          dur="30s"
          repeatCount="indefinite"
          type="rotate"
          values="0 12 12;360 12 12"
        />
        <set fill="freeze" attributeName="opacity" begin="0.4s" to="1" />
        <animate
          fill="freeze"
          attributeName="d"
          begin="0.4s"
          dur="0.2s"
          values="M12 19v1M19 12h1M12 5v-1M5 12h-1;M12 21v1M21 12h1M12 3v-1M3 12h-1"
        />
      </path>
      <path
        d="M18.5 18.5l0.5 0.5M18.5 5.5l0.5 -0.5M5.5 5.5l-0.5 -0.5M5.5 18.5l-0.5 0.5"
        opacity="0"
      >
        <animateTransform
          attributeName="transform"
          dur="30s"
          repeatCount="indefinite"
          type="rotate"
          values="0 12 12;360 12 12"
        />
        <set fill="freeze" attributeName="opacity" begin="0.6s" to="1" />
        <animate
          fill="freeze"
          attributeName="d"
          begin="0.6s"
          dur="0.2s"
          values="M17 17l0.5 0.5M17 7l0.5 -0.5M7 7l-0.5 -0.5M7 17l-0.5 0.5;M18.5 18.5l0.5 0.5M18.5 5.5l0.5 -0.5M5.5 5.5l-0.5 -0.5M5.5 18.5l-0.5 0.5"
        />
      </path>
    </g>
  </svg>
);
const MoonIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.4em"
    height="1.4em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <g fill="currentColor">
      <path
        fillOpacity="0"
        stroke="currentColor"
        strokeDasharray="56"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M7 6c0 6.08 4.92 11 11 11c0.53 0 1.05 -0.04 1.56 -0.11c-1.61 2.47 -4.39 4.11 -7.56 4.11c-4.97 0 -9 -4.03 -9 -9c0 -3.17 1.64 -5.95 4.11 -7.56c-0.07 0.51 -0.11 1.03 -0.11 1.56Z"
      >
        <animate
          fill="freeze"
          attributeName="stroke-dashoffset"
          dur="0.6s"
          values="56;0"
        />
        <animate
          fill="freeze"
          attributeName="fill-opacity"
          begin="0.7s"
          dur="0.15s"
          to=".3"
        />
      </path>
      <path
        d="M15.22 6.03l2.53 -1.94l-3.19 -0.09l-1.06 -3l-1.06 3l-3.19 0.09l2.53 1.94l-0.91 3.06l2.63 -1.81l2.63 1.81l-0.91 -3.06Z"
        opacity="0"
      >
        <animate
          attributeName="opacity"
          begin="0.95s"
          dur="6s"
          keyTimes="0;0.1;0.4;0.5;1"
          repeatCount="indefinite"
          values="0;1;1;0;0"
        />
      </path>
      <path
        d="M19.61 12.25l1.64 -1.25l-2.06 -0.05l-0.69 -1.95l-0.69 1.95l-2.06 0.05l1.64 1.25l-0.59 1.98l1.7 -1.17l1.7 1.17l-0.59 -1.98Z"
        opacity="0"
      >
        <animate
          attributeName="opacity"
          begin="0.95s"
          dur="6s"
          keyTimes="0;0.2;0.3;0.6;0.7;1"
          repeatCount="indefinite"
          values="0;0;1;1;0;0"
        />
      </path>
      <path
        d="M13.61 5.25l1.64 -1.25l-2.06 -0.05l-0.69 -1.95l-0.69 1.95l-2.06 0.05l1.64 1.25l-0.59 1.98l1.7 -1.17l1.7 1.17Z"
        opacity="0"
      >
        <animate
          attributeName="opacity"
          begin="3.95s"
          dur="6s"
          keyTimes="0;0.1;0.4;0.5;1"
          repeatCount="indefinite"
          values="0;1;1;0;0"
        />
      </path>
      <path
        d="M20.83 9.73l1.88 -1.44l-2.37 -0.07l-0.79 -2.22l-0.79 2.23l-2.37 0.07l1.88 1.44l-0.68 2.27l1.95 -1.34l1.95 1.34Z"
        opacity="0"
      >
        <animate
          attributeName="opacity"
          begin="3.95s"
          dur="6s"
          keyTimes="0;0.2;0.3;0.6;0.7;1"
          repeatCount="indefinite"
          values="0;0;1;1;0;0"
        />
      </path>
    </g>
  </svg>
);

export const themeBeamGradients = {
  indigo: {
    dark: [
      { color: "#4f46e5", percent: 0 },
      { color: "#818cf8", percent: 50 },
      { color: "#c7d2fe", percent: 100 },
    ],
    light: [
      { color: "#4338ca", percent: 0 },
      { color: "#6366f1", percent: 50 },
      { color: "#818cf8", percent: 100 },
    ],
  },
  lime: {
    dark: [
      { color: "#84cc16", percent: 0 },
      { color: "#bbff00", percent: 50 },
      { color: "#f7fee7", percent: 100 },
    ],
    light: [
      { color: "#4d7c0f", percent: 0 },
      { color: "#65a30d", percent: 50 },
      { color: "#84cc16", percent: 100 },
    ],
  },
  teal: {
    dark: [
      { color: "#0d9488", percent: 0 },
      { color: "#1cf7d0", percent: 50 },
      { color: "#ccfbf1", percent: 100 },
    ],
    light: [
      { color: "#0f766e", percent: 0 },
      { color: "#14b8a6", percent: 50 },
      { color: "#2dd4bf", percent: 100 },
    ],
  },
  orange: {
    dark: [
      { color: "#ea580c", percent: 0 },
      { color: "#ff7733", percent: 50 },
      { color: "#fed7aa", percent: 100 },
    ],
    light: [
      { color: "#c2410c", percent: 0 },
      { color: "#ea580c", percent: 50 },
      { color: "#fb923c", percent: 100 },
    ],
  },
  "blood-red": {
    dark: [
      { color: "#991b1b", percent: 0 },
      { color: "#e60000", percent: 50 },
      { color: "#fecaca", percent: 100 },
    ],
    light: [
      { color: "#7f1d1d", percent: 0 },
      { color: "#b91c1c", percent: 50 },
      { color: "#ef4444", percent: 100 },
    ],
  },
  mint: {
    dark: [
      { color: "#059669", percent: 0 },
      { color: "#00d6a1", percent: 50 },
      { color: "#d1fae5", percent: 100 },
    ],
    light: [
      { color: "#047857", percent: 0 },
      { color: "#059669", percent: 50 },
      { color: "#34d399", percent: 100 },
    ],
  },
  rose: {
    dark: [
      { color: "#be185d", percent: 0 },
      { color: "#f352d6", percent: 50 },
      { color: "#fce7f3", percent: 100 },
    ],
    light: [
      { color: "#9d174d", percent: 0 },
      { color: "#be185d", percent: 50 },
      { color: "#f43f5e", percent: 100 },
    ],
  },
  cyan: {
    dark: [
      { color: "#0284c7", percent: 0 },
      { color: "#44bff3", percent: 50 },
      { color: "#e0f2fe", percent: 100 },
    ],
    light: [
      { color: "#0369a1", percent: 0 },
      { color: "#0284c7", percent: 50 },
      { color: "#38bdf8", percent: 100 },
    ],
  },
  "neon-green": {
    dark: [
      { color: "#059669", percent: 0 },
      { color: "#00ff91", percent: 50 },
      { color: "#e6fff4", percent: 100 },
    ],
    light: [
      { color: "#047857", percent: 0 },
      { color: "#00c872", percent: 50 },
      { color: "#00ff91", percent: 100 },
    ],
  },
  monochrome: {
    dark: [
      { color: "#404040", percent: 0 },
      { color: "#e1e1e1", percent: 50 },
      { color: "#ffffff", percent: 100 },
    ],
    light: [
      { color: "#171717", percent: 0 },
      { color: "#232323", percent: 50 },
      { color: "#737373", percent: 100 },
    ],
  },
};

const HeaderPattern = ({ isDarkMode }) => (
  <div
    className="absolute inset-0 z-0 pointer-events-none rounded-3xl overflow-hidden"
    style={{
      backgroundImage: `url("https://3mh43jqkxu.ucarecd.net/d8cce9b8-2325-4122-8453-55124a6d7d77/-/preview/588x406/")`,
      backgroundRepeat: "repeat",
      backgroundSize: "220px",
      opacity: isDarkMode ? 0.03 : 0.04,
      filter: isDarkMode ? "invert(1) brightness(1.1)" : "none",
    }}
  />
);

export default function Header({ mobileOnly, desktopOnly }) {
  const router = useRouter();
  const pathname = usePathname();
  const {
    toggleTheme,
    isDarkMode,
    sidebarCollapsed,
    toggleSidebar,
    setColorPickerOpen,
    colorTheme,
  } = useTheme();

  const beamColor = React.useMemo(() => {
    const currentThemeGradients =
      themeBeamGradients[colorTheme] || themeBeamGradients.indigo;
    return isDarkMode
      ? currentThemeGradients.dark
      : currentThemeGradients.light;
  }, [colorTheme, isDarkMode]);
  const [gymInfo, setGymInfo] = useState({
    name: "الخشن",
    logoUrl: "/images/logo.png",
  });

  const [branches, setBranches] = useState([]);
  const [selectedBranch, setSelectedBranch] = useState(null);
  const [loadingBranches, setLoadingBranches] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [branchSwitching, setBranchSwitching] = useState(false);

  // Load current authenticated user session
  useEffect(() => {
    async function loadUser() {
      try {
        const res = await getSessionUser();
        if (res?.success && res?.user) {
          setCurrentUser(res.user);
          if (res.user.branchId) {
            setSelectedBranch(res.user.branchId);
            localStorage.setItem("selected-branch-id", res.user.branchId);
          } else {
            const savedBranch = localStorage.getItem("selected-branch-id");
            if (savedBranch) {
              setSelectedBranch(savedBranch === "0" ? 0 : savedBranch);
            }
          }
        }
      } catch (err) {
        console.error("Error fetching session user:", err);
      }
    }
    loadUser();
  }, []);

  // Load gym info on mount / settings update
  useEffect(() => {
    const loadGymInfo = () => {
      const saved = localStorage.getItem("gym-settings");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          setGymInfo({
            name: parsed.name || "الخشن",
            logoUrl: parsed.logoUrl || "/images/logo.png",
          });
        } catch (e) {
          console.error(e);
        }
      }
    };

    loadGymInfo();
    window.addEventListener("gymSettingsUpdated", loadGymInfo);
    return () => {
      window.removeEventListener("gymSettingsUpdated", loadGymInfo);
    };
  }, []);

  // Fetch branches for Select dropdown
  useEffect(() => {
    async function fetchBranches() {
      setLoadingBranches(true);
      try {
        const res = await getBranches();
        if (res?.success && res?.branches) {
          setBranches(res.branches);
          if (res.branches.length > 0 && selectedBranch === null) {
            const savedBranch = localStorage.getItem("selected-branch-id");
            if (savedBranch) {
              setSelectedBranch(savedBranch === "0" ? 0 : savedBranch);
            } else {
              setSelectedBranch(0);
            }
          }
        }
      } catch (err) {
        console.error("Error fetching branches:", err);
      } finally {
        setLoadingBranches(false);
      }
    }
    fetchBranches();
  }, []);

  const handleBranchChange = (value) => {
    setBranchSwitching(true);
    setSelectedBranch(value);
    localStorage.setItem("selected-branch-id", String(value));
    window.dispatchEvent(
      new CustomEvent("gymBranchChanged", { detail: { branchId: value } })
    );
    setTimeout(() => setBranchSwitching(false), 700);
  };

  const isShopAdmin = pathname && pathname.startsWith("/shopadmin");
  const activeMenuItems = isShopAdmin ? shopMenuItems : gymMenuItems;

  // Title calculation
  const currentItem =
    activeMenuItems.find((item) => item.href === pathname) ||
    activeMenuItems[0];
  const pageTitle = currentItem
    ? currentItem.label
    : isShopAdmin
      ? "لوحة التحكم"
      : "الرئيسية";

  // Mobile Tabs configuration
  const tabItems = activeMenuItems.map((item) => ({
    key: item.href,
    label: (
      <span className="flex items-center gap-1.5 font-bold text-[14px]">
        {item.icon}
        <span>{item.label}</span>
      </span>
    ),
  }));

  const handleTabChange = (key) => {
    router.push(key);
  };

  if (mobileOnly) {
    return (
      <>
        {/* ── Mobile Sticky Header ── */}
        <header
          style={{
            background: "var(--bg-glass-bright)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            borderBottom: "1px solid var(--border-color)",
          }}
          className="lg:hidden fixed top-0 left-0 right-0 z-[100] flex items-center justify-between h-[56px] px-4 overflow-hidden"
        >
          <HeaderPattern isDarkMode={isDarkMode} />

          {/* Brand Bar */}
          <div className="flex items-center gap-3 relative z-10">
            <div
              style={{
                background:
                  "linear-gradient(135deg, var(--accent-violet) 0%, var(--accent-violet-light) 100%)",
              }}
              className="w-8 h-8 rounded-xl flex items-center justify-center overflow-hidden flex-shrink-0"
            >
              {gymInfo.logoUrl ? (
                <img
                  src={gymInfo.logoUrl}
                  alt="Logo"
                  className="w-full h-full object-cover"
                />
              ) : (
                <svg viewBox="0 0 24 24" fill="white" className="w-4 h-4">
                  <path d="M6.5 5A1.5 1.5 0 0 0 5 6.5v11A1.5 1.5 0 0 0 6.5 19h1a1.5 1.5 0 0 0 1.5-1.5v-11A1.5 1.5 0 0 0 7.5 5h-1zm10 0a1.5 1.5 0 0 0-1.5 1.5v11a1.5 1.5 0 0 0 1.5 1.5h1a1.5 1.5 0 0 0 1.5-1.5v-11A1.5 1.5 0 0 0 17.5 5h-1zM9 11h6v2H9v-2z" />
                </svg>
              )}
            </div>
            <span
              style={{ color: "var(--text-primary)" }}
              className="font-extrabold text-[15px] truncate max-w-[180px]"
            >
              {gymInfo.name}
            </span>
          </div>

          <div className="flex items-center gap-2 relative z-10">
            <button
              onClick={() => setColorPickerOpen(true)}
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border-color)",
                color: "var(--text-secondary)",
              }}
              className="w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer active:scale-95 transition-all"
            >
              <ColorIcon />
            </button>
            {/* <Tooltip title={isShopAdmin ? "الصالة" : "المتجر"} placement="bottom"> */}
            <Link
              // target="_blanck"
              href={isShopAdmin ? "/" : "/shopadmin"}
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border-color)",
                color: "var(--text-muted)",
              }}
              className="w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer hover:bg-white/5 active:scale-95 transition-all"
            >
              {isShopAdmin ? <GymIcon /> : <ShopIcon />}
            </Link>
            {/* </Tooltip> */}
            <button
              onClick={toggleTheme}
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border-color)",
                color: "var(--accent-violet)",
              }}
              className="w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer active:scale-95 transition-all"
            >
              {isDarkMode ? <SunIcon /> : <MoonIcon />}
            </button>
          </div>
        </header>

        {/* ── Mobile Floating Bottom Bar ── */}
        <nav
          style={{
            background: isDarkMode
              ? "rgba(10, 15, 30, 0.3)"
              : "rgba(255, 255, 255, 0.3)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
            border: isDarkMode
              ? "1px solid rgba(255, 255, 255, 0.08)"
              : "1px solid rgba(15, 23, 42, 0.08)",
            // boxShadow: isDarkMode
            //   ? "0 12px 40px -10px rgba(0, 0, 0, 0.6), inset 0 1px 1px rgba(255, 255, 255, 0.05)"
            //   : "0 12px 30px -10px rgba(15, 23, 42, 0.15), inset 0 1px 1px rgba(255, 255, 255, 0.8)",
          }}
          className="lg:hidden fixed active:scale-97 transition-all duration-300 bottom-6 left-1/2 -translate-x-1/2 z-[100] px-3 py-2 rounded-full flex items-center justify-between gap-1.5 w-[92%] sm:w-[75%] max-w-[480px] select-none"
        >
          {activeMenuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.id}
                href={item.href}
                style={{
                  background: isActive
                    ? "linear-gradient(135deg, var(--accent-violet) 0%, var(--accent-violet-light) 100%)"
                    : isDarkMode
                      ? "rgba(255, 255, 255, 0.06)"
                      : "rgba(0, 0, 0, 0.04)",
                  color: isActive ? "#ffffff" : "var(--text-secondary)",
                  // boxShadow: isActive
                  //   ? "0 6px 16px -2px rgba(99, 102, 241, 0.45)"
                  //   : "none",
                  // border: isActive
                  //   ? "1px solid rgba(255, 255, 255, 0.1)"
                  //   : isDarkMode
                  //     ? "1px solid rgba(255, 255, 255, 0.02)"
                  //     : "1px solid rgba(0, 0, 0, 0.01)",
                }}
                className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 active:scale-90 hover:scale-105 cursor-pointer relative group flex-shrink-0"
              >
                <span className="scale-110 flex items-center justify-center">
                  {item.icon}
                </span>
              </Link>
            );
          })}
        </nav>
      </>
    );
  }

  if (desktopOnly) {
    // ── Desktop Header ──
    return (
      <BorderBeam color={beamColor} count={2} duration={25}>
        <header
          style={{
            background: "var(--bg-glass-bright)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1px solid var(--border-color)",
            // boxShadow: "var(--shadow-main)",
          }}
          className="hidden lg:flex sticky top-4 items-center justify-between h-[72px] px-6 rounded-3xl mb-8 z-40 transition-all duration-300 ease-in-out max-w-7xl mx-auto w-full relative"
        >
          <HeaderPattern isDarkMode={isDarkMode} />

          {/* Right Section: Toggle button and Breadcrumb Title */}
          <div className="flex items-center gap-4 relative z-10">
            <Tooltip
              title={
                sidebarCollapsed ? "توسيع شريط القوائم" : "تقليص شريط القوائم"
              }
              placement="bottom"
            >
              <button
                onClick={toggleSidebar}
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-color)",
                  color: "var(--text-muted)",
                }}
                className="w-10 hover:border-[var(--accent-violet)]! hover:text-[var(--accent-violet)]! h-10 rounded-xl flex items-center justify-center cursor-pointer hover:bg-white/5 active:scale-95 transition-all"
              >
                <ToggleIcon collapsed={sidebarCollapsed} />
              </button>
            </Tooltip>

            <div className="flex flex-col justify-center min-h-[38px] relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={pageTitle}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col"
                >
                  <span
                    style={{ color: "var(--accent-violet)" }}
                    className="text-[11px] font-bold"
                  >
                    لوحة التحكم / {pageTitle}
                  </span>
                  <h1
                    style={{ color: "var(--text-primary)" }}
                    className="text-[16px] font-black leading-tight mt-0.5"
                  >
                    {pageTitle}
                  </h1>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
            }}
            className="flex flex-col items-center justify-center z-10 min-w-[120px]"
          >
            <AnimatePresence mode="wait">
              {isShopAdmin ? (
                <motion.div
                  key="shop-title"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col items-center"
                >
                  <h1 className="font-bold text-2xl dark:text-[var(--accent-violet)] text-[var(--accent-blue-light)]">
                    المتجر
                  </h1>
                  <span
                    style={{ color: "var(--text-muted)" }}
                    className="text-[11px] font-bold"
                  >
                    لوحة تحكم المتجر
                  </span>
                </motion.div>
              ) : (
                <motion.div
                  key="gym-title"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col items-center"
                >
                  <h1 className="font-bold text-2xl dark:text-[var(--accent-violet)] text-[var(--accent-blue-light)]">
                    النادي
                  </h1>
                  <span
                    style={{ color: "var(--text-muted)" }}
                    className="text-[11px] font-bold"
                  >
                    لوحة تحكم النادي
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Left Section: Gym Info & Status indicator */}
          <div className="flex items-center gap-4 relative z-10">
            {/* Gym Name & Badge */}
            <div className="flex items-center gap-2">
              {/* <span
              className="pulse-dot w-2 h-2 rounded-full flex-shrink-0"
              style={{
                background: "var(--accent-violet)",
                boxShadow: "0 0 6px var(--accent-violet-light)",
              }}
            />
            <span
              style={{ color: "var(--text-secondary)" }}
              className="text-[13px] font-bold"
            >
              {gymInfo.name}
            </span> */}

              {currentUser && !currentUser.isSuperAdmin ? (
                <div
                  style={{
                    background: "var(--bg-card)",
                    border: "1px solid var(--border-color)",
                    color: "var(--text-secondary)",
                  }}
                  className="h-10 px-3.5 rounded-xl flex text-md items-center gap-2 font-bold whitespace-nowrap"
                >
                  <span style={{ color: "var(--accent-violet)" }}>
                    <BranchIcon />
                  </span>
                  <span>{currentUser.branchName || "فرع النادي"}</span>
                </div>
              ) : branches.length > 1 ? (
                <Select
                  value={selectedBranch}
                  onChange={handleBranchChange}
                  loading={loadingBranches}
                  placeholder="اختر الفرع"
                  style={{
                    minWidth: "140px",
                    fontWeight: "600",
                  }}
                  className="custom-antd-select h-10"
                >
                  <Select.Option
                    key={0}
                    value={0}
                    style={{
                      color: "var(--text-secondary)",
                    }}
                    className="custom-option"
                  >
                    <span>كل الأفرع</span>
                  </Select.Option>
                  {branches.map((b) => (
                    <Select.Option
                      key={b.id}
                      value={b.id}
                      className="custom-option"
                    >
                      <span>{b.name}</span>
                    </Select.Option>
                  ))}
                </Select>
              ) : null}
            </div>

            {((currentUser && !currentUser.isSuperAdmin) ||
              branches.length > 1) && (
              <div
                style={{
                  width: "1px",
                  height: "20px",
                  background: "var(--border-color)",
                }}
              />
            )}
            <Tooltip title="تغيير الألوان" placement="bottom">
              <button
                onClick={() => setColorPickerOpen(true)}
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-color)",
                  color: "var(--text-muted)",
                }}
                className="w-10 h-10 rounded-xl hover:border-[var(--accent-violet)]! hover:text-[var(--accent-violet)]! flex items-center justify-center cursor-pointer hover:bg-white/5 active:scale-95 transition-all"
              >
                <ColorIcon />
              </button>
            </Tooltip>

            <Tooltip title="تغيير المظهر" placement="bottom">
              <button
                onClick={toggleTheme}
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-color)",
                  color: "var(--text-muted)",
                }}
                className="w-10 h-10 rounded-xl hover:border-[var(--accent-violet)]! hover:text-[var(--accent-violet)]! flex items-center justify-center cursor-pointer hover:bg-white/5 active:scale-95 transition-all"
              >
                {isDarkMode ? <SunIcon /> : <MoonIcon />}
              </button>
            </Tooltip>
          </div>
        </header>
      </BorderBeam>
    );
  }

  // Fallback return if no props are passed
  return (
    <>
      {/* ── Desktop Header ── */}
      <BorderBeam color={beamColor} count={2} duration={25}>
        <header
          style={{
            background: "var(--bg-glass-bright)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1px solid var(--border-color)",
            boxShadow: "var(--shadow-main)",
          }}
          className="hidden lg:flex items-center justify-between h-[72px] px-6 rounded-3xl mb-8 z-40 relative max-w-7xl mx-auto w-full"
        >
          <HeaderPattern isDarkMode={isDarkMode} />

          {/* Right Section: Toggle button and Breadcrumb Title */}
          <div className="flex items-center gap-4 relative z-10">
            <Tooltip
              title={
                sidebarCollapsed ? "توسيع شريط القوائم" : "تقليص شريط القوائم"
              }
              placement="bottom"
            >
              <button
                onClick={toggleSidebar}
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-color)",
                  color: "var(--accent-violet)",
                }}
                className="w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer hover:bg-white/5 active:scale-95 transition-all"
              >
                <ToggleIcon collapsed={sidebarCollapsed} />
              </button>
            </Tooltip>

            <div className="flex flex-col">
              <span
                style={{ color: "var(--text-muted)" }}
                className="text-[11px] font-bold"
              >
                لوحة التحكم / {pageTitle}
              </span>
              <h1
                style={{ color: "var(--text-primary)" }}
                className="text-[16px] font-black leading-tight mt-0.5"
              >
                {pageTitle}
              </h1>
            </div>
          </div>

          {/* Left Section: Gym Info & Status indicator */}
          <div className="flex items-center gap-4 relative z-10">
            {/* Gym Name & Badge */}
            <div className="flex items-center gap-2">
              <span
                className="pulse-dot w-2 h-2 rounded-full flex-shrink-0"
                style={{
                  background: "#10b981",
                  boxShadow: "0 0 6px rgba(16,185,129,0.6)",
                }}
              />
              <span
                style={{ color: "var(--text-secondary)" }}
                className="text-[13px] font-bold"
              >
                {gymInfo.name}
              </span>
            </div>

            <div
              style={{
                width: "1px",
                height: "20px",
                background: "var(--border-color)",
              }}
            />

            {/* Color Theme Selector */}
            <Tooltip title="تغيير الألوان" placement="bottom">
              <button
                onClick={() => setColorPickerOpen(true)}
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-color)",
                  color: "var(--accent-violet)",
                }}
                className="w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer hover:bg-white/5 active:scale-95 transition-all"
              >
                <ColorIcon />
              </button>
            </Tooltip>

            {/* Theme Quick Action Toggle */}
            <Tooltip title="تغيير المظهر" placement="bottom">
              <button
                onClick={toggleTheme}
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-color)",
                  color: "var(--text-secondary)",
                }}
                className="w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer hover:bg-white/5 active:scale-95 transition-all"
              >
                {isDarkMode ? <SunIcon /> : <MoonIcon />}
              </button>
            </Tooltip>
          </div>
        </header>
      </BorderBeam>

      {/* ── Mobile Sticky Header ── */}
      <header
        style={{
          background: "var(--bg-glass-bright)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderBottom: "1px solid var(--border-color)",
        }}
        className="lg:hidden fixed top-0 left-0 right-0 z-[100] flex items-center justify-between h-[56px] px-4 overflow-hidden"
      >
        <HeaderPattern isDarkMode={isDarkMode} />

        {/* Brand Bar */}
        <div className="flex items-center gap-3 relative z-10">
          <div
            style={{
              background:
                "linear-gradient(135deg, var(--accent-violet) 0%, var(--accent-violet-light) 100%)",
            }}
            className="w-8 h-8 rounded-xl flex items-center justify-center overflow-hidden flex-shrink-0"
          >
            {gymInfo.logoUrl ? (
              <img
                src={gymInfo.logoUrl}
                alt="Logo"
                className="w-full h-full object-cover"
              />
            ) : (
              <svg viewBox="0 0 24 24" fill="white" className="w-4 h-4">
                <path d="M6.5 5A1.5 1.5 0 0 0 5 6.5v11A1.5 1.5 0 0 0 6.5 19h1a1.5 1.5 0 0 0 1.5-1.5v-11A1.5 1.5 0 0 0 7.5 5h-1zm10 0a1.5 1.5 0 0 0-1.5 1.5v11a1.5 1.5 0 0 0 1.5 1.5h1a1.5 1.5 0 0 0 1.5-1.5v-11A1.5 1.5 0 0 0 17.5 5h-1zM9 11h6v2H9v-2z" />
              </svg>
            )}
          </div>
          <span
            style={{ color: "var(--text-primary)" }}
            className="font-extrabold text-[15px] truncate max-w-[180px]"
          >
            {gymInfo.name}
          </span>
        </div>

        <div className="flex items-center gap-2 relative z-10">
          <button
            onClick={() => setColorPickerOpen(true)}
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border-color)",
              color: "var(--text-secondary)",
            }}
            className="w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer active:scale-95 transition-all"
          >
            <ColorIcon />
          </button>
          <button
            onClick={toggleTheme}
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border-color)",
              color: "var(--text-secondary)",
            }}
            className="w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer active:scale-95 transition-all"
          >
            {isDarkMode ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>
      </header>
    </>
  );
}
