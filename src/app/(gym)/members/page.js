"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { Select, message } from "antd";
import MemberModal from "./modal";
import ConfirmModal from "@/components/ConfirmModal";
import RenewModal from "./renewModal";
import MembersLoading from "@/components/loadingpages/members";
import {
  getMembers,
  getPackages,
  createMember,
  updateMember,
  deleteMember,
  renewMember,
  sendExpiryAlert,
} from "./action";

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

// ─── Icons ───────────────────────────────────────────────────────────────────

const SearchIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-4 h-4"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
    />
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
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-4 h-4"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125"
    />
  </svg>
);

const TrashIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-4 h-4"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
    />
  </svg>
);

const RenewIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="w-4 h-4"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"
    />
  </svg>
);

const EyeIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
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
  let color, bg, border, text;

  if (days < 0) {
    color = "#ef4444";
    bg = "rgba(239,68,68,0.1)";
    border = "rgba(239,68,68,0.2)";
    text = `${Math.abs(days) >= 100 ? " منذ 99+ " : Math.abs(days)} يوم`;
  } else if (days <= 7) {
    color = "var(--accent-amber)";
    bg = "rgba(251,146,60,0.1)";
    border = "rgba(251,146,60,0.2)";
    text = `${days} أيام`;
  } else if (days <= 30) {
    color = "var(--accent-amber)";
    bg = "rgba(245,158,11,0.1)";
    border = "rgba(245,158,11,0.2)";
    text = `${days} يوم`;
  } else {
    color = "var(--accent-emerald)";
    bg = "rgba(16,185,129,0.08)";
    border = "rgba(16,185,129,0.15)";
    text = `${days} يوم`;
  }

  return (
    <span
      style={{
        color,
        background: bg,
        border: `1px solid ${border}`,
        borderRadius: "8px",
        padding: "3px 9px",
        fontSize: "11px",
        fontWeight: "700",
        whiteSpace: "nowrap",
      }}
    >
      {text}
    </span>
  );
}

/** Status pill with glowing dot */
function StatusPill({ status }) {
  const cfg = STATUS_CONFIG[status];
  return (
    <span
      style={{
        ...cfg.style,
        display: "inline-flex",
        alignItems: "center",
        gap: "5px",
        padding: "4px 10px",
        borderRadius: "8px",
        fontSize: "11px",
        fontWeight: "700",
      }}
    >
      <span
        style={{
          width: "5px",
          height: "5px",
          borderRadius: "50%",
          background: cfg.dot,
          boxShadow: `0 0 5px ${cfg.dot}99`,
          flexShrink: 0,
        }}
      />
      {cfg.label}
    </span>
  );
}

/** Member avatar / initials box */
function MemberAvatar({ name }) {
  return (
    <div
      style={{
        background: "var(--avatar-bg)",
        border: "1px solid var(--avatar-border)",
        color: "var(--avatar-text)",
        width: "36px",
        height: "36px",
        borderRadius: "10px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "11px",
        fontWeight: "800",
        flexShrink: 0,
      }}
    >
      {getInitials(name)}
    </div>
  );
}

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
  return (
    <div
      style={{
        background: "var(--bg-glass)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        border: `1px solid var(--border-color)`,
        borderRadius: "24px",
        overflow: "hidden",
        boxShadow: "var(--shadow-main)",
      }}
      // جعلنا الارتفاع ثابت هنا لكي يشتغل السكرول بالداخل بشكل صحيح
      className="h-[320px] flex flex-col transition-all duration-300"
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

      {/* List - هنا تم نقل كلاس السكرول وتحديد الـ flex-1 ليأخذ باقي المساحة */}
      <div
        style={{
          padding: "12px 16px",
          display: "flex",
          flexDirection: "column",
          gap: "8px",
        }}
        className="flex-1 overflow-y-auto custom-scroll"
      >
        {members.length === 0 ? (
          <div className="flex flex-col items-center justify-center flex-1 py-8">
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
          members.map((m) => {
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
                  // transition: "transform 1s",
                }}
                className="hover:scale-101  transition-all duration-300"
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
                  <MemberAvatar name={m.name} />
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
                      onClick={() => !isAlerted && !isSending && onAlert(m)}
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
                      onClick={() => onRenew(m)}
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
          })
        )}
      </div>
    </div>
  );
}

// ─── Main Page ───────────────────────────────────────────────────────────────

