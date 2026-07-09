import React from "react";

// ─── Shop Settings Loading Component ─────────────────────────────────────────
export default function ShopSettingsLoading() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-7xl mx-auto pb-16 select-none direction-rtl">
      {/* Page Header */}
      <div className="flex items-center justify-between gap-4 flex-wrap mb-2">
        <div className="flex flex-col gap-2">
          <div className="h-7 w-32 skeleton-box" />
          <div className="h-4 w-60 skeleton-box" />
        </div>
        <div className="w-36 h-11 rounded-lg skeleton-box" />
      </div>

      {/* Tabs Bar Skeleton */}
      <div className="flex gap-2 border-b border-[var(--border-color)] pb-px mb-2 overflow-x-auto no-scroll-bar">
        <div className="h-10 w-36 rounded-t-xl skeleton-box flex-shrink-0" />
        <div className="h-10 w-36 rounded-t-xl skeleton-box flex-shrink-0 opacity-75" />
        <div className="h-10 w-40 rounded-t-xl skeleton-box flex-shrink-0 opacity-60" />
      </div>

      {/* Form Card Skeleton */}
      <div 
        style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border-color)",
          borderRadius: "16px",
        }}
        className="p-6 flex flex-col gap-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Form Item 1 */}
          <div className="flex flex-col gap-2">
            <div className="h-4 w-24 skeleton-box" />
            <div className="h-11 w-full rounded-xl skeleton-box" />
          </div>
          {/* Form Item 2 */}
          <div className="flex flex-col gap-2">
            <div className="h-4 w-28 skeleton-box" />
            <div className="h-11 w-full rounded-xl skeleton-box" />
          </div>
        </div>

        {/* Form Item 3 (Full Width Description) */}
        <div className="flex flex-col gap-2">
          <div className="h-4 w-32 skeleton-box" />
          <div className="h-24 w-full rounded-xl skeleton-box" />
        </div>
      </div>
    </div>
  );
}
