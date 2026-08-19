"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { Select, message, Table, Input } from "antd";
import { useRouter } from "next/navigation";
import { SearchOutlined } from "@ant-design/icons";
import MemberModal from "./modal";
import ConfirmModal from "@/components/ConfirmModal";
import RenewModal from "./renewModal";
import MembersLoading from "@/components/loadingpages/members";
import AnimatedList from "@/components/itmes";
import BorderGlow from "@/components/BorderGlow";
import {
  getMembers,
  getPackages,
  createMember,
  updateMember,
  deleteMember,
  renewMember,
  sendExpiryAlert,
} from "./action";
import { getBranches } from "@/app/(gym)/branches/action";

// ─── Helpers ────────────────────────────────────────────────────────────────

const TODAY = new Date(); // dynamic real-time date

function daysLeft(endDate) {
  const diff = new Date(endDate) - TODAY;
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

function formatDate(date) {
  return new Date(date).toLocaleDateString("ar-IQ", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function getInitials(name) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
}

// ─── Status Config ───────────────────────────────────────────────────────────

const STATUS_CONFIG = {
  ACTIVE: {
    label: "نشط",
    dot: "var(--accent-emerald)",
    style: {
      background: "rgba(16,185,129,0.1)",
      color: "var(--accent-emerald)",
      border: "1px solid rgba(16,185,129,0.2)",
    },
  },
  SUSPENDED: {
    label: "مجمد",
    dot: "var(--accent-amber)",
    style: {
      background: "rgba(245,158,11,0.1)",
      color: "var(--accent-amber)",
      border: "1px solid rgba(245,158,11,0.2)",
    },
  },
  EXPIRED: {
    label: "منتهي",
    dot: "#ef4444",
    style: {
      background: "rgba(239,68,68,0.1)",
      color: "#ef4444",
      border: "1px solid rgba(239,68,68,0.2)",
    },
  },
};

const STATUS_OPTIONS = [
  { value: "ALL", label: "جميع الحالات" },
  { value: "ACTIVE", label: "نشط" },
  { value: "SUSPENDED", label: "مجمد" },
  { value: "EXPIRED", label: "منتهي" },
];

const GENDER_OPTIONS = [
  { value: "ALL", label: "كل الأجناس" },
  { value: "MALE", label: "ذكر" },
  { value: "FEMALE", label: "أنثى" },
];

// ─── Icons ───────────────────────────────────────────────────────────────────

const MaleIcon = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="10" cy="14" r="5" />
    <line x1="19" y1="5" x2="13.5" y2="10.5" />
    <polyline points="14 5 19 5 19 10" />
  </svg>
);

const FemaleIcon = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="9" r="5" />
    <line x1="12" y1="14" x2="12" y2="21" />
    <line x1="9" y1="18" x2="15" y2="18" />
  </svg>
);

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

const TimeClockIcon = () => (
  <svg
    width="13"
    height="13"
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
);

const PauseBadgeIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
    <rect x="6" y="4" width="4" height="16" rx="1" />
    <rect x="14" y="4" width="4" height="16" rx="1" />
  </svg>
);

const PlusIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    className="w-4 h-4"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 4.5v15m7.5-7.5h-15"
    />
  </svg>
);
const ChevronDownIcon = ({ style }) => (
  <svg
    style={style}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-4 h-4"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M18 9s-4.419 6-6 6s-6-6-6-6"
    />
  </svg>
);
const EditIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125"
    />
  </svg>
);

const TrashIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
    />
  </svg>
);

const RenewIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"
    />
  </svg>
);

const EyeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <path d="M0 0h24v24H0z" fill="none" />
    <g
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    >
      <path d="M12 17c4.227 0 6.334-3.491 6.913-4.64a.8.8 0 0 0 0-.722C18.334 10.49 16.227 7 12 7s-6.334 3.49-6.913 4.638a.8.8 0 0 0 0 .723C5.666 13.509 7.773 17 12 17" />
      <circle cx="12" cy="11.999" r="2" />
      <path d="M21.5 7.5c-.091-1.846-.365-2.997-1.184-3.816c-.819-.818-1.97-1.092-3.816-1.184m-14 5c.092-1.847.365-2.998 1.184-3.816c.819-.82 1.97-1.093 3.816-1.184m14 14c-.091 1.846-.365 2.997-1.184 3.816s-1.97 1.092-3.816 1.184m-14-5c.092 1.847.365 2.998 1.184 3.817c.819.818 1.97 1.092 3.816 1.184" />
    </g>
  </svg>
);

const AlertIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <g
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    >
      <path
        fill="currentColor"
        fillOpacity="0"
        strokeDasharray="28"
        d="M12 10l4 7h-8Z"
      >
        <animate
          fill="freeze"
          attributeName="stroke-dashoffset"
          dur="0.4s"
          values="28;0"
        />
        <animate
          fill="freeze"
          attributeName="fill-opacity"
          begin="0.6s"
          dur="0.4s"
          to="1"
        />
      </path>
      <path fill="none" d="M12 10l4 7h-8Z" opacity="0">
        <animate
          attributeName="d"
          begin="0.4s"
          dur="0.8s"
          keyTimes="0;0.25;1"
          repeatCount="indefinite"
          values="M12 10l4 7h-8Z;M12 4l9.25 16h-18.5Z;M12 4l9.25 16h-18.5Z"
        />
        <animate
          attributeName="opacity"
          begin="0.4s"
          dur="0.8s"
          keyTimes="0;0.1;0.75;1"
          repeatCount="indefinite"
          values="0;1;1;0"
        />
      </path>
    </g>
  </svg>
);

const ClockIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <g
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    >
      <path
        fill="currentColor"
        fillOpacity="0"
        strokeDasharray="28"
        d="M12 10l4 7h-8Z"
      >
        <animate
          fill="freeze"
          attributeName="stroke-dashoffset"
          dur="0.4s"
          values="28;0"
        />
        <animate
          fill="freeze"
          attributeName="fill-opacity"
          begin="0.6s"
          dur="0.15s"
          to=".3"
        />
      </path>
      <path fill="none" d="M12 10l4 7h-8Z" opacity="0">
        <animate
          attributeName="d"
          begin="0.4s"
          dur="0.8s"
          keyTimes="0;0.25;1"
          repeatCount="indefinite"
          values="M12 10l4 7h-8Z;M12 4l9.25 16h-18.5Z;M12 4l9.25 16h-18.5Z"
        />
        <animate
          attributeName="opacity"
          begin="0.4s"
          dur="0.8s"
          keyTimes="0;0.1;0.75;1"
          repeatCount="indefinite"
          values="0;1;1;0"
        />
      </path>
    </g>
  </svg>
);

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const SpinnerIcon = () => (
  <svg
    className="animate-spin h-4 w-4"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
  >
    <circle
      className="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="4"
    />
    <path
      className="opacity-75"
      fill="currentColor"
      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
    />
  </svg>
);

const UsersIcon = () => (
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
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      d="M2.018 20.305c1.129 1.615 6.041 2.882 8.362-.14c2.51 1.2 6.649.828 10.02-1.052c.468-.26.911-.59 1.183-1.054c.613-1.045.627-2.495-.491-4.634c-1.865-4.654-5.218-8.74-6.572-10.383c-.278-.253-2.051-.613-3.133-.96c-.478-.147-1.367-.245-2.43 1.157c-.505.664-2.796 2.297.11 3.394c.451.115.782.326 2.837-.049c.267-.046.935 0 1.406.826l.984 1.407a.96.96 0 0 1 .169.44c.172 1.499.166 3.375 1.002 4.326c-1.29-.934-4.664-2.042-7.206 1.112M2.002 12.94a6.714 6.714 0 0 1 8.416-.418"
    />
  </svg>
);

// ─── Sub-components ──────────────────────────────────────────────────────────

/** Days-left badge with color coding */
function DaysLeftBadge({ days }) {
  let color = "#070900";
  let bg = "#00e5ff";
  let text = "";
  let icon = <TimeClockIcon />;

  if (days <= 0) {
    color = "#ffffff";
    bg = "#ff0055";
    icon = <CloseCrossIcon />;
    text = `منذ ${Math.abs(days) >= 100 ? "99+" : Math.abs(days)} يوم`;
  } else if (days <= 7) {
    color = "#070900";
    bg = "#ffcc00";
    icon = <TimeClockIcon />;
    text = `${days} أيام`;
  } else {
    color = "#070900";
    bg = "#00e5ff";
    icon = <TimeClockIcon />;
    text = `${days} يوم`;
  }

  return (
    <span
      style={{
        color,
        backgroundColor: bg,
        padding: "4px 10px",
        borderRadius: "8px",
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        fontSize: "12px",
        fontWeight: "700",
        boxShadow: "0 2px 4px rgba(0,0,0,0.12)",
        whiteSpace: "nowrap",
      }}
    >
      <span className="flex items-center justify-center text-xs shrink-0">
        {icon}
      </span>
      <span>{text}</span>
    </span>
  );
}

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
      bg = "#00e5ff";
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

/** Member avatar / initials box */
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

const ALERT_GLOW_CONFIG = {
  EXPIRED: {
    glowColor: "0 84 60",
    colors: ["#ef4444", "#f87171", "#dc2626"],
  },
  EXPIRING_SOON: {
    glowColor: "38 92 50",
    colors: ["#f59e0b", "#fbbf24", "#d97706"],
  },
};