export default function MembersPage() {
  const [members, setMembers] = useState([]);
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [initialLoading, setInitialLoading] = useState(true);
  const [saveLoading, setSaveLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [renewLoading, setRenewLoading] = useState(false);
  const [sendingAlertId, setSendingAlertId] = useState(null);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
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

  // Load packages once on mount
  useEffect(() => {
    async function loadPackages() {
      try {
        const resPackages = await getPackages();
        if (resPackages.success) {
          setPackages(resPackages.packages);
        } else {
          message.error(resPackages.error || "فشل تحميل الباقات");
        }
      } catch (err) {
        console.error("Packages load error:", err);
      }
    }
    loadPackages();
  }, []);

  // Load members dynamically when page, search, or statusFilter changes
  useEffect(() => {
    async function loadMembers() {
      if (initialLoading) {
        setLoading(true);
      }
      try {
        const resMembers = await getMembers(
          currentPage,
          pageSize,
          search,
          statusFilter
        );
        if (resMembers.success) {
          setMembers(resMembers.members);
          setTotalCount(resMembers.totalCount);
          setRecentlyExpired(resMembers.recentlyExpired || []);
          setExpiringSoon(resMembers.expiringSoon || []);
        } else {
          message.error(resMembers.error || "فشل تحميل المشتركين");
        }
      } catch (err) {
        console.error("Members load error:", err);
        message.error("حدث خطأ في الاتصال بالخادم");
      } finally {
        setLoading(false);
        setInitialLoading(false);
      }
    }

    const debounceFetch = setTimeout(
      () => {
        loadMembers();
      },
      search ? 400 : 0
    );

    return () => clearTimeout(debounceFetch);
  }, [currentPage, search, statusFilter, refreshTrigger]);

  // Modal states
  const [modalOpen, setModalOpen] = useState(false);
  const [memberToEdit, setMemberToEdit] = useState(null);

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [memberToDelete, setMemberToDelete] = useState(null);

  const [renewOpen, setRenewOpen] = useState(false);
  const [memberToRenew, setMemberToRenew] = useState(null);

  // Reset pagination when search or filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [search, statusFilter]);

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
          subtitle={`${recentlyExpired.length} لاعب خلال آخر 30 يوم`}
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
          subtitle={`${expiringSoon.length} لاعب خلال 14 يوم القادمة`}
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
        <div className="relative flex-1 w-full">
          <span
            style={{
              color: "var(--text-muted)",
              position: "absolute",
              top: "50%",
              right: "14px",
              transform: "translateY(-50%)",
              pointerEvents: "none",
            }}
          >
            <SearchIcon />
          </span>
          <input
            type="text"
            placeholder="البحث بالاسم أو رقم الهاتف..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              background: "var(--bg-glass)",
              border: "1px solid var(--border-color)",
              color: "var(--text-primary)",
              width: "100%",
              padding: "11px 42px 11px 16px",
              borderRadius: "14px",
              fontSize: "13px",
              outline: "none",
              transition: "all 0.2s",
            }}
            onFocus={(e) => {
              e.target.style.borderColor = "var(--border-bright)";
              e.target.style.boxShadow = "0 0 0 2px rgba(124,58,237,0.1)";
            }}
            onBlur={(e) => {
              e.target.style.borderColor = "var(--border-color)";
              e.target.style.boxShadow = "none";
            }}
          />
        </div>

        {/* Status filter & Result Count (Side-by-side on mobile, in-line on desktop) */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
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
        {/* Table head */}
        <div
          style={{
            background: "var(--bg-elevated)",
            borderBottom: "1px solid var(--border-color)",
            display: "grid",
            gridTemplateColumns: "2.3fr 1.5fr 1.2fr 1.1fr 1fr 150px",
            padding: "14px 20px",
            gap: "8px",
          }}
        >
          {[
            "اللاعب",
            "الباقة",
            "تاريخ الانتهاء",
            "الأيام المتبقية",
            "الحالة",
            "إجراءات",
          ].map((col) => (
            <span
              key={col}
              style={{
                color: "var(--text-secondary)",
                fontSize: "15px",
                fontWeight: "800",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              {col}
            </span>
          ))}
        </div>

        {/* Table rows */}
        <div>
          {filtered.length === 0 ? (
            <div style={{ padding: "48px 0", textAlign: "center" }}>
              <p style={{ color: "var(--text-secondary)", fontSize: "13px" }}>
                لا توجد نتائج تطابق البحث
              </p>
            </div>
          ) : (
            paginatedMembers.map((member, idx) => {
              const days = daysLeft(member.endDate);
              return (
                <div
                  key={member.id}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "2.3fr 1.5fr 1.2fr 1.1fr 1fr 150px",
                    padding: "14px 20px",
                    gap: "8px",
                    alignItems: "center",
                    borderBottom:
                      idx < paginatedMembers.length - 1
                        ? "1px solid rgba(139,92,246,0.06)"
                        : "none",
                    transition: "background 0.15s",
                    cursor: "default",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = "rgba(139,92,246,0.04)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "transparent")
                  }
                >
                  {/* Name */}
                  <div
                    style={{
                      display: "flex",
                      fontSize: "16px",
                      alignItems: "center",
                      gap: "12px",
                      minWidth: 0,
                    }}
                  >
                    <MemberAvatar name={member.name} />
                    <div style={{ minWidth: 0 }}>
                      <Link
                        href={`/members/${member.id}`}
                        className="hover:underline decoration-violet-500"
                      >
                        <p
                          style={{
                            color: "var(--text-primary)",
                            fontSize: "15px",
                            fontWeight: "700",
                            margin: 0,
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {member.name}
                        </p>
                      </Link>
                      <p
                        style={{
                          color: "var(--text-secondary)",
                          fontSize: "14px",
                          margin: 0,
                        }}
                      >
                        {member.phone}
                      </p>
                    </div>
                  </div>

                  {/* Package */}
                  <p
                    style={{
                      color: "var(--text-secondary)",
                      fontSize: "14px",
                      fontWeight: "500",
                      margin: 0,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {member.package?.name || "—"}
                  </p>

                  {/* End date */}
                  <p
                    style={{
                      color: "var(--text-muted)",
                      fontSize: "14px",
                      margin: 0,
                    }}
                  >
                    {formatDate(member.endDate)}
                  </p>

                  {/* Days left */}
                  <div>
                    <DaysLeftBadge days={days} />
                  </div>

                  {/* Status */}
                  <div>
                    <StatusPill status={member.status} />
                  </div>

                  {/* Actions */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >
                    <button
                      onClick={() => handleRenewClick(member)}
                      title="تجديد الاشتراك"
                      style={{
                        background: "rgba(16,185,129,0.08)",
                        border: "1px solid rgba(16,185,129,0.15)",
                        color: "var(--accent-emerald)",
                        width: "32px",
                        height: "32px",
                        borderRadius: "9px",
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

                    <Link
                      href={`/members/${member.id}`}
                      title="سجل الاشتراكات والمدفوعات"
                      style={{
                        background: "rgba(59,130,246,0.08)",
                        border: "1px solid rgba(59,130,246,0.15)",
                        color: "#60a5fa",
                        width: "32px",
                        height: "32px",
                        borderRadius: "9px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        transition: "all 0.2s",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background =
                          "rgba(59,130,246,0.15)";
                        e.currentTarget.style.borderColor =
                          "rgba(59,130,246,0.3)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background =
                          "rgba(59,130,246,0.08)";
                        e.currentTarget.style.borderColor =
                          "rgba(59,130,246,0.15)";
                      }}
                    >
                      <EyeIcon />
                    </Link>
                    <button
                      onClick={() => handleEditClick(member)}
                      title="تعديل"
                      style={{
                        background: "rgba(124,58,237,0.1)",
                        border: "1px solid rgba(124,58,237,0.2)",
                        color: "#a78bfa",
                        width: "32px",
                        height: "32px",
                        borderRadius: "9px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        transition: "all 0.2s",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background =
                          "rgba(124,58,237,0.2)";
                        e.currentTarget.style.borderColor =
                          "rgba(124,58,237,0.4)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background =
                          "rgba(124,58,237,0.1)";
                        e.currentTarget.style.borderColor =
                          "rgba(124,58,237,0.2)";
                      }}
                    >
                      <EditIcon />
                    </button>
                    <button
                      onClick={() => handleDeleteClick(member)}
                      title="حذف"
                      style={{
                        background: "rgba(239,68,68,0.08)",
                        border: "1px solid rgba(239,68,68,0.15)",
                        color: "#f87171",
                        width: "32px",
                        height: "32px",
                        borderRadius: "9px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        transition: "all 0.2s",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background =
                          "rgba(239,68,68,0.15)";
                        e.currentTarget.style.borderColor =
                          "rgba(239,68,68,0.3)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background =
                          "rgba(239,68,68,0.08)";
                        e.currentTarget.style.borderColor =
                          "rgba(239,68,68,0.15)";
                      }}
                    >
                      <TrashIcon />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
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
                  borderRadius: "20px",
                  boxShadow: "var(--shadow-main)",
                }}
                className="p-4 flex flex-col gap-3.5"
              >
                {/* Top: Avatar, Name, Phone & Status Badge */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <MemberAvatar name={member.name} />
                    <div className="flex flex-col min-w-0">
                      <Link
                        href={`/members/${member.id}`}
                        className="hover:underline decoration-violet-500"
                      >
                        <span
                          style={{ color: "var(--text-primary)" }}
                          className="text-[14px] font-bold leading-tight truncate max-w-[170px]"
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

                  {/* Status Pill */}
                  <StatusPill status={member.status} />
                </div>

                {/* Divider */}
                <div
                  style={{ height: "1px", background: "var(--border-color)" }}
                />

                {/* Middle: Package & Expiration info */}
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
                      className="text-[13px] font-bold leading-tight line-clamp-1"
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
                      className="text-[13px] font-bold leading-tight"
                    >
                      {formatDate(member.endDate)}
                    </p>
                  </div>
                </div>

                {/* Row for Days Left Badge */}
                <div className="flex items-center justify-between mt-0.5">
                  <span
                    style={{ color: "var(--text-muted)" }}
                    className="text-[11px] font-bold"
                  >
                    الوقت المتبقي:
                  </span>
                  <DaysLeftBadge days={days} />
                </div>

                {/* Divider for Actions */}
                <div
                  style={{ height: "1px", background: "var(--border-color)" }}
                />

                {/* Bottom: Action Buttons */}
                <div className="flex items-center gap-2 mt-1">
                  <button
                    onClick={() => handleRenewClick(member)}
                    style={{
                      background: "rgba(16,185,129,0.08)",
                      border: "1px solid rgba(16,185,129,0.15)",
                      color: "var(--accent-emerald)",
                      borderRadius: "12px",
                      padding: "8px 10px",
                      fontSize: "11px",
                      fontWeight: "700",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "4px",
                      flex: 1,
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
                    <span>تجديد</span>
                  </button>

                  <Link
                    href={`/members/${member.id}`}
                    style={{
                      background: "rgba(59,130,246,0.08)",
                      border: "1px solid rgba(59,130,246,0.15)",
                      color: "#60a5fa",
                      borderRadius: "12px",
                      padding: "8px 10px",
                      fontSize: "11px",
                      fontWeight: "700",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "4px",
                      flex: 1,
                      transition: "all 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background =
                        "rgba(59,130,246,0.15)";
                      e.currentTarget.style.borderColor =
                        "rgba(59,130,246,0.3)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background =
                        "rgba(59,130,246,0.08)";
                      e.currentTarget.style.borderColor =
                        "rgba(59,130,246,0.15)";
                    }}
                  >
                    <EyeIcon />
                    <span>عرض</span>
                  </Link>

                  <button
                    onClick={() => handleEditClick(member)}
                    style={{
                      background: "rgba(124,58,237,0.08)",
                      border: "1px solid rgba(124,58,237,0.15)",
                      color: "#a78bfa",
                      borderRadius: "12px",
                      padding: "8px 10px",
                      fontSize: "11px",
                      fontWeight: "700",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "4px",
                      flex: 1,
                      transition: "all 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background =
                        "rgba(124,58,237,0.15)";
                      e.currentTarget.style.borderColor =
                        "rgba(124,58,237,0.3)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background =
                        "rgba(124,58,237,0.08)";
                      e.currentTarget.style.borderColor =
                        "rgba(124,58,237,0.15)";
                    }}
                  >
                    <EditIcon />
                    <span>تعديل</span>
                  </button>

                  <button
                    onClick={() => handleDeleteClick(member)}
                    style={{
                      background: "rgba(239,68,68,0.08)",
                      border: "1px solid rgba(239,68,68,0.15)",
                      color: "#f87171",
                      borderRadius: "12px",
                      padding: "8px 12px",
                      fontSize: "12px",
                      fontWeight: "700",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "6px",
                      flexShrink: 0,
                      width: "40px",
                      height: "38px",
                      transition: "all 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "rgba(239,68,68,0.15)";
                      e.currentTarget.style.borderColor = "rgba(239,68,68,0.3)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "rgba(239,68,68,0.08)";
                      e.currentTarget.style.borderColor =
                        "rgba(239,68,68,0.15)";
                    }}
                  >
                    <TrashIcon />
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
