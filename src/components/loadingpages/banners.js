import React from "react";

// ─── Banner Card Skeleton ───────────────────────────────────────────────────
function BannerCardSkeleton() {
  return (
    <div 
      className="p-6 flex flex-col gap-6"
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border-color)",
        borderRadius: "20px",
        boxShadow: "var(--shadow-main)",
      }}
    >
      {/* Header Skeleton: Icon/Image + Title & Description */}
      <div className="flex items-start gap-4">
        <div className="w-16 h-16 rounded-xl skeleton-box flex-shrink-0" />
        <div className="flex-1 flex flex-col gap-2">
          <div className="h-5 w-40 skeleton-box" />
          <div className="h-3.5 w-56 skeleton-box" />
        </div>
      </div>

      {/* Body Skeleton: Input and Preview Tags container */}
      <div className="flex flex-col gap-3">
        <div className="h-4 w-28 skeleton-box" />
        <div className="h-10 w-full rounded-xl skeleton-box" />
        {/* Selected tag container placeholder */}
        <div 
          className="p-3 rounded-2xl border flex gap-2 flex-wrap" 
          style={{ 
            borderColor: "var(--border-color)", 
            background: "rgba(99, 102, 241, 0.01)" 
          }}
        >
          <div className="h-6 w-16 rounded-lg skeleton-box" />
          <div className="h-6 w-24 rounded-lg skeleton-box" />
        </div>
      </div>

      <div className="border-t border-[var(--border-color)] my-1" />

      {/* Footer Skeleton: Save Button */}
      <div className="flex justify-end">
        <div className="h-10 w-32 rounded-xl skeleton-box" />
      </div>
    </div>
  );
}

// ─── Main Banners Page Loading Component ─────────────────────────────────────
export default function BannersLoading() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-7xl mx-auto pb-16 select-none direction-rtl">
      {/* Page Header */}
      <div className="mb-4">
        <div className="flex flex-col gap-2">
          <div className="h-7 w-60 skeleton-box" />
          <div className="h-4 w-80 skeleton-box" />
        </div>
      </div>

      {/* Banner Cards Grid (2-column on desktop) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <BannerCardSkeleton />
        <BannerCardSkeleton />
      </div>
    </div>
  );
}