/** Alert card used for "expiring soon" and "recently expired" */
function AlertCard({
  title,
  subtitle,
  members,
  accentColor,
  icon,
  onRenew,
  onAlert,
  alertType,
  sendingAlertId,
}) {
  const glowConfig = ALERT_GLOW_CONFIG[alertType] || {
    glowColor: "270 80 60",
    colors: [accentColor || "#c084fc", "#f472b6", "#38bdf8"],
  };

  return (
    <BorderGlow
      edgeSensitivity={30}
      glowColor={glowConfig.glowColor}
      backgroundColor="var(--bg-glass)"
      borderRadius={24}
      glowRadius={40}
      glowIntensity={1}
      coneSpread={25}
      animated={false}
      colors={glowConfig.colors}
      className="h-[320px] transition-all duration-300"
    >
      {/* Header */}
      <div
        style={{
          borderBottom: `1px solid var(--border-color)`,
          padding: "16px 20px",
          display: "flex",
          alignItems: "center",
          gap: "12px",
        }}
      >
        <div
          style={{
            background: `${accentColor}15`,
            color: accentColor,
            border: `1px solid ${accentColor}25`,
            width: "36px",
            height: "36px",
            borderRadius: "10px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          {icon}
        </div>
        <div>
          <h3
            style={{
              color: "var(--text-primary)",
              fontSize: "14px",
              fontWeight: "900",
              margin: 0,
            }}
          >
            {title}
          </h3>
          <p
            style={{
              color: "var(--text-muted)",
              fontSize: "11px",
              margin: 0,
              marginTop: "2px",
            }}
          >
            {subtitle}
          </p>
        </div>
      </div>

      {/* List */}
      {members.length === 0 ? (
        <div className="flex flex-col items-center justify-center flex-1 py-8 relative">
          <img
            src="https://3mh43jqkxu.ucarecd.net/327102e4-2f64-4e3c-892a-23edbbf6b281/-/preview/992x1000/"
            alt="No Members"
            className="w-60 dark:invert absolute bottom-7 opacity-30  "
          />

          <p
            style={{
              color: "var(--text-muted)",
              fontSize: "15px",
              textAlign: "center",
              fontWeight: "600",
            }}
            className="absolute bottom-5 "
          >
            لا يوجد لاعبون حالياً
          </p>
        </div>
      ) : (
        <AnimatedList
          items={members}
          showGradients={true}
          gradientColor="var(--bg-glass)"
          enableArrowNavigation={false}
          displayScrollbar="custom"
          className="flex-1 min-h-0 relative flex flex-col"
          containerClassName="flex-1 overflow-y-auto custom-scroll p-4 flex flex-col gap-2"
          itemClassName="w-full mb-0"
          staggerDelay={0.003}
          renderItem={(m) => {
            const days = daysLeft(m.endDate);
            const isAlerted =
              alertType === "EXPIRED"
                ? m.lastExpiredAlertSentAt &&
                  new Date(m.lastExpiredAlertSentAt) >= new Date(m.startDate)
                : alertType === "EXPIRING_SOON"
                  ? m.lastWarningSentAt &&
                    new Date(m.lastWarningSentAt) >= new Date(m.startDate)
                  : false;
            const isSending = sendingAlertId === m.id;
            return (
              <div
                key={m.id}
                style={{
                  background: "var(--bg-glass-bright)",
                  border: `1px solid var(--border-color)`,
                  borderRadius: "14px",
                  padding: "10px 12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "8px",
                }}
                className="hover:scale-101 transition-all duration-300"
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    minWidth: 0,
                    flex: 1,
                  }}
                >
                  <MemberAvatar name={m.name} gender={m.gender} />
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <p
                      style={{
                        color: "var(--text-primary)",
                        fontSize: "13.5px",
                        fontWeight: "800",
                        margin: 0,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {m.name}
                    </p>
                    <p
                      style={{
                        color: "var(--text-muted)",
                        fontSize: "11.5px",
                        margin: 0,
                        marginTop: "1px",
                      }}
                    >
                      {m.package?.name || "—"}
                    </p>
                  </div>
                </div>

                {/* Days Left Badge & Renew Action button */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    flexShrink: 0,
                  }}
                >
                  <DaysLeftBadge days={days} />
                  {onAlert && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (!isAlerted && !isSending) onAlert(m);
                      }}
                      disabled={isAlerted || isSending}
                      title={
                        isSending
                          ? "جاري الإرسال..."
                          : isAlerted
                            ? "تم إرسال التنبيه مسبقاً"
                            : "إرسال تنبيه واتساب"
                      }
                      style={{
                        background: isAlerted
                          ? "rgba(156, 163, 175, 0.08)"
                          : "rgba(37,211,102,0.08)",
                        border: isAlerted
                          ? "1px solid rgba(156, 163, 175, 0.15)"
                          : "1px solid rgba(37,211,102,0.15)",
                        color: isAlerted ? "#9ca3af" : "#25D366",
                        width: "28px",
                        height: "28px",
                        borderRadius: "8px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor:
                          isAlerted || isSending ? "not-allowed" : "pointer",
                        opacity: isAlerted ? 0.5 : 1,
                        transition: "all 0.2s",
                      }}
                      onMouseEnter={(e) => {
                        if (!isAlerted && !isSending) {
                          e.currentTarget.style.background =
                            "rgba(37,211,102,0.15)";
                          e.currentTarget.style.borderColor =
                            "rgba(37,211,102,0.3)";
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!isAlerted && !isSending) {
                          e.currentTarget.style.background =
                            "rgba(37,211,102,0.08)";
                          e.currentTarget.style.borderColor =
                            "rgba(37,211,102,0.15)";
                        }
                      }}
                    >
                      {isSending ? <SpinnerIcon /> : <WhatsAppIcon />}
                    </button>
                  )}
                  {onRenew && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onRenew(m);
                      }}
                      title="تجديد الاشتراك"
                      style={{
                        background: "rgba(16,185,129,0.08)",
                        border: "1px solid rgba(16,185,129,0.15)",
                        color: "var(--accent-emerald)",
                        width: "28px",
                        height: "28px",
                        borderRadius: "8px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        transition: "all 0.2s",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background =
                          "rgba(16,185,129,0.15)";
                        e.currentTarget.style.borderColor =
                          "rgba(16,185,129,0.3)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background =
                          "rgba(16,185,129,0.08)";
                        e.currentTarget.style.borderColor =
                          "rgba(16,185,129,0.15)";
                      }}
                    >
                      <RenewIcon />
                    </button>
                  )}
                </div>
              </div>
            );
          }}
        />
      )}
    </BorderGlow>
  );
}

// ─── Main Page ───────────────────────────────────────────────────────────────

