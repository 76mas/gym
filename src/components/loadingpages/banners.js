import React from "react";

// ─── Banner Card Skeleton ───────────────────────────────────────────────────
function BannerCardSkeleton() {
  return (
    <div 
      className="p-6 flex flex-col gap-6"
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border-color)",
        borderRadius: "16px",
      }}
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Left: Icon + Title */}
        <div className="md:col-span-3 flex flex-col gap-3">
          <div className="w-14 h-14 rounded-xl skeleton-box mb-1" />
          <div className="h-5 w-32 skeleton-box" />
          <div className="h-3 w-48 skeleton-box" />
        </div>

        {/* Middle: Selector + Tags */}
        <div className="md:col-span-7 flex flex-col gap-3">
          <div className="h-10 w-full rounded-xl skeleton-box" />
          <div className="flex gap-2 flex-wrap mt-1">
            <div className="h-6 w-16 rounded-lg skeleton-box" />
            <div className="h-6 w-24 rounded-lg skeleton-box" />
            <div className="h-6 w-20 rounded-lg skeleton-box" />
          </div>
        </div>

        {/* Right: Save Button */}
        <div className="md:col-span-2 flex justify-end">
          <div className="h-10 w-full md:w-32 rounded-lg skeleton-box" />
        </div>
      </div>
    </div>
  );
}

// ─── Main Banners Page Loading Component ─────────────────────────────────────
export default function BannersLoading() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-7xl mx-auto pb-16 select-none direction-rtl">
      {/* Page Header */}
      <div className="flex items-center justify-between gap-4 flex-wrap mb-2">
        <div className="flex flex-col gap-2">
          <div className="h-7 w-52 skeleton-box" />
          <div className="h-4 w-72 skeleton-box" />
        </div>
        <div className="w-24 h-10 rounded-xl skeleton-box hidden md:block" />
      </div>

      {/* Banner Cards List */}
      <div className="flex flex-col gap-6">
        <BannerCardSkeleton />
        <BannerCardSkeleton />
      </div>
    </div>
  );
}
