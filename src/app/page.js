"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { demoWorkoutPlans } from "../lib/demoData";
import { getDashboard } from "./action";
import { createMember } from "./members/action";
import { message } from "antd";
import MemberModal from "./members/modal";

// ─── Icon Components ───────────────────────────────────────────────────────────
const UsersGroupIcon = () => (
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
      d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z"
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
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    className="w-6 h-6"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 3v18m0-18 3 3m-3-3-3 3m3 12 3-3m-3 3-3-3M3 12h18M3 12l3 3m-3-3 3-3m12 6 3-3m-3 3 3 3"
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

// ─── Status Helpers ───────────────────────────────────────────────────────────
const statusConfig = {
  ACTIVE: {
    label: "نشط",
    style: {
      background: "rgba(16,185,129,0.1)",
      color: "var(--accent-emerald)",
      border: "1px solid rgba(16,185,129,0.2)",
    },
    dot: "var(--accent-emerald)",
  },
  SUSPENDED: {
    label: "مجمد",
    style: {
      background: "rgba(245,158,11,0.1)",
      color: "var(--accent-amber)",
      border: "1px solid rgba(245,158,11,0.2)",
    },
    dot: "var(--accent-amber)",
  },
  EXPIRED: {
    label: "منتهي",
    style: {
      background: "rgba(239,68,68,0.1)",
      color: "#ef4444",
      border: "1px solid rgba(239,68,68,0.2)",
    },
    dot: "#ef4444",
  },
};

const formatDate = (date) =>
  new Date(date).toLocaleDateString("ar-IQ", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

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
  return (
    <div className="stat-card p-5 flex flex-col gap-4">
      {/* Top row */}
      <div className="flex items-start justify-between">
        <div
          style={{
            background: iconBg,
            color: iconColor,
            border: `1px solid ${iconColor}22`,
          }}
          className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0"
        >
          {icon}
        </div>
        <div
          style={{
            color: trendColor,
            background: `${trendColor}15`,
            border: `1px solid ${trendColor}25`,
          }}
          className="flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-lg"
        >
          <TrendUpIcon />
          {trend}
        </div>
      </div>
      {/* Bottom */}
      <div>
        <p
          style={{ color: "var(--text-muted)" }}
          className="text-[11px] font-semibold uppercase tracking-wider mb-1"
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
    return (
      <div className="flex flex-col gap-6 w-full max-w-7xl mx-auto pb-16 justify-center items-center min-h-[60vh] select-none">
        <div className="relative flex flex-col items-center">
          <div className="w-16 h-16 rounded-full border-4 border-[var(--accent-violet)] border-t-transparent animate-spin mb-4" />
          <p
            style={{ color: "var(--text-secondary)" }}
            className="text-[16px] font-bold animate-pulse text-center"
          >
            جاري تحميل لوحة التحكم لـ الخشن...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 w-full max-w-7xl mx-auto pb-16">
      {/* ── Hero Banner ───────────────────────────────────────────────── */}
      <div
        className="hero-gradient relative overflow-hidden rounded-3xl p-8 md:p-10"
        style={{
          border: "1px solid var(--hero-border)",
          boxShadow: "var(--hero-shadow)",
        }}
      >
        {/* Decorative orbs */}
        <div
          style={{
            position: "absolute",
            top: "-60px",
            left: "10%",
            width: "200px",
            height: "200px",
            borderRadius: "50%",
            background: "var(--hero-orb-1)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-80px",
            left: "40%",
            width: "300px",
            height: "300px",
            borderRadius: "50%",
            background: "var(--hero-orb-2)",
            pointerEvents: "none",
          }}
        />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span
                className="pulse-dot w-2 h-2 rounded-full inline-block"
                style={{
                  background: "#10b981",
                  boxShadow: "0 0 6px rgba(16,185,129,0.7)",
                }}
              />
              <span
                style={{ color: "var(--hero-text-secondary)" }}
                className="text-md font-bold uppercase tracking-widest"
              >
                {gym?.name} • {gym?.address}
              </span>
            </div>
            <h1
              style={{ color: "var(--hero-text-title)" }}
              className="text-2xl md:text-5xl font-black leading-tight mb-3"
            >
              مرحباً، الكابتن {gym?.managerName || "المسؤول"} 👋
            </h1>
            <p
              style={{ color: "var(--text-secondary)" }}
              className="text-md md:text-xl font-medium max-w-lg leading-relaxed"
            >
              لديك {stats?.active} مشترك نشط اليوم و {stats?.expired} اشتراك
              منتهٍ يحتاج للمتابعة.
            </p>
          </div>

          <div className="flex gap-4 max-h-[180px]">
            <div 
              style={{
                background: "var(--bg-glass-bright)",
                border: "1px solid var(--border-bright)",
                backdropFilter: "blur(12px)",
              }}
              className="h-full flex items-center gap-4 px-5 py-4 rounded-3xl transition-all hover:scale-[1.02] duration-300"
            >
              <img
                src="/images/logo2.png"
                alt="شعار النظام"
                className="h-24 md:h-28 object-contain drop-shadow-[0_0_15px_rgba(99,102,241,0.2)]"
              />
              <div className="flex flex-col justify-center select-none text-right">
                <span 
                  style={{ color: "var(--accent-violet-light)" }}
                  className="text-[10px] md:text-[11px] font-bold uppercase tracking-wider mb-1"
                >
                  نظام الإدارة الرياضي
                </span>
                <h2 
                  style={{ color: "var(--hero-text-title)" }}
                  className="text-lg md:text-xl font-black leading-none"
                >
                  نظام الخشن
                </h2>
                <span 
                  style={{ color: "var(--hero-text-secondary)", opacity: 0.6 }}
                  className="text-[9px] mt-1.5 font-semibold"
                >
                  الإصدار 1.0.0
                </span>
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
                color: "white",
                border: "none",
                // boxShadow: "0 4px 16px rgba(124,58,237,0.35)",
              }}
              className="flex items-center cursor-pointer active:scale-95  transition-all duration-300 ease-linear gap-2 px-4 py-2 rounded-2xl text-md font-bold hover:opacity-90 hover:bg-[#685778]"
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
                const cfg = statusConfig[member.status];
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
                      <div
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
                      </div>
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
                            boxShadow: `0 0 4px ${cfg.dot}80`,
                          }}
                        />
                        {cfg.label}
                      </span>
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
              const cfg = statusConfig[member.status];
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
                      <div
                        style={{
                          background: "var(--avatar-bg)",
                          border: "1px solid var(--avatar-border)",
                          color: "var(--avatar-text)",
                          width: "38px",
                          height: "38px",
                          borderRadius: "11px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "12px",
                          fontWeight: "800",
                          flexShrink: 0,
                        }}
                      >
                        {initials}
                      </div>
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
                          boxShadow: `0 0 4px ${cfg.dot}80`,
                        }}
                      />
                      {cfg.label}
                    </span>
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
          <div
            style={{
              background: "var(--bg-glass)",
              border: "1px solid var(--border-color)",
              borderRadius: "20px",
              overflow: "hidden",
            }}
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
                const colors = [
                  "var(--accent-violet)",
                  "var(--accent-emerald)",
                  "var(--accent-amber)",
                ];
                const bgColors = [
                  "rgba(124,58,237,0.08)",
                  "rgba(16,185,129,0.08)",
                  "rgba(245,158,11,0.08)",
                ];
                const borderColors = [
                  "rgba(124,58,237,0.15)",
                  "rgba(16,185,129,0.15)",
                  "rgba(245,158,11,0.15)",
                ];
                const idx = i % colors.length;
                return (
                  <div
                    key={pkg.id}
                    style={{
                      background: bgColors[idx],
                      border: `1px solid ${borderColors[idx]}`,
                      borderRadius: "14px",
                      padding: "12px 14px",
                    }}
                    className="flex items-center justify-between"
                  >
                    <div>
                      <p
                        style={{ color: "var(--text-primary)" }}
                        className="font-bold text-[14px] leading-tight"
                      >
                        {pkg.name}
                      </p>
                      <p
                        style={{ color: "var(--text-muted)" }}
                        className="text-[14px] mt-0.5"
                      >
                        {pkg.durationDays} يوم
                      </p>
                    </div>
                    <div className="text-left flex gap-2 ">
                      <p
                        style={{ color: colors[idx] }}
                        className="font-black text-[19px]"
                      >
                        {pkg.price.toLocaleString("ar-IQ")}
                      </p>
                      <p
                        style={{ color: "var(--text-muted)" }}
                        className="text-[14px]"
                      >
                        د.ع
                      </p>
                    </div>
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
          </div>

          {/* Date + Active Subscription Percentage Card */}
          <div className="flex flex-col gap-3">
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
          </div>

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
