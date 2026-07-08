import React from "react";

// ─── Alert Card Skeleton row ─────────────────────────────────────────────────
function AlertRowSkeleton() {
  return (
    <div
      style={{
        background: "var(--bg-glass-bright)",
        border: "1px solid var(--border-color)",
        borderRadius: "14px",
        padding: "10px 12px",
      }}
      className="flex items-center justify-between gap-2"
    >
      <div className="flex items-center gap-2.5 min-w-0 flex-1">
        <div className="w-9 h-9 rounded-[10px] skeleton-box flex-shrink-0" />
        <div className="flex flex-col gap-1.5 min-w-0 flex-1">
          <div className="h-3.5 w-24 skeleton-box" />
          <div className="h-3 w-16 skeleton-box" />
        </div>
      </div>
      <div className="flex items-center gap-2 flex-shrink-0">
        <div className="h-5.5 w-16 rounded-[8px] skeleton-box" />
        <div className="w-7 h-7 rounded-[8px] skeleton-box" />
      </div>
    </div>
  );
}

// ─── Alert Card Container Skeleton ───────────────────────────────────────────
function AlertCardSkeleton() {
  return (
    <div
      style={{
        background: "var(--bg-glass)",
        border: "1px solid var(--border-color)",
        borderRadius: "24px",
        boxShadow: "var(--shadow-main)",
      }}
      className="h-[320px] flex flex-col overflow-hidden"
    >
      {/* Header */}
      <div
        style={{
          borderBottom: "1px solid var(--border-color)",
          padding: "16px 20px",
        }}
        className="flex items-center gap-3"
      >
        <div className="w-9 h-9 rounded-[10px] skeleton-box flex-shrink-0" />
        <div className="flex flex-col gap-1.5">
          <div className="h-4 w-32 skeleton-box" />
          <div className="h-3 w-40 skeleton-box" />
        </div>
      </div>
      {/* List */}
      <div className="p-4 flex flex-col gap-2 overflow-y-auto flex-1">
        <AlertRowSkeleton />
        <AlertRowSkeleton />
        <AlertRowSkeleton />
      </div>
    </div>
  );
}

// ─── Main Members Loading Component ──────────────────────────────────────────
export default function MembersLoading() {
  return (
    <div className="flex flex-col gap-7 w-full max-w-7xl mx-auto pb-16 select-none">
      {/* ── Page Header Skeleton ─────────────────────────────────────────── */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex flex-col gap-2">
          <div className="h-7 w-32 skeleton-box" />
          <div className="h-4 w-52 skeleton-box" />
        </div>
        <div className="w-36 h-10 rounded-[14px] skeleton-box" />
      </div>

      {/* ── Alert Cards Row Skeleton ─────────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <AlertCardSkeleton />
        <AlertCardSkeleton />
      </div>

      {/* ── Filters Row Skeleton ─────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row gap-3 w-full items-stretch">
        <div className="h-11 flex-1 w-full rounded-[14px] skeleton-box" />
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="h-11 flex-1 sm:flex-initial sm:w-[170px] rounded-[14px] skeleton-box" />
          <div className="h-11 flex-1 sm:flex-initial sm:w-[100px] rounded-[14px] skeleton-box" />
        </div>
      </div>

      {/* ── Members Table Skeleton (Desktop Only) ────────────────────────── */}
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
              }}
            >
              {col}
            </span>
          ))}
        </div>

        {/* Table rows */}
        <div className="divide-y divide-[rgba(139,92,246,0.06)]">
          {[...Array(6)].map((_, idx) => (
            <div
              key={idx}
              style={{
                display: "grid",
                gridTemplateColumns: "2.3fr 1.5fr 1.2fr 1.1fr 1fr 150px",
                padding: "14px 20px",
                gap: "8px",
                alignItems: "center",
              }}
            >
              {/* Name */}
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-[10px] skeleton-box flex-shrink-0" />
                <div className="flex flex-col gap-2 min-w-0 flex-1">
                  <div className="h-4.5 w-32 skeleton-box" />
                  <div className="h-3.5 w-20 skeleton-box" />
                </div>
              </div>

              {/* Package */}
              <div>
                <div className="h-4 w-28 skeleton-box" />
              </div>

              {/* End date */}
              <div>
                <div className="h-4 w-24 skeleton-box" />
              </div>

              {/* Days left */}
              <div>
                <div className="h-5.5 w-16 rounded-[8px] skeleton-box" />
              </div>

              {/* Status */}
              <div>
                <div className="h-6 w-14 rounded-[8px] skeleton-box" />
              </div>

              {/* Actions */}
              <div className="flex items-center gap-1.5">
                <div className="w-8 h-8 rounded-[9px] skeleton-box" />
                <div className="w-8 h-8 rounded-[9px] skeleton-box" />
                <div className="w-8 h-8 rounded-[9px] skeleton-box" />
                <div className="w-8 h-8 rounded-[9px] skeleton-box" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Members Cards Skeleton (Mobile Only) ────────────────────────── */}
      <div className="flex flex-col gap-4 md:hidden">
        {[...Array(6)].map((_, idx) => (
          <div
            key={idx}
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
              <div className="flex items-center gap-3 w-full">
                <div className="w-9 h-9 rounded-[10px] skeleton-box flex-shrink-0" />
                <div className="flex flex-col gap-2 min-w-0 flex-1">
                  <div className="h-4 w-28 skeleton-box" />
                  <div className="h-3.5 w-20 skeleton-box" />
                </div>
              </div>
              {/* Status Pill */}
              <div className="h-6 w-14 rounded-[8px] skeleton-box flex-shrink-0" />
            </div>

            {/* Divider */}
            <div style={{ height: "1px", background: "var(--border-color)" }} />

            {/* Middle: Package & Expiration info */}
            <div className="grid grid-cols-2 gap-3 text-right">
              <div>
                <div className="h-3 w-20 skeleton-box mb-1.5" />
                <div className="h-4 w-24 skeleton-box" />
              </div>
              <div>
                <div className="h-3 w-20 skeleton-box mb-1.5" />
                <div className="h-4 w-24 skeleton-box" />
              </div>
            </div>

            {/* Row for Days Left Badge */}
            <div className="flex items-center justify-between mt-0.5">
              <div className="h-3.5 w-16 skeleton-box" />
              <div className="h-5.5 w-16 rounded-[8px] skeleton-box" />
            </div>

            {/* Divider for Actions */}
            <div style={{ height: "1px", background: "var(--border-color)" }} />

            {/* Bottom: Action Buttons */}
            <div className="flex items-center gap-2 mt-1">
              <div className="h-[34px] rounded-[12px] skeleton-box flex-1" />
              <div className="h-[34px] rounded-[12px] skeleton-box flex-1" />
              <div className="h-[34px] rounded-[12px] skeleton-box flex-1" />
              <div className="h-[34px] rounded-[12px] skeleton-box w-10 flex-shrink-0" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
