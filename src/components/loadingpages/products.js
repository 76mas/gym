import React from "react";

// ─── Product Mobile Card Skeleton ────────────────────────────────────────────
function ProductCardSkeleton() {
  return (
    <div 
      className="p-3 flex flex-col gap-3"
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border-color)",
        borderRadius: "16px",
      }}
    >
      <div className="flex gap-3">
        {/* Product Image */}
        <div className="w-20 h-20 rounded-xl skeleton-box flex-shrink-0" />

        {/* Product Details */}
        <div className="flex-1 flex flex-col justify-between">
          <div className="flex justify-between items-start gap-4">
            <div className="flex flex-col gap-1.5">
              {/* Product Name */}
              <div className="h-4 w-28 skeleton-box" />
              {/* Category Tag */}
              <div className="h-5 w-16 rounded-md skeleton-box" />
            </div>
            {/* Price */}
            <div className="h-4 w-16 skeleton-box" />
          </div>

          <div className="flex justify-between items-center mt-2">
            {/* Stock & Status Tags */}
            <div className="flex gap-2">
              <div className="h-5 w-14 rounded-md skeleton-box" />
              <div className="h-5. w-16 rounded-md skeleton-box" />
            </div>
            {/* Action Buttons */}
            <div className="flex gap-2">
              <div className="w-7 h-7 rounded-lg skeleton-box" />
              <div className="w-7 h-7 rounded-lg skeleton-box" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Main Products Page Loading Component ─────────────────────────────────────
export default function ProductsLoading() {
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
          <div className="h-4 w-20 skeleton-box opacity-65" />
          <div className="h-4 w-16 skeleton-box opacity-65" />
          <div className="h-4 w-16 skeleton-box opacity-65" />
          <div className="h-4 w-16 skeleton-box opacity-65" />
          <div className="h-4 w-16 skeleton-box opacity-65" />
          <div className="h-4 w-16 skeleton-box opacity-65" />
        </div>
        {/* Data Rows */}
        {[...Array(5)].map((_, rowIndex) => (
          <div key={rowIndex} className="grid grid-cols-6 px-4 py-3 border-b border-[var(--border-color)] items-center">
            {/* Product Column */}
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-lg skeleton-box flex-shrink-0" />
              <div className="flex flex-col gap-1.5">
                <div className="h-4 w-28 skeleton-box" />
                <div className="h-3 w-32 skeleton-box" />
              </div>
            </div>
            {/* Category */}
            <div>
              <div className="h-5 w-16 rounded-md skeleton-box" />
            </div>
            {/* Price */}
            <div className="h-4 w-16 skeleton-box" />
            {/* Stock */}
            <div className="h-4 w-14 skeleton-box" />
            {/* Status */}
            <div>
              <div className="h-5 w-16 rounded-md skeleton-box" />
            </div>
            {/* Actions */}
            <div className="flex gap-2">
              <div className="w-8 h-8 rounded-lg skeleton-box" />
              <div className="w-8 h-8 rounded-lg skeleton-box" />
            </div>
          </div>
        ))}
      </div>

      {/* Mobile View */}
      <div className="flex md:hidden flex-col gap-4">
        <ProductCardSkeleton />
        <ProductCardSkeleton />
        <ProductCardSkeleton />
        <ProductCardSkeleton />
      </div>
    </div>
  );
}
