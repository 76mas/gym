import React from "react";

// ─── StatMini Skeleton Component ─────────────────────────────────────────────
function StatMiniSkeleton({ className, style }) {
  return (
    <div
      className={`stat-card p-5 flex items-center gap-4 ${className || ""}`}
      style={{
        borderRadius: "20px",
        ...style,
      }}
    >
      <div className="w-11 h-11 rounded-2xl skeleton-box flex-shrink-0" />
      <div className="flex flex-col gap-1.5">
        <div className="h-3 w-16 skeleton-box" />
        <div className="h-6 w-12 skeleton-box" />
      </div>
    </div>
  );
}

// ─── Package Card Skeleton Component ─────────────────────────────────────────
function PackageCardSkeleton() {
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
          <div className="flex items-center gap-2.5 w-full">
            <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-full skeleton-box flex-shrink-0" />
            <div className="h-4.5 w-24 skeleton-box" />
          </div>
          <div className="w-8 h-5 rounded-[6px] skeleton-box flex-shrink-0" />
        </div>

        {/* Price Tag skeleton */}
        <div className="flex flex-col gap-1.5 py-0.5">
          <div className="h-3 w-16 skeleton-box" />
          <div className="h-8 w-28 skeleton-box" />
        </div>

        {/* Detail Rows skeleton */}
        <div className="flex flex-col gap-3.5 pt-3 sm:pt-4 border-t border-[var(--border-color)] mt-auto">
          <div className="flex items-center justify-between">
            <div className="h-3.5 w-14 skeleton-box" />
            <div className="h-4 w-20 skeleton-box" />
          </div>
          <div className="flex items-center justify-between">
            <div className="h-3.5 w-16 skeleton-box" />
            <div className="h-4 w-12 skeleton-box" />
          </div>
        </div>

        {/* Action Buttons skeleton */}
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-2.5 mt-3 sm:mt-4 border-t border-[var(--border-color)] pt-3 sm:pt-4">
          <div className="w-full sm:flex-1 h-9 sm:h-10 rounded-full skeleton-box" />
          <div className="w-full sm:w-16 h-9 sm:h-10 rounded-full skeleton-box" />
        </div>
      </div>
    </div>
  );
}

// ─── Main Packages Loading Component ─────────────────────────────────────────
export default function PackagesLoading() {
  return (
    <div className="flex flex-col gap-7 w-full max-w-7xl mx-auto pb-16 select-none">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex flex-col gap-2">
          <div className="h-7 w-28 skeleton-box" />
          <div className="h-4 w-52 skeleton-box" />
        </div>
        <div className="w-32 h-10 rounded-[14px] skeleton-box" />
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 gap-4">
        <StatMiniSkeleton accent="#7c3aed" />
        <StatMiniSkeleton accent="#10b981" />
        <StatMiniSkeleton
          accent="#f59e0b"
          className="col-span-2"
          style={{
            background: "linear-gradient(135deg, rgba(245, 158, 11, 0.05) 0%, var(--bg-glass) 100%)",
            border: "1px solid rgba(245, 158, 11, 0.15)",
            boxShadow: "0 8px 32px rgba(245, 158, 11, 0.04)",
          }}
        />
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
        <PackageCardSkeleton />
        <PackageCardSkeleton />
        <PackageCardSkeleton />
      </div>
    </div>
  );
}
