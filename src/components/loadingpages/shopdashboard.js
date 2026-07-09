import React from "react";

// ─── Stat Card Skeleton ──────────────────────────────────────────────────────
function StatCardSkeleton() {
  return (
    <div 
      className="p-5 flex flex-col gap-4"
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border-color)",
        borderRadius: "16px",
        height: "100%",
      }}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-3 flex-1">
          {/* Title */}
          <div className="h-4 w-24 skeleton-box" />
          {/* Value */}
          <div className="h-8 w-32 skeleton-box mt-1" />
          {/* Subtitle */}
          <div className="h-3 w-20 skeleton-box mt-1" />
        </div>
        {/* Icon */}
        <div className="w-12 h-12 rounded-xl skeleton-box flex-shrink-0" />
      </div>
    </div>
  );
}

// ─── Status Mini Card Skeleton ───────────────────────────────────────────────
function StatusMiniSkeleton() {
  return (
    <div 
      className="flex flex-col items-center justify-center p-4 gap-2"
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border-color)",
        borderRadius: "16px",
      }}
    >
      <div className="w-7 h-7 rounded-full skeleton-box" />
      <div className="h-3 w-16 skeleton-box" />
      <div className="h-6 w-10 skeleton-box" />
    </div>
  );
}

// ─── Main Shop Dashboard Loading Component ───────────────────────────────────
export default function ShopDashboardLoading() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-7xl mx-auto pb-16 select-none direction-rtl">
      {/* Page Header */}
      <div className="flex items-center justify-between gap-4 flex-wrap mb-2">
        <div className="flex flex-col gap-2">
          <div className="h-7 w-36 skeleton-box" />
          <div className="h-4 w-60 skeleton-box" />
        </div>
        <div className="w-24 h-10 rounded-xl skeleton-box hidden md:block" />
      </div>

      {/* Stats Cards Row */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="col-span-1"><StatCardSkeleton /></div>
        <div className="col-span-1"><StatCardSkeleton /></div>
        <div className="col-span-2 lg:col-span-1"><StatCardSkeleton /></div>
      </div>

      {/* Mini Stats Row */}
      <div className="grid grid-cols-3 gap-4">
        <StatusMiniSkeleton />
        <StatusMiniSkeleton />
        <StatusMiniSkeleton />
      </div>

      {/* Recent Orders Section */}
      <div 
        style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border-color)",
          borderRadius: "16px",
          overflow: "hidden",
        }}
        className="p-5 flex flex-col gap-4 mt-2"
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="h-5 w-24 skeleton-box" />
          <div className="h-4 w-16 skeleton-box" />
        </div>

        {/* Table Rows (Desktop) */}
        <div className="hidden md:flex flex-col gap-3">
          {/* Header Row */}
          <div 
            className="grid grid-cols-6 px-4 py-3 rounded-lg"
            style={{ background: "var(--bg-elevated)" }}
          >
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-4 w-16 skeleton-box opacity-65" />
            ))}
          </div>
          {/* Data Rows */}
          {[...Array(4)].map((_, rowIndex) => (
            <div key={rowIndex} className="grid grid-cols-6 px-4 py-3 border-b border-[var(--border-color)]">
              <div className="h-4 w-12 skeleton-box" />
              <div className="h-4 w-24 skeleton-box" />
              <div className="h-4 w-20 skeleton-box" />
              <div className="h-4 w-16 skeleton-box" />
              <div className="h-6 w-20 rounded-full skeleton-box" />
              <div className="h-8 w-8 rounded-lg skeleton-box" />
            </div>
          ))}
        </div>

        {/* Mobile Cards (Mobile only) */}
        <div className="flex md:hidden flex-col gap-4">
          {[...Array(3)].map((_, i) => (
            <div 
              key={i} 
              className="p-4 flex flex-col gap-3"
              style={{
                background: "var(--bg-primary)",
                borderRadius: "12px",
                border: "1px solid var(--border-color)",
              }}
            >
              <div className="flex justify-between items-center">
                <div className="h-4 w-16 skeleton-box" />
                <div className="h-4 w-20 skeleton-box" />
              </div>
              <div className="flex justify-between items-center">
                <div className="h-4 w-24 skeleton-box" />
                <div className="h-5 w-16 rounded-full skeleton-box" />
              </div>
              <div className="flex justify-between items-center">
                <div className="h-3 w-28 skeleton-box" />
                <div className="h-7 w-12 rounded-lg skeleton-box" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
