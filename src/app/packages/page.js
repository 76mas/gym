"use client";

import { useState, useMemo, useEffect } from "react";
import AddPackageModal from "./modal";
import ConfirmModal from "@/components/ConfirmModal";
import { message } from "antd";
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
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    className="w-5 h-5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M20.25 7.5l-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z"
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
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    className="w-4 h-4"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5"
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

function StatMini({ icon, label, value, accent, className, style }) {
  return (
    <div
      className={`stat-card p-5 flex items-center gap-4 ${className || ""}`}
      style={{
        borderColor: `${accent}22`,
        ...style,
      }}
    >
      <div
        style={{
          background: `${accent}15`,
          color: accent,
          border: `1px solid ${accent}25`,
        }}
        className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0"
      >
        {icon}
      </div>
      <div>
        <p
          style={{ color: "var(--text-secondary)" }}
          className="text-[12px] font-semibold mb-0.5"
        >
          {label}
        </p>
        <p style={{ color: "var(--text-primary)" }} className="text-2xl font-black">
          {value}
        </p>
      </div>
    </div>
  );
}

function PackageCard({ pkg, theme, memberCount, index, onEdit, onDelete }) {
  return (
    <div
      className="stat-card flex flex-col"
      style={{
        borderRadius: "24px",
        background: "var(--bg-card)",
        border: "1px solid var(--border-color)",
        boxShadow: "var(--shadow-main)",
      }}
    >
      <div className="p-4 sm:p-6 flex flex-col gap-4 sm:gap-5 flex-1">
        {/* Header */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div
              style={{
                background: "var(--avatar-bg)",
                border: "1px solid var(--avatar-border)",
                color: "var(--avatar-text)",
              }}
              className="w-9 h-9 sm:w-12 sm:h-12 rounded-full flex items-center justify-center flex-shrink-0"
            >
              <PackageIcon />
            </div>
            <div>
              <h3
                style={{ color: "var(--text-primary)" }}
                className="text-[14px] sm:text-[17px] font-black leading-tight line-clamp-1"
              >
                {pkg.name}
              </h3>
            </div>
          </div>

          <span
            style={{
              background: "var(--bg-glass)",
              border: "1px solid var(--border-color)",
              color: "var(--text-muted)",
              fontSize: "10px",
              fontWeight: 700,
              padding: "3px 8px",
              borderRadius: "6px",
            }}
            className="sm:px-2.5 sm:py-1 sm:text-[11px] sm:rounded-lg"
          >
            #{index + 1}
          </span>
        </div>

        {/* Large Prominent Price Tag at the Top */}
        <div className="flex flex-col gap-0.5 py-0.5">
          <span className="text-[9.5px] sm:text-[11px] font-bold text-[var(--text-muted)] uppercase tracking-wider">سعر الاشتراك</span>
          <div className="flex items-baseline gap-1">
            <span className="text-[22px] sm:text-[32px] font-black text-[var(--text-primary)] leading-none">
              {pkg.price.toLocaleString("ar-IQ")}
            </span>
            <span className="text-[11px] sm:text-[14px] font-bold text-[var(--text-secondary)]">د.ع</span>
          </div>
        </div>

        {/* Detail Rows (Duration and Members count) */}
        <div className="flex flex-col gap-2.5 sm:gap-3.5 pt-3 sm:pt-4 border-t border-[var(--border-color)] mt-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-[var(--text-secondary)]">
              <CalendarIcon />
              <span className="text-[11px] sm:text-[13px] font-bold">المدة</span>
            </div>
            <span className="text-[11.5px] sm:text-[13.5px] font-black text-[var(--text-primary)]">
              {formatDuration(pkg.durationDays)} <span className="hidden sm:inline">({pkg.durationDays} يوم)</span>
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-[var(--text-secondary)]">
              <UsersIcon />
              <span className="text-[11px] sm:text-[13px] font-bold">المشتركون</span>
            </div>
            <span className="text-[11.5px] sm:text-[13.5px] font-black text-[var(--text-primary)]">
              {memberCount} لاعب
            </span>
          </div>
        </div>

        {/* Actions buttons inside the card */}
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-2.5 mt-3 sm:mt-4 border-t border-[var(--border-color)] pt-3 sm:pt-4">
          <button
            onClick={() => onEdit(pkg)}
            style={{
              background: "transparent",
              border: "1px solid var(--accent-violet)",
              color: "var(--accent-violet)",
              boxShadow: "0 0 14px rgba(124, 58, 237, 0.12)",
            }}
            className="w-full sm:flex-1 py-2 sm:py-2.5 rounded-full text-[11.5px] sm:text-[13px] font-extrabold cursor-pointer hover:bg-[var(--accent-violet)] hover:text-white transition-all active:scale-[0.98] text-center"
          >
            تعديل الباقة
          </button>
          
          <button
            onClick={() => onDelete(pkg)}
            style={{
              background: "transparent",
              border: "1px solid rgba(239, 68, 68, 0.25)",
              color: "#f87171",
            }}
            className="w-full sm:w-auto sm:px-5 py-2 sm:py-2.5 rounded-full text-[11.5px] sm:text-[13px] font-bold cursor-pointer hover:bg-red-500 hover:text-white transition-all active:scale-[0.98] text-center"
          >
            حذف
          </button>
        </div>
      </div>
    </div>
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
    [packages],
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
    return (
      <div className="flex flex-col gap-6 w-full max-w-7xl mx-auto pb-16 justify-center items-center min-h-[60vh] select-none">
        <div className="relative flex flex-col items-center">
          <div className="w-16 h-16 rounded-full border-4 border-[var(--accent-violet)] border-t-transparent animate-spin mb-4" />
          <p style={{ color: "var(--text-secondary)" }} className="text-[16px] font-bold animate-pulse text-center">
            جاري تحميل الباقات...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-7 w-full max-w-7xl mx-auto pb-16">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 style={{ color: "var(--text-primary)" }} className="text-2xl font-black">
            الاشتراكات
          </h1>
          <p style={{ color: "var(--text-secondary)" }} className="text-sm mt-0.5">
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
            color: "white",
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
      <div className="grid grid-cols-2 gap-4">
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
          className="col-span-2"
          style={{
            background: "linear-gradient(135deg, rgba(245, 158, 11, 0.12) 0%, var(--bg-glass) 100%)",
            border: "1px solid rgba(245, 158, 11, 0.3)",
            boxShadow: "0 8px 32px rgba(245, 158, 11, 0.08)",
          }}
        />
      </div>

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
          <p style={{ color: "var(--text-muted)" }} className="text-sm font-semibold">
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
        <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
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
        description={pkgToDelete ? `هل أنت متأكد من رغبتك في حذف اشتراك "${pkgToDelete.name}"؟ لا يمكن التراجع عن هذا الإجراء.` : ""}
      />
    </div>
  );
}
