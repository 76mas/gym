import React from "react";

// ─── Shop Order Details Loading Component ─────────────────────────────────────
export default function ShopOrderDetailsLoading() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-7xl mx-auto pb-16 select-none direction-rtl">
      {/* Breadcrumb & Header */}
      <div className="flex flex-col gap-3">
        <div className="h-4 w-44 skeleton-box mb-2" />
        <div className="flex justify-between items-center gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl skeleton-box" />
            <div className="h-7 w-52 skeleton-box" />
            <div className="h-7 w-20 rounded-md skeleton-box" />
          </div>
          <div className="flex gap-2">
            <div className="h-10 w-24 rounded-lg skeleton-box" />
            <div className="h-10 w-28 rounded-lg skeleton-box" />
          </div>
        </div>
      </div>

      {/* Main Grid: Info Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Customer details (1/3 width) */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          <div 
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border-color)",
              borderRadius: "16px",
            }}
            className="p-5 flex flex-col gap-4"
          >
            <div className="h-5 w-32 skeleton-box mb-1" />
            <div className="flex flex-col gap-2">
              <div className="h-4 w-12 skeleton-box" />
              <div className="h-10 w-full rounded-lg skeleton-box" />
            </div>
            <div className="flex flex-col gap-2">
              <div className="h-4 w-20 skeleton-box" />
              <div className="h-10 w-full rounded-lg skeleton-box" />
            </div>
            <div className="flex flex-col gap-2">
              <div className="h-4 w-12 skeleton-box" />
              <div className="h-16 w-full rounded-lg skeleton-box" />
            </div>
          </div>
        </div>

        {/* Right Column: Order Items list & Summary (2/3 width) */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Items Card */}
          <div 
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border-color)",
              borderRadius: "16px",
              overflow: "hidden",
            }}
            className="p-5 flex flex-col gap-4"
          >
            <div className="h-5 w-24 skeleton-box" />
            
            {/* Table Rows skeleton */}
            <div className="flex flex-col gap-3">
              <div className="grid grid-cols-4 px-4 py-3 rounded-lg" style={{ background: "var(--bg-elevated)" }}>
                <div className="h-4 w-20 skeleton-box opacity-65" />
                <div className="h-4 w-12 skeleton-box opacity-65" />
                <div className="h-4 w-12 skeleton-box opacity-65" />
                <div className="h-4 w-16 skeleton-box opacity-65" />
              </div>
              {[...Array(2)].map((_, i) => (
                <div key={i} className="grid grid-cols-4 px-4 py-3 border-b border-[var(--border-color)] items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-lg skeleton-box flex-shrink-0" />
                    <div className="flex flex-col gap-1">
                      <div className="h-4 w-28 skeleton-box" />
                      <div className="h-3 w-16 rounded-md skeleton-box" />
                    </div>
                  </div>
                  <div className="h-4 w-16 skeleton-box" />
                  <div className="h-4 w-8 skeleton-box" />
                  <div className="h-4 w-20 skeleton-box" />
                </div>
              ))}
            </div>
          </div>

          {/* Summary Card */}
          <div 
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border-color)",
              borderRadius: "16px",
            }}
            className="p-5 flex flex-col gap-4"
          >
            <div className="flex justify-between items-center">
              <div className="h-4 w-24 skeleton-box" />
              <div className="h-4 w-20 skeleton-box" />
            </div>
            <div className="flex justify-between items-center">
              <div className="h-4 w-24 skeleton-box" />
              <div className="h-4 w-20 skeleton-box" />
            </div>
            <div className="border-t border-[var(--border-color)] pt-3 flex justify-between items-center">
              <div className="h-5 w-28 skeleton-box" />
              <div className="h-6 w-32 skeleton-box" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
