"use client";

import { useState, useMemo, useEffect } from "react";
import { useTheme } from "@/components/ThemeProvider";
import AddPackageModal from "./modal";
import ConfirmModal from "@/components/ConfirmModal";
import { message } from "antd";
import PackagesLoading from "@/components/loadingpages/packages";
import BorderGlow from "@/components/BorderGlow";
import {
  getPackages,
  createPackage,
  updatePackage,
  deletePackage,
} from "./action";

// ─── Icons ───────────────────────────────────────────────────────────────────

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

const PackageIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.6em"
    height="1.6em"
    viewBox="0 0 512 512"
  >
    <path d="M0 0h512v512H0z" fill="none" />
    <path
      fill="currentColor"
      d="M260.7 29.45c-25.7.1-51.1 2.14-73.1 5.22l10.2 37.24c41.9-8.58 85.7-5.82 129.7.1l7.8-35.94c-23-4.82-48.9-6.71-74.6-6.62m-88.4 16.28c-10.3 2.62-20.4 5.73-30 9.31c-8.2 3.05-13.3 9.6-19.1 18.13c-5.8 8.52-11.8 19.42-17.9 32.03c-12.3 25.2-25.13 57.1-36.88 88.6c-11.33 30.4-21.58 60.2-29.21 83c6.07-4.8 13.57-7.9 21.58-7.7c6.93-20.4 15.35-44.5 24.5-69c11.63-31.2 24.41-62.8 36.21-87c5.9-12.2 11.6-22.51 16.6-29.78c5-7.31 9.9-11.22 10.4-11.42c9.1-3.37 18.6-6.27 28.4-8.72zm178.2 5.23l-3.9 17.83c11.3 3.98 22 8.81 32 14.49c2.9 1.62 8.5 7.61 14.2 17.02c5.6 9.4 11.7 21.9 17.7 36.4c12.2 28.9 24.4 65.6 35.3 101.5c3.1 10.4 6.2 20.7 9.1 30.7c7.3 1 14.1 4.5 19.5 9.5c.9.8 1.7 1.6 2.5 2.5c-4.3-15.3-8.9-31.5-13.9-47.9c-10.9-36.3-23.3-73.4-35.9-103.3c-6.2-15-12.6-28.1-18.9-38.71c-6.4-10.56-12.5-18.67-20.6-23.33c-11.7-6.64-24.1-12.18-37.1-16.7M318.3 206.6L192 207.7l-.5.1c-30.3 3.2-53.4 30.5-57.7 66c6.1.3 12.1.6 18 .8c3.8-27.8 21.4-46.7 41.5-48.9l123.3-1.1c15.6 2.6 32.3 18.6 36.6 48.9c5.9-.3 11.9-.5 18-.8c-4.9-37.5-26.5-62-52.2-66zm131.9 80.1c-26.5 1.4-51.7 2.8-76 3.9c15.8 61 15.1 122.6 15 183.2c29.1-2.8 59-6.1 90-9.8c.6-.1 2.2-.7 4.5-5.1c2.3-4.3 4.5-11.4 5.9-20.2c2.9-17.6 3.2-41.5.7-65.2c-2.6-23.6-8.1-47-15.7-63.4c-3.8-8.2-8.1-14.6-12.3-18.4c-4.3-3.8-7.9-5.2-12.1-5m-390.9.4c-3.41.1-6.38 1.5-9.92 4.8c-4.05 3.7-8.29 10.1-11.99 18.3c-7.39 16.5-12.67 40.2-15.3 64.2s-2.67 48.4-.36 66.5c1.15 9 2.95 16.5 4.88 21c1.94 4.6 3.57 4.9 2.41 4.7c30.37 5.1 59.95 8.8 89.18 11.4c-5.6-58.2-3.5-119.8 11.9-186.4c-22.1-1-45.11-2.5-69.3-4.4c-.51 0-1.01-.1-1.5-.1m296.5 4.3c-70.4 3-134.8 4.1-207.5 1.1c-15.9 67-17.9 128.3-11.9 187c77.8 5.6 153.6 3.1 234.8-4.1c.1-62.6.8-124.4-15.4-184"
    />
  </svg>
);

const UsersIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    className="w-5 h-5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"
    />
  </svg>
);

const CalendarIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1.5em"
    height="1.5em"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <g fill="none">
      <path
        fill="currentColor"
        fillOpacity=".25"
        fillRule="evenodd"
        d="M7 4.432c0-.155 0-.233-.05-.278c-.052-.045-.128-.035-.28-.015c-1.12.143-1.902.436-2.498 1.033C3 6.343 3 8.229 3 12s0 5.657 1.172 6.828S7.229 20 11 20h2c3.771 0 5.657 0 6.828-1.172S21 15.771 21 12s0-5.657-1.172-6.828c-.596-.597-1.378-.89-2.499-1.033c-.151-.02-.227-.03-.278.015S17 4.277 17 4.432V6.5a1.5 1.5 0 0 1-3 0V4.3c0-.141 0-.212-.044-.255S13.842 4 13.701 4H10.3c-.142 0-.212 0-.256.045C10 4.088 10 4.159 10 4.3v2.2a1.5 1.5 0 1 1-3 0z"
        clipRule="evenodd"
      />
      <path stroke="currentColor" strokeLinecap="round" d="M8.5 2.5v4m7-4v4" />
      <circle cx="7.5" cy="10.5" r=".5" fill="currentColor" />
      <circle cx="10.5" cy="10.5" r=".5" fill="currentColor" />
      <circle cx="13.5" cy="10.5" r=".5" fill="currentColor" />
      <circle cx="16.5" cy="10.5" r=".5" fill="currentColor" />
      <circle cx="7.5" cy="13.5" r=".5" fill="currentColor" />
      <circle cx="10.5" cy="13.5" r=".5" fill="currentColor" />
      <circle cx="13.5" cy="13.5" r=".5" fill="currentColor" />
      <circle cx="16.5" cy="13.5" r=".5" fill="currentColor" />
      <circle cx="7.5" cy="16.5" r=".5" fill="currentColor" />
      <circle cx="10.5" cy="16.5" r=".5" fill="currentColor" />
      <circle cx="13.5" cy="16.5" r=".5" fill="currentColor" />
      <circle cx="16.5" cy="16.5" r=".5" fill="currentColor" />
    </g>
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

// ─── Theme ───────────────────────────────────────────────────────────────────

// نفس ألوان باقات Dashboard
const CARD_THEMES = [
  {
    color: "#7c3aed",
    bg: "rgba(124,58,237,0.08)",
    border: "rgba(124,58,237,0.15)",
  },
  {
    color: "#10b981",
    bg: "rgba(16,185,129,0.08)",
    border: "rgba(16,185,129,0.15)",
  },
  {
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.08)",
    border: "rgba(245,158,11,0.15)",
  },
];

function formatDuration(days) {
  if (days >= 30 && days % 30 === 0) {
    const months = days / 30;
    return months === 1 ? "شهر واحد" : `${months} أشهر`;
  }
  return `${days} يوم`;
}

// ─── Sub-components ──────────────────────────────────────────────────────────

function StatMini({ icon, label, value, accent, showBorder }) {
  return (
    <div
      className={`flex items-center gap-2 sm:gap-3 px-1 sm:px-4 justify-center ${
        showBorder ? "border-r border-[var(--border-color)]" : ""
      }`}
    >
      <div
        style={{
          background: `${accent}15`,
          color: accent,
          border: `1px solid ${accent}25`,
        }}
        className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0"
      >
        <div className="scale-75 sm:scale-100 flex items-center justify-center">
          {icon}
        </div>
      </div>
      <div className="flex flex-col min-w-0">
        <span
          style={{ color: "var(--text-secondary)" }}
          className="text-[10px] sm:text-xs font-bold leading-tight"
        >
          {label}
        </span>
        <span
          style={{ color: "var(--text-primary)" }}
          className="text-sm sm:text-lg font-black leading-tight mt-0.5 sm:mt-1"
        >
          {value}
        </span>
      </div>
    </div>
  );
}

