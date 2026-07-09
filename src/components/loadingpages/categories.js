import React from "react";

// ─── Category Mobile Card Skeleton ───────────────────────────────────────────
function CategoryCardSkeleton() {
  return (
    <div 
      className="p-4 flex flex-col gap-3"
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border-color)",
        borderRadius: "16px",
      }}
    >
      <div className="flex justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          {/* Avatar Icon */}
          <div className="w-10 h-10 rounded-lg skeleton-box flex-shrink-0" />
          <div className="flex flex-col gap-2">
            {/* Category Name */}
            <div className="h-4 w-24 skeleton-box" />
            {/* Product Count Tag */}
            <div className="h-5 w-16 rounded-md skeleton-box" />
          </div>
        </div>
        {/* Actions Button */}
        <div className="flex gap-2">
          <div className="w-8 h-8 rounded-lg skeleton-box" />
          <div className="w-8 h-8 rounded-lg skeleton-box" />
        </div>
      </div>
    </div>
  );
}

// ─── Main Categories Page Loading Component ──────────────────────────────────
export default function CategoriesLoading() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-7xl mx-auto pb-16 select-none direction-rtl">
      {/* Page Header */}
      <div className="flex items-center justify-between gap-4 flex-wrap mb-2">
        <div className="flex flex-col gap-2">
          <div className="h-7 w-32 skeleton-box" />
          <div className="h-4 w-48 skeleton-box" />
        </div>
        <div className="w-36 h-11 rounded-lg skeleton-box" />
      </div>

      {/* Categories Grid/Table Loading */}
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
          className="grid grid-cols-4 px-4 py-3 rounded-lg"
          style={{ background: "var(--bg-elevated)" }}
        >
          <div className="h-4 w-20 skeleton-box opacity-65" />
          <div className="h-4 w-24 skeleton-box opacity-65" />
          <div className="h-4 w-24 skeleton-box opacity-65" />
          <div className="h-4 w-16 skeleton-box opacity-65" />
        </div>
        {/* Data Rows */}
        {[...Array(5)].map((_, rowIndex) => (
          <div key={rowIndex} className="grid grid-cols-4 px-4 py-3 border-b border-[var(--border-color)] items-center">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg skeleton-box" />
              <div className="h-4 w-24 skeleton-box" />
            </div>
            <div className="h-6 w-16 rounded-md skeleton-box" />
            <div className="h-4 w-20 skeleton-box" />
            <div className="flex gap-2">
              <div className="w-8 h-8 rounded-lg skeleton-box" />
              <div className="w-8 h-8 rounded-lg skeleton-box" />
            </div>
          </div>
        ))}
      </div>

      {/* Mobile View */}
      <div className="flex md:hidden flex-col gap-4">
        <CategoryCardSkeleton />
        <CategoryCardSkeleton />
        <CategoryCardSkeleton />
        <CategoryCardSkeleton />
      </div>
    </div>
  );
}
