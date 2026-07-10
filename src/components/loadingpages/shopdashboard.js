import React from "react";

// ─── Unified Hero Card Skeleton ───────────────────────────────────────────────
function ShopHeroSkeleton() {
  return (
    <div
      className="relative overflow-hidden rounded-3xl p-8 md:p-10 mb-8 flex flex-col lg:flex-row items-stretch justify-between gap-8 border"
      style={{
        background: "var(--bg-card)",
        borderColor: "var(--border-color)",
        boxShadow: "var(--hero-shadow)",
      }}
    >
      {/* Right Side: Welcome info & Badges skeleton */}
      <div className="flex-1 flex flex-col justify-between py-2 text-right">
        <div>
          {/* Tag */}
          <div className="h-4 w-32 skeleton-box mb-3 rounded-md" />
          {/* Title */}
          <div className="h-10 w-64 md:w-80 skeleton-box mb-4 rounded-lg" />
          {/* Description */}
          <div className="flex flex-col gap-2">
            <div className="h-4 w-full max-w-md skeleton-box rounded-md" />
            <div className="h-4 w-3/4 max-w-sm skeleton-box rounded-md" />
          </div>
        </div>

        {/* Badges row skeleton */}
        <div className="mt-8 flex flex-wrap gap-3">
          <div className="h-8 w-28 rounded-xl skeleton-box" />
          <div className="h-8 w-28 rounded-xl skeleton-box" />
          <div className="h-8 w-28 rounded-xl skeleton-box" />
        </div>
      </div>

      {/* Left Side: Modern glass stats column skeleton */}
      <div className="flex items-center lg:w-[400px] w-full flex-shrink-0 text-right">
        <div
          className="w-full grid grid-cols-1 md:grid-cols-3 lg:grid-cols-1 gap-4 p-5 rounded-2xl border"
          style={{
            background: "rgba(255, 255, 255, 0.02)",
            borderColor: "var(--border-color)",
          }}
        >
          {[...Array(3)].map((_, i) => (
            <React.Fragment key={i}>
              <div className="flex items-center gap-4 p-3">
                {/* Icon box */}
                <div className="w-10 h-10 rounded-xl skeleton-box flex-shrink-0" />
                {/* Text lines */}
                <div className="flex-1 flex flex-col gap-2">
                  <div className="h-3 w-20 skeleton-box rounded-md" />
                  <div className="h-5 w-28 skeleton-box rounded-md" />
                </div>
              </div>
              {i < 2 && <div className="hidden lg:block h-[1px] w-full" style={{ background: "var(--border-color)", opacity: 0.5 }} />}
            </React.Fragment>
          ))}
        </div>
      </div>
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

      {/* Unified Hero Card Skeleton */}
      <ShopHeroSkeleton />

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
