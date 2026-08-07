"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { demoWorkoutPlans } from "../lib/demoData";
import { getDashboard } from "./(gym)/action";
import { createMember } from "./(gym)/members/action";
import { message } from "antd";
import MemberModal from "./(gym)/members/modal";
import HomeLoading from "../components/loadingpages/home";
import MagicRings from "@/components/homeanmiation";
import { useTheme } from "@/components/ThemeProvider";
import BorderGlow from "@/components/BorderGlow";

// ─── Icon Components ───────────────────────────────────────────────────────────
const UsersGroupIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.4em"
    height="1.4em"
    viewBox="0 0 32 32"
  >
    <path d="M0 0h32v32H0z" fill="none" />
    <path
      fill="currentColor"
      d="M21.066 20.667c1.227-.682 1.068-3.31-.354-5.874c-.61-1.104-1.36-1.998-2.11-2.623a5.23 5.23 0 0 1-3.1 1.03a5.23 5.23 0 0 1-3.105-1.03c-.75.625-1.498 1.52-2.11 2.623c-1.423 2.563-1.58 5.192-.35 5.874c.548.312 1.126.078 1.722-.496a10.5 10.5 0 0 0-.167 1.874c0 2.938 1.14 5.312 2.543 5.312c.846 0 1.265-.865 1.466-2.188c.2 1.314.62 2.188 1.46 2.188c1.397 0 2.546-2.375 2.546-5.312c0-.66-.062-1.29-.168-1.873c.6.575 1.176.813 1.726.497zM15.5 12.2a4.279 4.279 0 1 0-.003-8.557A4.279 4.279 0 0 0 15.5 12.2m8.594 2.714a3.514 3.514 0 0 0 0-7.025a3.513 3.513 0 1 0 .001 7.027zm4.28 2.13c-.502-.908-1.116-1.642-1.732-2.155a4.3 4.3 0 0 1-2.546.845c-.756 0-1.46-.207-2.076-.55c.496 1.093.803 2.2.86 3.19c.094 1.516-.38 2.64-1.328 3.165a2 2 0 0 1-.653.224c-.057.392-.096.8-.096 1.23c0 2.413.935 4.362 2.088 4.362c.694 0 1.04-.71 1.204-1.796c.163 1.08.508 1.796 1.2 1.796c1.145 0 2.09-1.95 2.09-4.36c0-.543-.053-1.06-.14-1.54c.492.473.966.668 1.418.408c1.007-.56.877-2.718-.29-4.82zm-21.468-2.13a3.512 3.512 0 1 0-3.514-3.512a3.515 3.515 0 0 0 3.514 3.514zm2.535 6.622c-1.592-.885-1.738-3.524-.456-6.354a4.24 4.24 0 0 1-2.078.553c-.956 0-1.832-.32-2.55-.846c-.615.512-1.228 1.246-1.732 2.153c-1.167 2.104-1.295 4.262-.287 4.82c.45.258.925.065 1.414-.406a9 9 0 0 0-.135 1.538c0 2.412.935 4.36 2.088 4.36c.694 0 1.04-.71 1.204-1.795c.165 1.08.51 1.796 1.2 1.796c1.147 0 2.09-1.95 2.09-4.36c0-.433-.04-.842-.097-1.234a2 2 0 0 1-.66-.226z"
    />
  </svg>
);
const UserCheckIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    className="w-6 h-6"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z"
    />
  </svg>
);
const SnowflakeIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.4em"
    height="1.4em"
    viewBox="0 0 48 48"
  >
    <path d="M0 0h48v48H0z" fill="none" />
    <path
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="m29.535 33.562l-5.534-1.833l-5.535 1.833l-1.176-5.697L12.931 24l4.359-3.865l1.176-5.697L24 16.272l5.535-1.833l1.175 5.697l4.36 3.865l-4.359 3.864ZM24 31.73V2.5m-6.339 4.651l6.34 3.028m6.339-3.028L24 10.179m0 21.551V45.5m6.34-4.65L24 37.822m-6.339 3.028l6.34-3.028m-6.711-9.957L42.668 13.25M35.46 10.1l.54 6.99m5.8 3.962l-5.799-3.962M17.29 27.865L5.333 34.75m7.207 3.152l-.54-6.99M6.202 26.95L12 30.911m18.71-3.046l11.958 6.886M41.8 26.95l-5.798 3.962m-.542 6.99l.54-6.99m-5.29-3.047L5.334 13.25m.868 7.802L12 17.09m.54-6.99L12 17.09"
    />
  </svg>
);
const ExclamationIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    className="w-6 h-6"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
    />
  </svg>
);
const PlusIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.6em"
    height="1.6em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <g
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    >
      <path d="M14 8.5a5 5 0 1 0-10 0a5 5 0 0 0 10 0" />
      <path d="M16 20.5a7 7 0 1 0-14 0M19 9v6m3-3h-6" />
    </g>
  </svg>
);
const TrendUpIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-3.5 h-3.5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941"
    />
  </svg>
);
const FitnessIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.5em"
    height="1.5em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path
      fill="none"
      stroke="currentColor"
      d="M17.5 13.599a13 13 0 0 0-1-.099a3 3 0 0 0-3 3v1h4.677a1.323 1.323 0 0 0 1.276-1.67L18 10.436M7 20.5h17m-17 3c-1 0-1.75-1.5-1.75-1.5c-.75-1.5-.75-2.5-.75-4v-1l-4-3.25v-.25l1.789-5.009A3 3 0 0 1 5.114 6.5H6.5v3.446a1.554 1.554 0 0 0 2.378 1.318L12.5 9M.5 23.75S2 21 2 17.5m21.85-3.118a400 400 0 0 1-3.612-.439zM11.5 15.9s-1 1.6-2.25 1.6a1.75 1.75 0 0 1-1.75-1.75c0-.966.783-1.746 1.75-1.746c1.25 0 2.25 1.596 2.25 1.596zm6-5.4a2 2 0 1 1 0-4a2 2 0 0 1 0 4Zm-10.4-6s-1.6-1-1.6-2.25a1.747 1.747 0 1 1 3.496 0C8.996 3.5 7.4 4.5 7.4 4.5z"
    />
  </svg>
);