function PackageCard({ pkg, theme, memberCount, index, onEdit, onDelete }) {
  const { isDarkMode, colorTheme, themes } = useTheme();

  const currentTheme = themes?.[colorTheme];
  const accentTextSolidDark =
    currentTheme?.darkVars?.["--accent-text-solid"] || "#ffffff";

  const isWhiteAccent =
    accentTextSolidDark?.toLowerCase().replace("#", "") === "ffffff";

  return (
    <BorderGlow
      edgeSensitivity={30}
      glowColor="270 80 60"
      backgroundColor="var(--bg-card)"
      borderRadius={28}
      glowRadius={40}
      glowIntensity={1}
      coneSpread={25}
      animated={false}
      colors={["#c084fc", "#f472b6", "#38bdf8"]}
      className="stat-card flex flex-col p-3 transition-all duration-300 hover:-translate-y-1"
      style={{
        gap: "12px",
      }}
    >
      {/* Upper Block */}
      <div
        style={{
          background: "var(--accent-violet)", // Solid neutral elevated background
          border: "1px solid var(--border-color)",
          borderRadius: "24px",
          padding: "24px 20px",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
        className="relative overflow-hidden animate-fadeIn"
      >
        <div className="absolute top-0 right-0 -mr-16 -mt-16 p-1">
          <img
            src="https://3mh43jqkxu.ucarecd.net/b6bb6852-3967-438f-bdfa-e0a30cf74d67/-/preview/650x459/"
            alt="new"
            style={
              {
                // filter: isWhiteAccent ? "brightness(0)" : "none",
              }
            }
            className="w-[120%] z-1 opacity-10  dark:opacity-30"
          />
        </div>
        {/* Corner decorative rivets/screws (Solid theme color) */}
        <div
          style={{ background: "var(--bg-card)" }}
          className="absolute top-3.5 left-3.5 w-1.5 h-1.5 rounded-full "
        />
        <div
          style={{ background: "var(--bg-card)" }}
          className="absolute top-3.5 right-3.5 w-1.5 h-1.5 rounded-full "
        />
        <div
          style={{ background: "var(--bg-card)" }}
          className="absolute bottom-3.5 left-3.5 w-1.5 h-1.5 rounded-full "
        />
        <div
          style={{ background: "var(--bg-card)" }}
          className="absolute bottom-3.5 right-3.5 w-1.5 h-1.5 rounded-full "
        />

        {/* 1. Overlapping Badges (Solid theme.color) */}
        <div className="flex items-center -space-x-2.5 rtl:space-x-reverse justify-center mb-4 select-none"></div>

        {/* 2. Package Name */}
        <h3
          style={{ color: "var(--accent-text-solid)" }}
          className="text-[17px] z-10 font-black text-center mb-1 leading-tight line-clamp-1"
        >
          {pkg.name}
        </h3>

        {/* 3. Price Amount */}
        <div className="flex z-10 items-baseline justify-center gap-1 mt-0.5">
          <span className="text-[28px] font-black text-[var(--accent-text-solid)] leading-none tracking-tight">
            {pkg.price.toLocaleString("en-US")}
          </span>
          <span className="text-[12px] text-[var(--accent-text-solid)] font-bold ">
            د.ع
          </span>
        </div>

        {/* 4. Duration as growth indicator */}
        <div
          style={{
            background: "var(--bg-card)", // Solid theme color
            borderRadius: "8px",
            padding: "3px 10px",
            fontSize: "11px",
            fontWeight: "800",
            color: "var(--text-primary)",
          }}
          className="mt-2.5 z-10 flex items-center gap-1 select-none"
        >
          <span>المدة:</span>
          <span>{formatDuration(pkg.durationDays)}</span>
        </div>

        {/* 5. Subscribed Players Count */}
        <div className="text-[11.5px] font-bold z-10 text-[var(--accent-text-solid)] text-center mt-2.5 opacity-80">
          {memberCount} لاعب مشترك حالياً
        </div>
      </div>

      {/* Lower Actions Section */}
      <div className="flex items-center justify-between  pt-3.5 pb-1">
        <button
          onClick={() => onEdit(pkg)}
          className="flex-1 flex items-center justify-center gap-2 text-[var(--text-secondary)] hover:text-[var(--accent-violet-light)] transition-colors cursor-pointer py-1.5 text-[13px] font-extrabold"
          style={{ background: "none", border: "none" }}
        >
          <EditIcon />
          <span>تعديل الباقة</span>
        </button>

        <div
          style={{
            width: "1px",
            height: "16px",
            background: "var(--border-color)",
          }}
        />

        <button
          onClick={() => onDelete(pkg)}
          className="flex-1 flex items-center justify-center gap-2 text-[var(--text-secondary)] hover:text-red-500 transition-colors cursor-pointer py-1.5 text-[13px] font-extrabold"
          style={{ background: "none", border: "none" }}
        >
          <TrashIcon />
          <span>حذف الباقة</span>
        </button>
      </div>
    </BorderGlow>
  );
}

export default function PackagesPage() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [pkgToEdit, setPkgToEdit] = useState(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [pkgToDelete, setPkgToDelete] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        const res = await getPackages();
        if (res.success) {
          setPackages(res.packages);
        } else {
          message.error(res.error || "فشل تحميل الباقات");
        }
      } catch (err) {
        console.error("Packages load error:", err);
        message.error("حدث خطأ في الاتصال بالخادم");
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const memberCounts = useMemo(() => {
    const counts = {};
    packages.forEach((pkg) => {
      counts[pkg.id] = pkg.memberCount ?? 0;
    });
    return counts;
  }, [packages]);

  const totalSubscribers = useMemo(
    () => packages.reduce((sum, pkg) => sum + (pkg.memberCount ?? 0), 0),
    [packages]
  );

  const handleSavePackage = async (data) => {
    setLoading(true);
    try {
      if (pkgToEdit) {
        const res = await updatePackage(pkgToEdit.id, data);
        if (res.success) {
          setPackages((prev) =>
            prev.map((p) => (p.id === pkgToEdit.id ? res.package : p))
          );
          message.success("تم تحديث الباقة بنجاح");
        } else {
          message.error(res.error || "فشل تحديث الباقة");
        }
        setPkgToEdit(null);
      } else {
        const res = await createPackage(data);
        if (res.success) {
          setPackages((prev) => [res.package, ...prev]);
          message.success("تم إضافة الباقة بنجاح");
        } else {
          message.error(res.error || "فشل إضافة الباقة");
        }
      }
    } catch (err) {
      console.error(err);
      message.error("حدث خطأ في الاتصال بالخادم");
    } finally {
      setLoading(false);
    }
  };

  const handleEditClick = (pkg) => {
    setPkgToEdit(pkg);
    setModalOpen(true);
  };

  const handleDeleteClick = (pkg) => {
    setPkgToDelete(pkg);
    setDeleteOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (pkgToDelete) {
      setLoading(true);
      try {
        const res = await deletePackage(pkgToDelete.id);
        if (res.success) {
          setPackages((prev) => prev.filter((p) => p.id !== pkgToDelete.id));
          message.success("تم حذف الباقة بنجاح");
        } else {
          message.error(res.error || "فشل حذف الباقة");
        }
      } catch (err) {
        console.error(err);
        message.error("حدث خطأ في الاتصال بالخادم");
      } finally {
        setPkgToDelete(null);
        setDeleteOpen(false);
        setLoading(false);
      }
    }
  };

  if (loading) {
    return <PackagesLoading />;
  }

  return (
    <div className="flex flex-col gap-7 w-full max-w-7xl mx-auto pb-16">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1
            style={{ color: "var(--text-primary)" }}
            className="text-2xl font-black"
          >
            الاشتراكات
          </h1>
          <p
            style={{ color: "var(--text-secondary)" }}
            className="text-sm mt-0.5"
          >
            إدارة باقات الاشتراك المتوفرة في الصالة
          </p>
        </div>

        <button
          onClick={() => {
            setPkgToEdit(null);
            setModalOpen(true);
          }}
          style={{
            background: "var(--accent-violet)",
            color: "var(--accent-text-solid)",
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
        >
          <PlusIcon />
          إضافة اشتراك
        </button>
      </div>

      {/* Stats row */}
      <BorderGlow
        edgeSensitivity={30}
        glowColor="270 80 60"
        backgroundColor="var(--bg-glass)"
        borderRadius={20}
        glowRadius={40}
        glowIntensity={1}
        coneSpread={25}
        animated={false}
        colors={["#c084fc", "#f472b6", "#38bdf8"]}
        className="w-full"
      >
        <div className="grid grid-cols-3 p-3 sm:p-4 select-none w-full">
          <StatMini
            icon={<PackageIcon />}
            label="إجمالي الباقات"
            value={packages.length}
            accent="#7c3aed"
          />
          <StatMini
            icon={<UsersIcon />}
            label="إجمالي المشتركين"
            value={totalSubscribers}
            accent="#10b981"
            showBorder
          />
          <StatMini
            icon={<CalendarIcon />}
            label="أطول مدة"
            value={
              packages.length
                ? `${Math.max(...packages.map((p) => p.durationDays))} يوم`
                : "—"
            }
            accent="#f59e0b"
            showBorder
          />
        </div>
      </BorderGlow>

      {/* Cards grid */}
      {packages.length === 0 ? (
        <div
          style={{
            background: "var(--bg-glass)",
            border: "1px dashed var(--border-bright)",
            borderRadius: "20px",
          }}
          className="py-16 flex flex-col items-center gap-4"
        >
          <div
            style={{
              background: "var(--avatar-bg)",
              color: "var(--avatar-text)",
              border: "1px solid var(--avatar-border)",
            }}
            className="w-14 h-14 rounded-2xl flex items-center justify-center"
          >
            <PackageIcon />
          </div>
          <p
            style={{ color: "var(--text-muted)" }}
            className="text-sm font-semibold"
          >
            لا توجد باقات اشتراك بعد
          </p>
          <button
            onClick={() => {
              setPkgToEdit(null);
              setModalOpen(true);
            }}
            style={{
              background: "var(--avatar-bg)",
              color: "var(--avatar-text)",
              border: "1px solid var(--avatar-border)",
              padding: "8px 18px",
              borderRadius: "12px",
              fontSize: "13px",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            أضف أول اشتراك
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {packages.map((pkg, i) => (
            <PackageCard
              key={pkg.id}
              pkg={pkg}
              theme={CARD_THEMES[i % CARD_THEMES.length]}
              memberCount={memberCounts[pkg.id] ?? 0}
              index={i}
              onEdit={handleEditClick}
              onDelete={handleDeleteClick}
            />
          ))}
        </div>
      )}

      <AddPackageModal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setPkgToEdit(null);
        }}
        onAdd={handleSavePackage}
        pkgToEdit={pkgToEdit}
      />

      <ConfirmModal
        open={deleteOpen}
        onClose={() => {
          setDeleteOpen(false);
          setPkgToDelete(null);
        }}
        onConfirm={handleDeleteConfirm}
        title="حذف اشتراك"
        description={
          pkgToDelete
            ? `هل أنت متأكد من رغبتك في حذف اشتراك "${pkgToDelete.name}"؟ لا يمكن التراجع عن هذا الإجراء.`
            : ""
        }
      />
    </div>
  );
}