export default function MembersPage() {
  const router = useRouter();
  const [members, setMembers] = useState([]);
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [initialLoading, setInitialLoading] = useState(true);
  const [tableLoading, setTableLoading] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [renewLoading, setRenewLoading] = useState(false);
  const [sendingAlertId, setSendingAlertId] = useState(null);

  const [searchText, setSearchText] = useState("");
  const [searchTriggered, setSearchTriggered] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [genderFilter, setGenderFilter] = useState("ALL");
  const [totalCount, setTotalCount] = useState(0);
  const [recentlyExpired, setRecentlyExpired] = useState([]);
  const [expiringSoon, setExpiringSoon] = useState([]);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleRefresh = () => {
    setRefreshTrigger((prev) => prev + 1);
  };

  const [branches, setBranches] = useState([]);
  const [selectedBranch, setSelectedBranch] = useState("ALL");
  const [branchReady, setBranchReady] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  // Load packages and branches on mount & listen to Header branch switch
  useEffect(() => {
    const savedBranch = typeof window !== "undefined" ? localStorage.getItem("selected-branch-id") : null;
    if (savedBranch && savedBranch !== "0") {
      setSelectedBranch(savedBranch);
    } else {
      setSelectedBranch("ALL");
    }
    setBranchReady(true);

    async function loadInitialData() {
      try {
        const [resPackages, resBranches] = await Promise.all([
          getPackages(),
          getBranches(),
        ]);
        if (resPackages?.success) {
          setPackages(resPackages.packages);
        }
        if (resBranches?.success && resBranches.branches) {
          setBranches(resBranches.branches);
        }
      } catch (err) {
        console.error("Initial data load error:", err);
      }
    }
    loadInitialData();

    const handleBranchChange = (e) => {
      const bId = e.detail?.branchId;
      setSelectedBranch(bId === 0 || bId === "0" ? "ALL" : bId);
      setCurrentPage(1);
    };

    window.addEventListener("gymBranchChanged", handleBranchChange);
    return () => {
      window.removeEventListener("gymBranchChanged", handleBranchChange);
    };
  }, []);

  // Load members dynamically when page, searchTriggered, statusFilter, or selectedBranch changes
  useEffect(() => {
    if (!branchReady) return;

    async function loadMembers() {
      if (initialLoading) {
        setLoading(true);
      } else {
        setTableLoading(true);
      }
      try {
        const resMembers = await getMembers(
          currentPage,
          pageSize,
          searchTriggered,
          statusFilter,
          genderFilter,
          selectedBranch
        );
        if (resMembers.success) {
          setMembers(resMembers.members);
          setTotalCount(resMembers.totalCount);
          setRecentlyExpired(resMembers.recentlyExpired || []);
          setExpiringSoon(resMembers.expiringSoon || []);
          if (resMembers.currentUser) {
            setCurrentUser(resMembers.currentUser);
          }
        } else {
          message.error(resMembers.error || "فشل تحميل المشتركين");
        }
      } catch (err) {
        console.error("Members load error:", err);
        message.error("حدث خطأ في الاتصال بالخادم");
      } finally {
        setLoading(false);
        setTableLoading(false);
        setInitialLoading(false);
      }
    }

    loadMembers();
  }, [
    currentPage,
    searchTriggered,
    statusFilter,
    genderFilter,
    selectedBranch,
    refreshTrigger,
    branchReady,
  ]);

  // Modal states
  const [modalOpen, setModalOpen] = useState(false);
  const [memberToEdit, setMemberToEdit] = useState(null);

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [memberToDelete, setMemberToDelete] = useState(null);

  const [renewOpen, setRenewOpen] = useState(false);
  const [memberToRenew, setMemberToRenew] = useState(null);

  // Reset pagination when searchTriggered or filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTriggered, statusFilter, genderFilter]);

  // Pagination & mapping wrappers for database pagination compatibility
  const paginatedMembers = members;
  const totalPages = Math.ceil(totalCount / pageSize);
  const filtered = { length: totalCount };

  const handleSaveMember = async (data) => {
    setSaveLoading(true);
    try {
      if (memberToEdit) {
        // Edit mode
        const res = await updateMember(memberToEdit.id, data);
        if (res.success) {
          setMembers((prev) =>
            prev.map((m) => (m.id === memberToEdit.id ? res.member : m))
          );
          message.success("تم تحديث بيانات اللاعب بنجاح");
          handleRefresh();
        } else {
          message.error(res.error || "فشل تحديث البيانات");
        }
        setMemberToEdit(null);
      } else {
        // Add mode
        const res = await createMember(data);
        if (res.success) {
          setMembers((prev) => [res.member, ...prev]);
          message.success("تم إضافة اللاعب بنجاح");
          handleRefresh();
        } else {
          message.error(res.error || "فشل إضافة اللاعب");
        }
      }
    } catch (err) {
      console.error(err);
      message.error("حدث خطأ في الاتصال بالخادم");
    } finally {
      setSaveLoading(false);
    }
  };

  const handleEditClick = (member) => {
    setMemberToEdit(member);
    setModalOpen(true);
  };

  const handleDeleteClick = (member) => {
    setMemberToDelete(member);
    setDeleteOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (memberToDelete) {
      setDeleteLoading(true);
      try {
        const res = await deleteMember(memberToDelete.id);
        if (res.success) {
          setMembers((prev) => prev.filter((m) => m.id !== memberToDelete.id));
          message.success("تم حذف اللاعب بنجاح");
          handleRefresh();
        } else {
          message.error(res.error || "فشل حذف اللاعب");
        }
      } catch (err) {
        console.error(err);
        message.error("حدث خطأ في الاتصال بالخادم");
      } finally {
        setMemberToDelete(null);
        setDeleteOpen(false);
        setDeleteLoading(false);
      }
    }
  };

  const handleRenewClick = (member) => {
    setMemberToRenew(member);
    setRenewOpen(true);
  };

  const handleRenewConfirm = async (memberId, renewData) => {
    setRenewLoading(true);
    try {
      const res = await renewMember(
        memberId,
        renewData.package.id,
        renewData.pricePaid,
        renewData.renewMode
      );
      if (res.success) {
        setMembers((prev) =>
          prev.map((m) => (m.id === memberId ? res.member : m))
        );
        message.success("تم تجديد اشتراك اللاعب بنجاح");
        handleRefresh();
      } else {
        message.error(res.error || "فشل تجديد الاشتراك");
      }
    } catch (err) {
      console.error(err);
      message.error("حدث خطأ في الاتصال بالخادم");
    } finally {
      setRenewLoading(false);
    }
  };

  const handleSendAlert = async (member, alertType) => {
    setSendingAlertId(member.id);
    try {
      const res = await sendExpiryAlert(member.id, alertType);
      if (res.success) {
        message.success("تم إرسال تنبيه الواتساب بنجاح 🚀");
        handleRefresh();
      } else {
        message.error(res.error || "فشل إرسال التنبيه");
      }
    } catch (err) {
      console.error(err);
      message.error("حدث خطأ في الاتصال بالسيرفر");
    } finally {
      setSendingAlertId(null);
    }
  };

  const columns = useMemo(() => {
    const cols = [
      {
        title: "اللاعب",
        key: "name",
        render: (_, member) => (
          <div className="flex items-center gap-3">
            <MemberAvatar name={member.name} gender={member.gender} />
            <div>
              <Link
                href={`/members/${member.id}`}
                className="hover:underline decoration-violet-500 font-bold block"
                style={{ color: "var(--text-primary)", fontSize: "14.5px" }}
              >
                {member.name}
              </Link>
              <span style={{ color: "var(--text-secondary)", fontSize: "13px" }}>
                {member.phone}
              </span>
            </div>
          </div>
        ),
      },
      {
        title: "الباقة",
        key: "packageName",
        render: (_, member) => (
          <span style={{ color: "var(--text-secondary)", fontWeight: "500" }}>
            {member.package?.name || "—"}
          </span>
        ),
      },
    ];

    if (branches.length > 1) {
      cols.push({
        title: "الفرع",
        key: "branch",
        render: (_, member) => (
          <span
            style={{ color: "var(--text-secondary)", fontSize: "13px" }}
            className="font-semibold"
          >
            {member.branch?.name || "كافة الأفرع"}
          </span>
        ),
      });
    }

    cols.push(
    {
      title: "الجنس",
      key: "gender",
      render: (_, member) => (
        <span
          style={{
            color: member.gender === "MALE" ? "#070900" : "#fff",
            fontWeight: "700",
            backgroundColor:
              member.gender === "MALE"
                ? "#00ffff"
                : member.gender === "FEMALE"
                  ? "#ff0099"
                  : "var(--text-muted)",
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
          {member.gender === "MALE" ? (
            <>
              <MaleIcon />
              <span>ذكر</span>
            </>
          ) : member.gender === "FEMALE" ? (
            <>
              <FemaleIcon />
              <span>أنثى</span>
            </>
          ) : (
            "—"
          )}
        </span>
      ),
    },
    {
      title: "تاريخ الانتهاء",
      key: "endDate",
      render: (_, member) => (
        <span style={{ color: "var(--text-muted)", fontSize: "13.5px" }}>
          {formatDate(member.endDate)}
        </span>
      ),
    },
    {
      title: "الأيام المتبقية",
      key: "daysLeft",
      render: (_, member) => <DaysLeftBadge days={daysLeft(member.endDate)} />,
    },
    {
      title: "الحالة",
      key: "status",
      render: (_, member) => <StatusPill status={member.status} />,
    },
    {
      title: "إجراءات",
      key: "actions",
      width: 220,
      render: (_, member) => (
        <div className="flex items-center gap-1.5 w-[215px] justify-end">
          {/* Renew Button */}
          <button
            onClick={() => handleRenewClick(member)}
            // title="تجديد الاشتراك"
            className="group relative active:scale-90 flex flex-col items-center justify-center w-10 h-10 rounded-full bg-[var(--bg-glass)] border border-[var(--border-color)] hover:w-[90px] hover:rounded-[50px] hover:bg-[var(--accent-emerald)] hover:border-transparent overflow-hidden transition-all duration-300 cursor-pointer select-none"
          >
            <span className="w-[16px] h-[16px] group-hover:w-[30px] group-hover:mt-[5px] group-hover:rotate-[180deg]  group-hover:text-white transition-all duration-300 group-hover:translate-y-[11px] flex items-center justify-center flex-shrink-0">
              <RenewIcon />
            </span>
            <span className="absolute -top-5 text-[11px] font-black text-white transition-all duration-300 group-hover:top-[5px] opacity-0 group-hover:opacity-100 whitespace-nowrap">
              تجديد
            </span>
          </button>

          {/* View Button */}
          <button
            // href={`/members/${member.id}`}
            onClick={() => {
              router.push(`/members/${member.id}`);
            }}
            // title="سجل الاشتراكات والمدفوعات"
            className="group active:scale-90 relative flex flex-col items-center justify-center w-10 h-10 rounded-full bg-[var(--bg-glass)] border border-[var(--border-color)] hover:w-[90px] hover:rounded-[50px] hover:bg-[var(--accent-violet)] hover:border-transparent overflow-hidden transition-all duration-300 cursor-pointer select-none"
          >
            <span className="w-[16px] h-[16px] group-hover:w-[30px] group-hover:mt-[8px] group-hover:rotate-[180deg] group-hover:text-[20px]  group-hover:text-[var(--accent-text-solid)] transition-all duration-300 group-hover:translate-y-[11px] flex items-center justify-center flex-shrink-0">
              <EyeIcon />
            </span>
            <span className="absolute -top-5 text-[11px] font-black group-hover:text-[var(--accent-text-solid)] text-white transition-all duration-300 group-hover:top-[5px] opacity-0 group-hover:opacity-100 whitespace-nowrap">
              عرض
            </span>
          </button>

          {/* Edit Button */}
          <button
            onClick={() => handleEditClick(member)}
            // title="تعديل"
            className="group active:scale-90 relative flex flex-col items-center justify-center w-10 h-10 rounded-full bg-[var(--bg-glass)] border border-[var(--border-color)] hover:w-[90px] hover:rounded-[50px] hover:bg-[var(--accent-violet)] hover:border-transparent overflow-hidden transition-all duration-300 cursor-pointer select-none"
          >
            <span className="w-[16px] h-[16px] group-hover:w-[30px] group-hover:mt-[5px] group-hover:rotate-[180deg] group-hover:text-[var(--accent-text-solid)] transition-all duration-300 group-hover:translate-y-[11px] flex items-center justify-center flex-shrink-0">
              <EditIcon />
            </span>
            <span className="absolute -top-5 text-[11px] font-black group-hover:text-[var(--accent-text-solid)] text-white transition-all duration-300 group-hover:top-[5px] opacity-0 group-hover:opacity-100 whitespace-nowrap">
              تعديل
            </span>
          </button>

          {/* Delete Button */}
          <button
            onClick={() => handleDeleteClick(member)}
            // title="حذف"
            className="group active:scale-90 relative flex flex-col items-center justify-center w-10 h-10 rounded-full bg-[var(--bg-glass)] border border-[var(--border-color)] hover:w-[90px] hover:rounded-[50px] hover:bg-red-500 hover:border-transparent overflow-hidden transition-all duration-300 cursor-pointer select-none"
          >
            <span className="w-[16px] group-hover:rotate-[360deg] h-[16px] group-hover:w-[30px] group-hover:mt-[10px] flex justify-center items-center text-red-600 group-hover:text-white transition-all duration-300 group-hover:translate-y-[11px] flex-shrink-0">
              <TrashIcon />
            </span>

            <span className="absolute -top-5 text-[11px] font-black text-white transition-all duration-300 group-hover:top-[5px] opacity-0 group-hover:opacity-100 whitespace-nowrap">
              حذف
            </span>
          </button>
        </div>
      ),
    });

    return cols;
  }, [branches, router]);

  if (loading) {
    return <MembersLoading />;
  }

  return (
    <div className="flex flex-col gap-7 w-full max-w-7xl mx-auto pb-16">
      {/* ── Page Header ─────────────────────────────────────────────── */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1
            style={{ color: "var(--text-primary)" }}
            className="text-2xl font-black"
          >
            اللاعبون
          </h1>
          <p
            style={{ color: "var(--text-secondary)" }}
            className="text-sm mt-0.5"
          >
            إجمالي {members.length} لاعب مسجل في النظام
          </p>
        </div>

        {/* Add button */}
        <button
          onClick={() => {
            setMemberToEdit(null);
            setModalOpen(true);
          }}
          style={{
            background: "var(--accent-violet)",
            // color: "white",
            border: "none",
            // boxShadow: "0 4px 20px rgba(124,58,237,0.4)",
            padding: "10px 20px",
            borderRadius: "14px",
            fontSize: "13px",
            fontWeight: "700",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            transition: "opacity 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.88")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          className="text-[var(--accent-text-solid)]"
        >
          <PlusIcon />
          إضافة لاعب جديد
        </button>
      </div>

      {/* ── Alert Cards Row ──────────────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <AlertCard
          title="انتهى اشتراكهم مؤخراً"
          subtitle={`${recentlyExpired.length} لاعب خلال آخر 15 يوم`}
          members={recentlyExpired}
          accentColor="#ef4444"
          icon={<AlertIcon />}
          onRenew={handleRenewClick}
          onAlert={(m) => handleSendAlert(m, "EXPIRED")}
          alertType="EXPIRED"
          sendingAlertId={sendingAlertId}
        />
        <AlertCard
          title="اشتراكات على وشك الانتهاء"
          subtitle={`${expiringSoon.length} لاعب خلال 7 أيام القادمة`}
          members={expiringSoon}
          accentColor="#f59e0b"
          icon={<ClockIcon />}
          onRenew={handleRenewClick}
          onAlert={(m) => handleSendAlert(m, "EXPIRING_SOON")}
          alertType="EXPIRING_SOON"
          sendingAlertId={sendingAlertId}
        />
      </div>

      {/* ── Filters Row ──────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row gap-3 w-full items-stretch">
        {/* Search */}
        <Input
          placeholder="البحث بالاسم أو رقم الهاتف واضغط Enter..."
          value={searchText}
          onChange={(e) => {
            const val = e.target.value;
            setSearchText(val);
            if (!val) {
              setSearchTriggered("");
            }
          }}
          onPressEnter={() => setSearchTriggered(searchText)}
          allowClear
          prefix={
            <SearchOutlined
              style={{ color: "var(--text-secondary)", marginLeft: 6 }}
            />
          }
          style={{
            flex: 1,
            borderRadius: 14,
            height: 44,
            border: "1px solid var(--border-color)",
            background: "var(--bg-glass)",
            color: "var(--text-primary)",
          }}
          className="custom-search-input"
        />

        {/* Status filter & Result Count (Side-by-side on mobile, in-line on desktop) */}
        <div className="flex items-center gap-3 w-full sm:w-auto flex-wrap">
          {/* Status filter */}
          <div className="relative flex-1 sm:flex-initial sm:w-[170px]">
            <Select
              value={statusFilter}
              onChange={(value) => setStatusFilter(value)}
              suffixIcon={
                <ChevronDownIcon style={{ color: "var(--text-secondary)" }} />
              }
              style={{
                width: "100%",
                fontWeight: "600",
              }}
              className="custom-antd-select"
            >
              {STATUS_OPTIONS.map((opt) => (
                <Select.Option
                  key={opt.value}
                  value={opt.value}
                  className="custom-option"
                >
                  <span>{opt.label}</span>
                </Select.Option>
              ))}
            </Select>
          </div>

          {/* Gender filter */}
          <div className="relative flex-1 sm:flex-initial sm:w-[150px]">
            <Select
              value={genderFilter}
              onChange={(value) => setGenderFilter(value)}
              suffixIcon={
                <ChevronDownIcon style={{ color: "var(--text-secondary)" }} />
              }
              style={{
                width: "100%",
                fontWeight: "600",
              }}
              className="custom-antd-select"
            >
              {GENDER_OPTIONS.map((opt) => (
                <Select.Option
                  key={opt.value}
                  value={opt.value}
                  className="custom-option"
                >
                  <span>{opt.label}</span>
                </Select.Option>
              ))}
            </Select>
          </div>

          {/* Result count */}
          <div
            style={{
              background: "var(--bg-glass)",
              border: "1px solid var(--border-color)",
              color: "var(--text-secondary)",
              padding: "11px 16px",
              borderRadius: "14px",
              fontSize: "12px",
              fontWeight: "600",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
              whiteSpace: "nowrap",
              flex: "1 1 auto",
            }}
            className="sm:flex-initial"
          >
            <UsersIcon />
            {filtered.length} لاعب
          </div>
        </div>
      </div>

      {/* ── Members Table (Desktop Only) ─────────────────────────────────────────────── */}
      <div
        className="hidden md:block"
        style={{
          background: "var(--bg-glass)",
          border: "1px solid var(--border-color)",
          borderRadius: "22px",
          overflow: "hidden",
          boxShadow: "var(--shadow-main)",
        }}
      >
        <Table
          loading={tableLoading}
          columns={columns}
          dataSource={members}
          rowKey="id"
          pagination={false}
          locale={{
            emptyText: () => (
              <div
                style={{
                  gridColumn: "1 / -1",

                  borderRadius: "22px",
                  minHeight: "350px",
                  padding: "48px",
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "flex-start",
                }}
                className="overflow-hidden relative animate-fadeIn"
              >
                <div
                  style={{
                    marginTop: "20px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "8px",
                    zIndex: 2,
                  }}
                >
                  <h3
                    style={{
                      color: "var(--text-primary)",
                      fontSize: "19px",
                      fontWeight: "400",
                      margin: 0,
                    }}
                  >
                    لا توجد نتائج تطابق بحثك
                  </h3>
                </div>

                <div
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -40%)",
                    zIndex: 1,
                    pointerEvents: "none",
                  }}
                >
                  <img
                    src="https://3mh43jqkxu.ucarecd.net/16fe3c0e-4a97-4a8c-b616-b9bf1311149c/-/preview/562x1000/"
                    alt="No plans found"
                    style={{
                      width: "300px",
                    }}
                    className=" opacity-25"
                  />
                </div>
              </div>
            ),
          }}
        />
      </div>

      {/* ── Members Cards (Mobile Only) ──────────────────────────────────────────────── */}
      <div className="flex flex-col gap-4 md:hidden">
        {filtered.length === 0 ? (
          <div
            style={{
              background: "var(--bg-glass)",
              border: "1px solid var(--border-color)",
              borderRadius: "22px",
              padding: "48px 24px",
              textAlign: "center",
            }}
          >
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "13px",
                margin: 0,
              }}
            >
              لا توجد نتائج تطابق البحث
            </p>
          </div>
        ) : (
          paginatedMembers.map((member) => {
            const days = daysLeft(member.endDate);
            return (
              <div
                key={member.id}
                style={{
                  background: "var(--bg-glass)",
                  border: "1px solid var(--border-color)",
                  borderRadius: "22px",
                  boxShadow: "var(--shadow-main)",
                }}
                className="p-4 flex flex-col gap-3.5"
              >
                {/* 1. Header: Avatar, Name, Phone & Status Badge */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <MemberAvatar name={member.name} gender={member.gender} />
                    <div className="flex flex-col min-w-0">
                      <Link
                        href={`/members/${member.id}`}
                        className="hover:underline decoration-violet-500 truncate"
                      >
                        <span
                          style={{ color: "var(--text-primary)" }}
                          className="text-[14.5px] font-black leading-tight block truncate"
                        >
                          {member.name}
                        </span>
                      </Link>
                      <span
                        style={{ color: "var(--text-muted)" }}
                        className="text-[12px] font-semibold mt-0.5"
                        dir="ltr"
                      >
                        {member.phone}
                      </span>
                    </div>
                  </div>

                  {/* Status Pill */}
                  <StatusPill status={member.status} />
                </div>

                {/* 2. Badges Row: Gender & Days Left */}
                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--border-color)]">
                  {/* Gender Badge */}
                  <span
                    style={{
                      color: member.gender === "MALE" ? "#070900" : "#fff",
                      fontWeight: "700",
                      backgroundColor:
                        member.gender === "MALE"
                          ? "#00ffff"
                          : member.gender === "FEMALE"
                            ? "#ff0099"
                            : "var(--text-muted)",
                      padding: "3px 9px",
                      borderRadius: "8px",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "5px",
                      fontSize: "11.5px",
                      boxShadow: "0 2px 4px rgba(0,0,0,0.12)",
                    }}
                  >
                    {member.gender === "MALE" ? (
                      <>
                        <MaleIcon />
                        <span>ذكر</span>
                      </>
                    ) : member.gender === "FEMALE" ? (
                      <>
                        <FemaleIcon />
                        <span>أنثى</span>
                      </>
                    ) : (
                      "—"
                    )}
                  </span>

                  {/* Days Left Badge */}
                  <DaysLeftBadge days={days} />
                </div>

                {/* 3. Package & Expiration Info (2 Columns) */}
                <div className="grid grid-cols-2 gap-3 text-right bg-[var(--bg-glass-bright)] p-3 rounded-xl border border-[var(--border-color)]">
                  <div>
                    <p
                      style={{ color: "var(--text-muted)" }}
                      className="text-[10px] font-bold uppercase tracking-wider mb-1"
                    >
                      الباقة المشترك بها
                    </p>
                    <p
                      style={{ color: "var(--text-primary)" }}
                      className="text-[13px] font-extrabold leading-tight line-clamp-1"
                    >
                      {member.package?.name || "—"}
                    </p>
                  </div>

                  <div>
                    <p
                      style={{ color: "var(--text-muted)" }}
                      className="text-[10px] font-bold uppercase tracking-wider mb-1"
                    >
                      تاريخ الانتهاء
                    </p>
                    <p
                      style={{ color: "var(--text-primary)" }}
                      className="text-[13px] font-extrabold leading-tight"
                    >
                      {formatDate(member.endDate)}
                    </p>
                  </div>
                </div>

                {/* 4. Action Buttons Footer */}
                <div className="grid grid-cols-4 gap-2 pt-2 border-t border-[var(--border-color)]">
                  <button
                    onClick={() => handleRenewClick(member)}
                    style={{
                      background: "rgba(16,185,129,0.1)",
                      border: "1px solid rgba(16,185,129,0.25)",
                      color: "var(--accent-emerald)",
                    }}
                    className="h-10 px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 active:scale-95 transition-all cursor-pointer"
                  >
                    <span className="w-4 h-4 flex items-center justify-center shrink-0">
                      <RenewIcon />
                    </span>
                    <span>تجديد</span>
                  </button>

                  <Link
                    href={`/members/${member.id}`}
                    style={{
                      background: "rgba(59,130,246,0.1)",
                      border: "1px solid rgba(59,130,246,0.25)",
                      color: "#60a5fa",
                    }}
                    className="h-10 px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 active:scale-95 transition-all cursor-pointer"
                  >
                    <span className="w-4 h-4 flex items-center justify-center shrink-0">
                      <EyeIcon />
                    </span>
                    <span>عرض</span>
                  </Link>

                  <button
                    onClick={() => handleEditClick(member)}
                    style={{
                      background: "rgba(124,58,237,0.1)",
                      border: "1px solid rgba(124,58,237,0.25)",
                      color: "#a78bfa",
                    }}
                    className="h-10 px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 active:scale-95 transition-all cursor-pointer"
                  >
                    <span className="w-4 h-4 flex items-center justify-center shrink-0">
                      <EditIcon />
                    </span>
                    <span>تعديل</span>
                  </button>

                  <button
                    onClick={() => handleDeleteClick(member)}
                    style={{
                      background: "rgba(239,68,68,0.1)",
                      border: "1px solid rgba(239,68,68,0.25)",
                      color: "#ef4444",
                    }}
                    className="h-10 px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 active:scale-95 transition-all cursor-pointer"
                  >
                    <span className="w-4 h-4 flex items-center justify-center shrink-0">
                      <TrashIcon />
                    </span>
                    <span>حذف</span>
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* ── Standalone Pagination Footer ─────────────────────────────────────────────── */}
      {filtered.length > 0 && (
        <div
          style={{
            background: "var(--bg-glass)",
            border: "1px solid var(--border-color)",
            borderRadius: "22px",
            padding: "16px 20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "12px",
            boxShadow: "var(--shadow-main)",
          }}
        >
          {/* Info */}
          <p
            style={{
              color: "var(--text-secondary)",
              fontSize: "12px",
              margin: 0,
              fontWeight: "600",
            }}
          >
            عرض {(currentPage - 1) * pageSize + 1} -{" "}
            {Math.min(currentPage * pageSize, filtered.length)} من أصل{" "}
            {filtered.length} لاعب
          </p>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                style={{
                  background: "transparent",
                  border: "1px solid var(--border-color)",
                  color: "var(--text-secondary)",
                }}
                className="px-3 py-1.5 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed transition-all text-xs font-bold cursor-pointer hover:bg-[var(--border-bright)]"
              >
                السابق
              </button>

              <span className="text-xs text-[var(--text-secondary)] font-bold px-2">
                صفحة {currentPage} من {totalPages}
              </span>

              <button
                disabled={currentPage === totalPages}
                onClick={() =>
                  setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                }
                style={{
                  background: "transparent",
                  border: "1px solid var(--border-color)",
                  color: "var(--text-secondary)",
                }}
                className="px-3 py-1.5 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed transition-all text-xs font-bold cursor-pointer hover:bg-[var(--border-bright)]"
              >
                التالي
              </button>
            </div>
          )}

          {/* Status Counts */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
            {Object.entries(STATUS_CONFIG).map(([key, cfg]) => {
              const count = members.filter((m) => m.status === key).length;
              return (
                <span
                  key={key}
                  style={{
                    ...cfg.style,
                    padding: "3px 8px",
                    borderRadius: "6px",
                    fontSize: "10px",
                    fontWeight: "700",
                  }}
                >
                  {cfg.label}: {count}
                </span>
              );
            })}
          </div>
        </div>
      )}

      {/* Member modals */}
      <MemberModal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setMemberToEdit(null);
        }}
        onSave={handleSaveMember}
        memberToEdit={memberToEdit}
        packages={packages}
        branches={branches}
        currentUser={currentUser}
        selectedBranch={selectedBranch}
        loading={saveLoading}
      />

      <ConfirmModal
        open={deleteOpen}
        onClose={() => {
          setDeleteOpen(false);
          setMemberToDelete(null);
        }}
        onConfirm={handleDeleteConfirm}
        title="حذف لاعب"
        description={
          memberToDelete
            ? `هل أنت متأكد من رغبتك في حذف اللاعب "${memberToDelete.name}"؟ لا يمكن التراجع عن هذا الإجراء.`
            : ""
        }
        loading={deleteLoading}
      />

      <RenewModal
        open={renewOpen}
        onClose={() => {
          setRenewOpen(false);
          setMemberToRenew(null);
        }}
        onRenew={handleRenewConfirm}
        member={memberToRenew}
        packages={packages}
        loading={renewLoading}
      />
    </div>
  );
}