// ─── Status Helpers ───────────────────────────────────────────────────────────
const DoneCheckIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.5em"
    height="1.5em"
    viewBox="0 0 256 256"
  >
    <path d="M0 0h256v256H0z" fill="none" />
    <path
      fill="currentColor"
      d="M120 56a32 32 0 1 1 32 32a32 32 0 0 1-32-32m103.28 74.08a8 8 0 0 0-10.6-4c-.25.12-26.71 10.72-72.18-20.19c-52.29-35.54-88-7.77-89.51-6.57a8 8 0 1 0 10 12.48c.26-.21 25.12-19.5 64.07 3.27c-4.25 13.35-12.76 31.82-25.25 47c-18.56 22.48-41.11 32.56-67 30A8 8 0 0 0 31.2 208a92 92 0 0 0 9.34.47c27.38 0 52-12.38 71.63-36.18c.57-.69 1.14-1.4 1.69-2.1C133.31 175.29 168 190.3 168 232a8 8 0 0 0 16 0c0-24.65-10.08-45.35-29.15-59.86a104.3 104.3 0 0 0-31.31-15.81A169.3 169.3 0 0 0 139 124c26.14 16.09 46.84 20 60.69 20c12.18 0 19.06-3 19.67-3.28a8 8 0 0 0 3.92-10.64"
    />
  </svg>
);

const CloseCrossIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.5em"
    height="1.5em"
    viewBox="0 0 80 80"
  >
    <path d="M0 0h80v80H0z" fill="none" />
    <g fill="currentColor">
      <path d="M62.76 13.213a12.93 12.93 0 0 0-13.36 2.121c-1.062.91-.532 2.526.765 3.049l.252.103a27.72 27.72 0 0 1 15 15c.326.79 1.327 1.067 1.906.439a12.932 12.932 0 0 0-4.564-20.712m-32.296 2.012c1.087.906.55 2.546-.768 3.063q-.247.096-.49.198a27.72 27.72 0 0 0-15 15c-.277.667-1.13.887-1.615.351a12.933 12.933 0 0 1 4.645-20.624a12.93 12.93 0 0 1 13.228 2.012" />
      <path
        fillRule="evenodd"
        d="m13.691 65.795l8.389-8.39a22.17 22.17 0 0 1-2.753-21.796a22.173 22.173 0 1 1 38.219 21.796l8.388 8.388a3 3 0 0 1-4.243 4.243l-8.364-8.364a22.17 22.17 0 0 1-22 2.907a22.2 22.2 0 0 1-5.029-2.906l-8.364 8.364a3 3 0 0 1-4.243-4.243M40 31.5c-2.12 0-3.8 1.788-3.667 3.904l.73 10.67a2.943 2.943 0 0 0 5.875 0l.73-10.67A3.674 3.674 0 0 0 40 31.5m-3.333 21.667a3.333 3.333 0 1 1 6.666 0a3.333 3.333 0 0 1-6.666 0"
        clipRule="evenodd"
      />
    </g>
  </svg>
);

const PauseBadgeIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
    <rect x="6" y="4" width="4" height="16" rx="1" />
    <rect x="14" y="4" width="4" height="16" rx="1" />
  </svg>
);

