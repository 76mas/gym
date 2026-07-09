import React from "react";

// ─── Order Mobile Card Skeleton ──────────────────────────────────────────────
function OrderCardSkeleton() {
  return (
    <div 
      className="p-4 flex flex-col gap-3"
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border-color)",
        borderRadius: "16px",
      }}
    >
      <div className="flex justify-between items-center">
        {/* Order # */}
        <div className="h-4 w-16 skeleton-box" />
        {/* Price */}
        <div className="h-4 w-20 skeleton-box" />
      </div>
      <div className="flex justify-between items-center">
        {/* Customer Name */}
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full skeleton-box" />
          <div className="h-4 w-24 skeleton-box" />
        </div>
        {/* Status */}
        <div className="h-6 w-20 rounded-md skeleton-box" />
      </div>
      <div className="flex justify-between items-center mt-1">
        {/* Date */}
        <div className="h-3.5 w-24 skeleton-box" />
        {/* Actions */}
        <div className="flex gap-2">
          <div className="w-16 h-7 rounded-md skeleton-box" />
          <div className="w-7 h-7 rounded-md skeleton-box" />
        </div>
      </div>
    </div>
  );
}

// ─── Main Shop Orders Loading Component ──────────────────────────────────────
export default function ShopOrdersLoading() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-7xl mx-auto pb-16 select-none direction-rtl">
      {/* Page Header */}
      <div className="flex items-center justify-between gap-4 flex-wrap mb-2">
        <div className="flex flex-col gap-2">
          <div className="h-7 w-24 skeleton-box" />
          <div className="h-4 w-60 skeleton-box" />
        </div>
        <div className="w-24 h-10 rounded-xl skeleton-box hidden md:block" />
      </div>

      {/* Desktop View */}
      <div 
        style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border-color)",
          borderRadius: "16px",
          overflow: "hidden",
        }}
        className="hidden md:flex flex-col gap-3 p-5"
      >
        {/* Header Row */}
        <div 
          className="grid grid-cols-6 px-4 py-3 rounded-lg"
          style={{ background: "var(--bg-elevated)" }}
        >
          <div className="h-4 w-16 skeleton-box opacity-65" />
          <div className="h-4 w-20 skeleton-box opacity-65" />
          <div className="h-4 w-24 skeleton-box opacity-65" />
          <div className="h-4 w-16 skeleton-box opacity-65" />
          <div className="h-4 w-20 skeleton-box opacity-65" />
          <div className="h-4 w-24 skeleton-box opacity-65" />
        </div>
        {/* Data Rows */}
        {[...Array(5)].map((_, rowIndex) => (
          <div key={rowIndex} className="grid grid-cols-6 px-4 py-3 border-b border-[var(--border-color)] items-center">
            <div className="h-4 w-12 skeleton-box" />
            <div className="h-4 w-24 skeleton-box" />
            <div className="h-4 w-28 skeleton-box" />
            <div className="h-4 w-20 skeleton-box" />
            <div className="h-8 w-28 rounded-md skeleton-box" />
            <div className="flex gap-2">
              <div className="w-16 h-8 rounded-lg skeleton-box" />
              <div className="w-8 h-8 rounded-lg skeleton-box" />
            </div>
          </div>
        ))}
      </div>

      {/* Mobile View */}
      <div className="flex md:hidden flex-col gap-4">
        <OrderCardSkeleton />
        <OrderCardSkeleton />
        <OrderCardSkeleton />
        <OrderCardSkeleton />
      </div>
    </div>
  );
}