/** Status pill with badge style and icon */
function StatusPill({ status }) {
  let label = "—";
  let bg = "var(--text-muted)";
  let textCol = "#fff";
  let icon = null;

  switch (status) {
    case "ACTIVE":
      label = "نشط";
      bg = "#00e676";
      textCol = "#070900";
      icon = <DoneCheckIcon />;
      break;
    case "SUSPENDED":
      label = "مجمد";
      bg = "#ffcc00";
      textCol = "#070900";
      icon = <PauseBadgeIcon />;
      break;
    case "EXPIRED":
      label = "منتهي";
      bg = "#ff0055";
      textCol = "#ffffff";
      icon = <CloseCrossIcon />;
      break;
    default:
      label = status || "—";
  }

  return (
    <span
      style={{
        color: textCol,
        fontWeight: "700",
        backgroundColor: bg,
        padding: "4px 10px",
        borderRadius: "8px",
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        width: "fit-content",
        height: "fit-content",
        fontSize: "12px",
        boxShadow: "0 2px 4px rgba(0,0,0,0.12)",
        whiteSpace: "nowrap",
      }}
    >
      {icon && (
        <span className="flex items-center justify-center text-xs shrink-0">
          {icon}
        </span>
      )}
      <span>{label}</span>
    </span>
  );
}

const formatDate = (date) =>
  new Date(date).toLocaleDateString("ar-IQ", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

function getGlowColors(color) {
  if (!color)
    return {
      glowColor: "270 80 60",
      colors: ["#c084fc", "#f472b6", "#38bdf8"],
    };
  const hex = color.toLowerCase();
  if (
    hex.includes("a855f7") ||
    hex.includes("7c3aed") ||
    hex.includes("violet") ||
    hex.includes("purple")
  ) {
    return {
      glowColor: "270 85 65",
      colors: ["#a855f7", "#c084fc", "#7c3aed"],
    };
  }
  if (
    hex.includes("10b981") ||
    hex.includes("emerald") ||
    hex.includes("green")
  ) {
    return {
      glowColor: "160 84 50",
      colors: ["#10b981", "#34d399", "#059669"],
    };
  }
  if (
    hex.includes("f59e0b") ||
    hex.includes("amber") ||
    hex.includes("orange") ||
    hex.includes("yellow")
  ) {
    return { glowColor: "38 92 50", colors: ["#f59e0b", "#fbbf24", "#d97706"] };
  }
  if (hex.includes("ef4444") || hex.includes("red") || hex.includes("rose")) {
    return { glowColor: "0 84 60", colors: ["#ef4444", "#f87171", "#dc2626"] };
  }
  return {
    glowColor: "270 80 60",
    colors: [color, "#f472b6", "#38bdf8"],
  };
}

// ─── Stat Card ────────────────────────────────────────────────────────────────
function StatCard({
  icon,
  label,
  value,
  iconBg,
  iconColor,
  trend,
  trendColor,
}) {
  const { glowColor, colors } = getGlowColors(iconColor || trendColor);

  return (
    <BorderGlow
      edgeSensitivity={30}
      glowColor={glowColor}
      backgroundColor="var(--bg-glass)"
      borderRadius={20}
      glowRadius={35}
      glowIntensity={0.9}
      coneSpread={25}
      animated={false}
      colors={colors}
      className="shadow-sm flex flex-col relative overflow-hidden transition-all duration-300"
    >
      {/* Background pattern */}
      <img
        // src="https://3mh43jqkxu.ucarecd.net/b6bb6852-3967-438f-bdfa-e0a30cf74d67/-/preview/650x459/"
        src="https://3mh43jqkxu.ucarecd.net/e1ae1713-6883-41f0-91ca-6d906a64d58f/-/preview/731x1000/"
        alt="pattern"
        style={{
          opacity: "var(--pattern-opacity, 0.09)",
        }}
        className="absolute dark:invert inset-0 w-full h-full object-cover pointer-events-none select-none z-0"
      />

      {/* Inner Content with Padding */}
      <div className="p-5 flex flex-col gap-4 relative z-10 h-full w-full">
        {/* Top row */}
        <div className="flex items-start justify-between w-full relative z-10">
          <div
            style={{
              background: iconBg,
              color: iconColor,
              // border: `1px solid ${iconColor}22`,
            }}
            className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0"
          >
            {icon}
          </div>
          <div
            style={{
              color: trendColor,
              background: `${trendColor}15`,
              // border: `1px solid ${trendColor}25`,
            }}
            className="flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-lg"
          >
            <TrendUpIcon />
            {trend}
          </div>
        </div>
        {/* Bottom */}
        <div className="relative z-10">
          <p
            style={{ color: "var(--text-primary)" }}
            className="text-[15px] font-semibold uppercase tracking-wider mb-1"
          >
            {label}
          </p>
          <h3
            style={{ color: "var(--text-primary)" }}
            className="text-3xl font-black"
          >
            {value}
          </h3>
        </div>
      </div>
    </BorderGlow>
  );
}
function MemberAvatar({ name, gender = "MALE" }) {
  return (
    <div>
      <img
        src={
          gender === "MALE"
            ? "https://i.pinimg.com/1200x/83/2b/f6/832bf63be4175af72475ebc9313cec97.jpg"
            : "https://i.pinimg.com/1200x/92/1f/54/921f54d783991d1b3eb0af2508d5dac0.jpg"
        }
        alt={name}
        className="w-10 h-10 rounded-full object-cover"
      />
    </div>
  );
}

// ─── Mini Sparkline (fake) ────────────────────────────────────────────────────
function MiniBar({ percent, color, theme }) {
  return (
    <div
      style={{
        backgroundColor: "#f5f5f5",
        borderRadius: "4px",
        height: "6px",
        width: "100%",
      }}
    >
      <div
        style={{
          width: `${percent}%`,
          height: "100%",
          background: color,
          borderRadius: "4px",
          transition: "width 0.6s ease",
        }}
      />
    </div>
  );
}

// ─── Main Dashboard ───────────────────────────────────────────────────────────
export default function Dashboard() {
  const { theme, isDarkMode, colorTheme, themes } = useTheme();
  const currentTheme = themes[colorTheme] || themes.indigo;
  const waveColors = currentTheme.waveColors || {
    light: { primary: "#4f46e5", secondary: "#6366f1" },
    dark: { primary: "#5f55fa", secondary: "#818cf8" },
  };
  const accentColor = isDarkMode
    ? waveColors.dark.primary
    : waveColors.light.primary;
  const secondAccentColor = isDarkMode
    ? waveColors.dark.secondary
    : waveColors.light.secondary;
  const [gym, setGym] = useState(null);
  const [stats, setStats] = useState(null);
  const [members, setMembers] = useState([]);
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [editOpen, setEditOpen] = useState(false);
  const [editingMember, setEditingMember] = useState(null);

  async function loadData() {
    try {
      const res = await getDashboard();
      if (res.success) {
        setGym(res.gym);
        setStats(res.stats);
        setMembers(res.latestMembers);
        setPackages(res.packages || []);
      } else {
        message.error(res.error || "فشل تحميل البيانات");
      }
    } catch (err) {
      console.error("Dashboard mount fetch error:", err);
      message.error("حدث خطأ في الاتصال بالخادم");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  const handleCreateMember = async (memberData) => {
    setLoading(true);
    try {
      const res = await createMember(memberData);
      if (res.success) {
        message.success("تم إضافة اللاعب بنجاح.");
        await loadData();
      } else {
        message.error(res.error || "فشل إضافة اللاعب");
      }
    } catch (err) {
      console.error("Create member error:", err);
      message.error("حدث خطأ في الاتصال بالخادم");
    } finally {
      setLoading(false);
    }
  };

  const filteredMembers = members.filter(
    (m) =>
      (m.name && m.name.includes(search)) ||
      (m.phone && m.phone.includes(search))
  );

  const activePercent =
    stats && stats.total > 0
      ? Math.round((stats.active / stats.total) * 100)
      : 0;

  if (loading) {
    return <HomeLoading />;
  }

  return (
    <div className="flex flex-col gap-8 w-full max-w-7xl mx-auto pb-16">
      {/* ── Hero Banner ───────────────────────────────────────────────── */}
      <div
        className="relative overflow-hidden rounded-3xl p-8 md:p-10"
        style={{
          background: "var(--hero-bg)",
          border: "1px solid var(--border-color)",
          // boxShadow: "var(--hero-shadow)",
        }}
      >
        {/* Background Magic Rings Animation */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <MagicRings
            color={accentColor}
            colorTwo={secondAccentColor}
            opacity={isDarkMode ? 0.35 : 0.32}
            speed={0.3}
            ringCount={8}
            attenuation={6.5}
            lineThickness={2.4}
            baseRadius={0.45}
            radiusStep={0.15}
            scaleRate={0.12}
            fadeIn={0.8}
            fadeOut={0.8}
            followMouse={true}
            mouseInfluence={0.05}
            hoverScale={1.08}
            clickBurst={true}
          />
        </div>

        <div className="relative z-10 flex flex-col lg:flex-row items-stretch justify-between gap-8">
          {/* Right Side: Greeting & Dynamic Welcome Info */}
          <div className="flex-1 flex flex-col justify-between py-2">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span
                  className="pulse-dot w-2.5 h-2.5 rounded-full inline-block bg-emerald-500"
                  style={{
                    boxShadow: "0 0 10px rgba(16,185,129,0.8)",
                  }}
                />
                <span
                  style={{ color: "var(--hero-text-secondary)" }}
                  className="text-xs font-black uppercase tracking-widest"
                >
                  {gym?.name} • {gym?.address}
                </span>
              </div>
              <h1
                style={{ color: "var(--hero-text-title)" }}
                className="text-3xl md:text-5xl font-black leading-tight mb-4"
              >
                مرحباً، الكابتن {gym?.managerName || "المسؤول"}
              </h1>
              <p
                style={{ color: "var(--text-secondary)" }}
                className="text-base md:text-lg font-medium max-w-xl leading-relaxed"
              >
                لديك{" "}
                <span className="font-bold text-[var(--accent-violet)] dark:text-[var(--accent-violet-light)]">
                  {stats?.active}
                </span>{" "}
                مشترك نشط هذا الشهر و{" "}
                <span className="font-bold text-red-500">{stats?.expired}</span>{" "}
                اشتراكات منتهية تحتاج لمتابعتك.
              </p>
            </div>

            {/* Quick Action inside the hero banner */}
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/workouts?create=true"
                style={{
                  background: "var(--accent-violet)",
                  border: "none",
                }}
                className="flex text-[var(--accent-text-solid)] items-center cursor-pointer active:scale-95 transition-all duration-300 ease-linear gap-2 px-4 py-2 rounded-2xl text-md font-bold hover:opacity-90 hover:bg-[#685778]"
              >
                <FitnessIcon />
                <span>إضافة كورس تدريبي</span>
              </Link>
            </div>
          </div>

          {/* Left Side: Out-of-the-box futuristic Control Widget - Redesigned to be compact and sleek */}
          <div className="flex items-center lg:w-[280px] w-full flex-shrink-0">
            <div
              className="w-full flex items-center gap-3.5 p-3.5 rounded-2xl transition-all duration-300 border backdrop-blur-[3px] relative overflow-hidden group hover:border-[var(--accent-violet-light)]/30"
              style={{
                background: isDarkMode
                  ? "rgba(17, 24, 39, 0.15)"
                  : "rgba(255, 255, 255, 0.22)",
                borderColor: isDarkMode
                  ? "rgba(255, 255, 255, 0.05)"
                  : "rgba(99, 102, 241, 0.1)",
              }}
            >
              {/* Sleek Compact Logo Showcase */}
              <div
                className="w-12 h-12 md:w-14 md:h-14 rounded-xl overflow-hidden flex items-center justify-center border transition-all duration-500 group-hover:scale-105 group-hover:rotate-3 flex-shrink-0 relative z-10"
                style={{
                  background: isDarkMode ? "rgba(31, 41, 55, 0.4)" : "#ffffff",
                  borderColor: isDarkMode
                    ? "rgba(255, 255, 255, 0.08)"
                    : "rgba(99, 102, 241, 0.08)",
                }}
              >
                <img
                  src="/images/logo.png"
                  alt="شعار النظام"
                  className="h-[80%] w-[80%] object-contain dark-invert"
                />
              </div>

              {/* Status Info Column */}
              <div className="flex-1 flex flex-col justify-center select-none text-right relative z-10">
                <span
                  style={{ color: "var(--accent-violet-light)" }}
                  className="text-[9px] font-black uppercase tracking-widest mb-1"
                >
                  محرك إدارة الصالة
                </span>

                <h2
                  style={{ color: "var(--hero-text-title)" }}
                  className="text-base md:text-lg font-black leading-tight tracking-tight mb-1"
                >
                  نظام الخشن
                </h2>

                <div className="flex flex-wrap items-center gap-1.5 mt-0.5">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[8.5px] font-bold rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    متصل
                  </span>

                  <span className="inline-block px-1.5 py-0.5 text-[8.5px] font-bold rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                    v1.0.0
                  </span>
                </div>
              </div>
            </div>
          </div>
          {/* Date + Quick Stats */}
        </div>
      </div>

      {/* ── Stats Grid ────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
        <StatCard
          icon={<UsersGroupIcon />}
          label="إجمالي اللاعبين"
          value={stats?.total || 0}
          iconBg="rgba(124,58,237,0.12)"
          iconColor="#a855f7"
          trend="+12%"
          trendColor="#a855f7"
        />
        <StatCard
          icon={<UserCheckIcon />}
          label="المشتركون النشطون"
          value={stats?.active || 0}
          iconBg="rgba(16,185,129,0.1)"
          iconColor="#10b981"
          trend="+5%"
          trendColor="#10b981"
        />
        <StatCard
          icon={<SnowflakeIcon />}
          label="اشتراكات مجمدة"
          value={stats?.suspended || 0}
          iconBg="rgba(245,158,11,0.1)"
          iconColor="#f59e0b"
          trend="-2%"
          trendColor="#f59e0b"
        />
        <StatCard
          icon={<ExclamationIcon />}
          label="اشتراكات منتهية"
          value={stats?.expired || 0}
          iconBg="rgba(239,68,68,0.1)"
          iconColor="#ef4444"
          trend="+3"
          trendColor="#ef4444"
        />
      </div>

      {/* ── Main Content Grid ─────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Members Table (2/3) */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          {/* Header */}
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2
                style={{ color: "var(--text-primary)" }}
                className="text-xl font-extrabold"
              >
                قائمة المشتركين
              </h2>
              <p
                style={{ color: "var(--text-muted)" }}
                className="text-md mt-0.5"
              >
                أحدث {members.length} لاعب مسجل
              </p>
            </div>
            <button
              onClick={() => setEditOpen(true)}
              style={{
                background: "var(--accent-violet)",
                border: "none",
                // boxShadow: "0 4px 16px rgba(124,58,237,0.35)",
              }}
              className="flex text-[var(--accent-text-solid)] items-center cursor-pointer active:scale-95  transition-all duration-300 ease-linear gap-2 px-4 py-2 rounded-2xl text-md font-bold hover:opacity-90 hover:bg-[#685778]"
            >
              <PlusIcon />
              إضافة لاعب
            </button>
          </div>

          {/* Table (Desktop Only) */}
          <div
            className="hidden md:block"
            style={{
              background: "var(--bg-glass)",
              border: "1px solid var(--border-color)",
              borderRadius: "20px",
              overflow: "hidden",
            }}
          >
            {/* Table Header */}
            <div
              style={{
                background: "var(--bg-elevated)",
                borderBottom: "1px solid var(--border-color)",
              }}
              className="grid grid-cols-4 px-5 py-3.5"
            >
              {["الاسم", "الباقة", "تاريخ الانتهاء", "الحالة"].map((col) => (
                <span
                  key={col}
                  style={{ color: "var(--text-muted)" }}
                  className="text-[15px] font-bold uppercase tracking-wider"
                >
                  {col}
                </span>
              ))}
            </div>

            {/* Table Rows */}
            <div
              className="divide-y"
              style={{ borderColor: "var(--border-color)" }}
            >
              {filteredMembers.slice(0, 6).map((member) => {
                const initials = member.name
                  .split(" ")
                  .slice(0, 2)
                  .map((w) => w[0])
                  .join("");
                return (
                  <div
                    key={member.id}
                    className="table-row-hover grid grid-cols-4 px-5 py-4 items-center cursor-pointer"
                  >
                    {/* Name + Avatar */}
                    <div className="flex items-center gap-3">
                      {/* <div
                        style={{
                          background: "var(--avatar-bg)",
                          border: "1px solid var(--avatar-border)",
                          color: "var(--avatar-text)",
                          width: "34px",
                          height: "34px",
                          borderRadius: "10px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "11px",
                          fontWeight: "800",
                          flexShrink: 0,
                        }}
                      >
                        {initials}
                      </div> */}
                      <MemberAvatar name={member.name} gender={member.gender} />
                      <div>
                        <Link
                          href={`/members/${member.id}`}
                          className="hover:underline decoration-violet-500"
                        >
                          <p
                            style={{ color: "var(--text-primary)" }}
                            className="text-[14px] font-bold leading-tight"
                          >
                            {member.name}
                          </p>
                        </Link>
                        <p
                          style={{ color: "var(--text-muted)" }}
                          className="text-[13px] font-medium"
                        >
                          {member.phone}
                        </p>
                      </div>
                    </div>

                    {/* Package */}
                    <div>
                      <p
                        style={{ color: "var(--text-secondary)" }}
                        className="text-[14px] font-medium leading-tight line-clamp-2"
                      >
                        {member.package?.name || "—"}
                      </p>
                    </div>

                    {/* End Date */}
                    <div>
                      <p
                        style={{ color: "var(--text-secondary)" }}
                        className="text-[14px] font-medium"
                      >
                        {formatDate(member.endDate)}
                      </p>
                    </div>

                    {/* Status */}
                    <div>
                      <StatusPill status={member.status} />
                    </div>
                  </div>
                );
              })}
            </div>

            {filteredMembers.length === 0 && (
              <div className="py-16 text-center">
                <p
                  style={{ color: "var(--text-secondary)" }}
                  className="text-sm"
                >
                  لا توجد نتائج
                </p>
              </div>
            )}
          </div>

          {/* Mobile Player Cards (Mobile Only) */}
          <div className="flex flex-col gap-3 md:hidden">
            {filteredMembers.slice(0, 6).map((member) => {
              const initials = member.name
                .split(" ")
                .slice(0, 2)
                .map((w) => w[0])
                .join("");
              return (
                <div
                  key={member.id}
                  style={{
                    background: "var(--bg-glass)",
                    border: "1px solid var(--border-color)",
                    borderRadius: "20px",
                  }}
                  className="p-4 flex flex-col gap-3"
                >
                  {/* Top: Avatar + Name + Status */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <MemberAvatar name={member.name} gender={member.gender} />
                      <div className="flex flex-col">
                        <Link
                          href={`/members/${member.id}`}
                          className="hover:underline decoration-violet-500"
                        >
                          <span
                            style={{ color: "var(--text-primary)" }}
                            className="text-[14px] font-bold leading-tight"
                          >
                            {member.name}
                          </span>
                        </Link>
                        <span
                          style={{ color: "var(--text-muted)" }}
                          className="text-[12px] font-medium mt-0.5"
                          dir="ltr"
                        >
                          {member.phone}
                        </span>
                      </div>
                    </div>

                    {/* Status Badge */}
                    <StatusPill status={member.status} />
                  </div>

                  {/* Horizontal Divider */}
                  <div
                    style={{ height: "1px", background: "var(--border-color)" }}
                  />

                  {/* Bottom: Package details & End date */}
                  <div className="grid grid-cols-2 gap-3 text-right">
                    <div>
                      <p
                        style={{ color: "var(--text-muted)" }}
                        className="text-[10px] font-bold uppercase tracking-wider mb-0.5"
                      >
                        الباقة المشترك بها
                      </p>
                      <p
                        style={{ color: "var(--text-secondary)" }}
                        className="text-[13px] font-semibold leading-tight line-clamp-1"
                      >
                        {member.package?.name || "—"}
                      </p>
                    </div>
                    <div>
                      <p
                        style={{ color: "var(--text-muted)" }}
                        className="text-[10px] font-bold uppercase tracking-wider mb-0.5"
                      >
                        تاريخ انتهاء الاشتراك
                      </p>
                      <p
                        style={{ color: "var(--text-secondary)" }}
                        className="text-[13px] font-semibold leading-tight"
                      >
                        {formatDate(member.endDate)}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}

            {filteredMembers.length === 0 && (
              <div
                style={{
                  background: "var(--bg-glass)",
                  border: "1px solid var(--border-color)",
                  borderRadius: "20px",
                }}
                className="py-12 text-center"
              >
                <p
                  style={{ color: "var(--text-secondary)" }}
                  className="text-sm"
                >
                  لا توجد نتائج
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Side Panel (1/3) */}
        <div className="flex flex-col gap-5">
          {/* Packages Card */}
          <BorderGlow
            edgeSensitivity={30}
            glowColor="270 80 60"
            backgroundColor="var(--bg-glass)"
            borderRadius={20}
            glowRadius={40}
            glowIntensity={1}
            coneSpread={25}
            animated={false}
            colors={["#a855f7", "#10b981", "#f59e0b"]}
            className="transition-all duration-300"
          >
            <div
              style={{
                borderBottom: "1px solid var(--border-color)",
                padding: "16px 20px",
              }}
            >
              <h3
                style={{ color: "var(--text-primary)" }}
                className="font-extrabold text-[16px]"
              >
                باقات الصالة
              </h3>
              <p
                style={{ color: "var(--text-muted)" }}
                className="text-[13px] mt-0.5"
              >
                الاشتراكات المتوفرة
              </p>
            </div>
            <div className="p-4 flex flex-col gap-3">
              {packages.map((pkg, i) => {
                const badgeThemes = [
                  {
                    bg: "#a855f7",
                    color: "#ffffff",
                    priceBg: "rgba(168,85,247,0.12)",
                    priceBorder: "rgba(168,85,247,0.25)",
                    priceText: "#c084fc",
                  },
                  {
                    bg: "#00e5ff",
                    color: "#070900",
                    priceBg: "rgba(0,229,255,0.12)",
                    priceBorder: "rgba(0,229,255,0.25)",
                    priceText: "#00e5ff",
                  },
                  {
                    bg: "#ffcc00",
                    color: "#070900",
                    priceBg: "rgba(255,204,0,0.12)",
                    priceBorder: "rgba(255,204,0,0.25)",
                    priceText: "#ffcc00",
                  },
                  {
                    bg: "#00e676",
                    color: "#070900",
                    priceBg: "rgba(0,230,118,0.12)",
                    priceBorder: "rgba(0,230,118,0.25)",
                    priceText: "#00e676",
                  },
                ];

                const theme = badgeThemes[i % badgeThemes.length];

                return (
                  <div
                    key={pkg.id}
                    style={{
                      background: "var(--bg-glass-bright)",
                      border: "1px solid var(--border-color)",
                      borderRadius: "18px",
                      padding: "14px 16px",
                      // boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                    }}
                    className="flex items-center justify-between gap-3 hover:scale-[1.015] transition-all duration-300 cursor-pointer"
                  >
                    <div className="flex flex-col gap-1.5 min-w-0">
                      <p
                        style={{ color: "var(--text-primary)" }}
                        className="font-extrabold text-[15px] leading-tight truncate"
                      >
                        {pkg.name}
                      </p>

                      {/* Duration Badge Tag */}
                      <span
                        style={{
                          backgroundColor: theme.bg,
                          color: theme.color,
                          padding: "3px 9px",
                          borderRadius: "8px",
                          fontSize: "11.5px",
                          fontWeight: "800",
                          // boxShadow: "0 2px 4px rgba(0,0,0,0.15)",
                        }}
                        className="inline-flex items-center gap-1.5 w-fit"
                      >
                        <span className="flex items-center justify-center text-xs shrink-0 font-bold">
                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <circle cx="12" cy="12" r="10" />
                            <polyline points="12 6 12 12 16 14" />
                          </svg>
                        </span>
                        <span>{pkg.durationDays} يوم</span>
                      </span>
                    </div>

                    {/* Price Solid Badge Tag */}
                    <span
                      style={{
                        backgroundColor: theme.bg,
                        color: theme.color,
                        padding: "4px 10px",
                        borderRadius: "8px",
                        fontSize: "12px",
                        fontWeight: "800",
                        whiteSpace: "nowrap",
                      }}
                      className="inline-flex items-baseline gap-1 shrink-0"
                    >
                      <span className="font-black text-[15px] tracking-tight">
                        {pkg.price.toLocaleString("ar-IQ")}
                      </span>
                      <span className="text-[10px] font-extrabold opacity-90">
                        د.ع
                      </span>
                    </span>
                  </div>
                );
              })}
              {packages.length === 0 && (
                <p
                  style={{ color: "var(--text-secondary)" }}
                  className="text-sm text-center py-4"
                >
                  لا توجد باقات مضافة حالياً.
                </p>
              )}
            </div>
          </BorderGlow>

          {/* Date + Active Subscription Percentage Card */}
          {/* <div className="flex flex-col gap-3">
            <div
              style={{
                background: "var(--bg-glass)",
                border: "1px solid var(--border-color)",
                borderRadius: "20px",
              }}
              className="p-4 text-center"
            >
              <p
                style={{ color: "var(--text-muted)" }}
                className="text-[10px] font-bold uppercase tracking-widest mb-1"
              >
                تاريخ اليوم
              </p>
              <p
                style={{ color: "var(--text-primary)" }}
                className="font-bold text-sm"
              >
                {formatDate(new Date())}
              </p>
            </div>
            <div
              style={{
                background: "var(--bg-glass)",
                border: "1px solid var(--border-color)",
                borderRadius: "20px",
              }}
              className="p-4"
            >
              <p
                style={{ color: "var(--text-muted)" }}
                className="text-[10px] font-bold uppercase tracking-widest mb-2"
              >
                نسبة الاشتراكات النشطة
              </p>
              <div className="flex items-center gap-2 mb-2">
                <span
                  style={{ color: "var(--accent-emerald)" }}
                  className="text-lg font-black"
                >
                  {activePercent}%
                </span>
              </div>
              <MiniBar
                percent={activePercent}
                color="linear-gradient(90deg, #10b981, #34d399)"
              />
            </div>
          </div> */}

          {/* Workout Plans Card */}
          {/* <div
            style={{
              background: "rgba(12,12,22,0.7)",
              border: "1px solid rgba(139,92,246,0.12)",
              borderRadius: "20px",
              overflow: "hidden",
            }}
          >
            <div style={{ borderBottom: "1px solid rgba(139,92,246,0.1)", padding: "16px 20px" }}>
              <h3 style={{ color: "#f1f0f8" }} className="font-extrabold text-[14px]">مناهج تدريبية نشطة</h3>
              <p style={{ color: "#5e5a7e" }} className="text-[11px] mt-0.5">مخصصة للاعبين</p>
            </div>
            <div className="p-4 flex flex-col gap-3">
              {demoWorkoutPlans.map((plan) => {
                const initials = plan.member.name.split(" ").slice(0,2).map(w => w[0]).join("");
                return (
                  <div
                    key={plan.id}
                    style={{
                      background: "rgba(22,22,42,0.4)",
                      border: "1px solid rgba(139,92,246,0.1)",
                      borderRadius: "14px",
                      padding: "12px 14px",
                    }}
                    className="flex flex-col gap-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p style={{ color: "#f1f0f8" }} className="font-bold text-[12px] leading-tight">{plan.title}</p>
                      <div
                        style={{
                          background: "rgba(124,58,237,0.15)",
                          border: "1px solid rgba(124,58,237,0.25)",
                          color: "#c4b5fd",
                          borderRadius: "8px",
                          padding: "3px 8px",
                          fontSize: "10px",
                          fontWeight: "700",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {initials}
                      </div>
                    </div>
                    <p style={{ color: "#5e5a7e" }} className="text-[11px] leading-relaxed line-clamp-2">
                      {plan.notes}
                    </p>
                  </div>
                );
              })}
            </div>
          </div> */}

          {/* Quick Actions */}
          {/* <div
            style={{
              background: "linear-gradient(135deg, rgba(124,58,237,0.15) 0%, rgba(22,22,42,0.8) 100%)",
              border: "1px solid rgba(124,58,237,0.2)",
              borderRadius: "20px",
              padding: "20px",
            }}
          >
            <h3 style={{ color: "#f1f0f8" }} className="font-extrabold text-[14px] mb-4">إجراءات سريعة</h3>
            <div className="flex flex-col gap-2.5">
              {[
                { label: "تجديد اشتراك", color: "#10b981" },
                { label: "تجميد اشتراك", color: "#f59e0b" },
                { label: "طباعة تقرير", color: "#a855f7" },
              ].map((action) => (
                <button
                  key={action.label}
                  style={{
                    background: `${action.color}10`,
                    border: `1px solid ${action.color}25`,
                    color: action.color,
                    padding: "10px 14px",
                    borderRadius: "12px",
                    fontSize: "12px",
                    fontWeight: "700",
                    textAlign: "right",
                    width: "100%",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = `${action.color}20`;
                    e.target.style.borderColor = `${action.color}40`;
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = `${action.color}10`;
                    e.target.style.borderColor = `${action.color}25`;
                  }}
                >
                  {action.label}
                </button>
              ))}
            </div>
          </div> */}
        </div>
      </div>

      <MemberModal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        onSave={handleCreateMember}
        memberToEdit={editingMember}
        packages={packages}
      />
    </div>
  );
}
