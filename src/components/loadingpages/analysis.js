import React from "react";

// ─── Stat Card Skeleton Component ────────────────────────────────────────────
function StatCardSkeleton() {
  return (
    <div className="stat-card p-5 flex flex-col justify-between min-h-[140px]">
      <div className="flex justify-between items-start">
        <div className="h-3.5 w-32 skeleton-box" />
        <div className="w-10 h-10 rounded-xl skeleton-box flex-shrink-0" />
      </div>
      <div className="mt-4 flex flex-col gap-2">
        <div className="h-6.5 w-28 skeleton-box" />
        <div className="h-3 w-36 skeleton-box" />
      </div>
    </div>
  );
}

// ─── Bar Chart Skeleton (Vertical Columns Chart) ─────────────────────────────
function BarChartSkeleton({ isWide = false }) {
  const heights = isWide
    ? ["55%", "82%", "45%", "95%", "68%", "88%"]
    : ["65%", "40%", "85%", "55%", "70%", "90%", "45%", "80%", "60%", "95%", "50%", "75%"];

  return (
    <div className="w-full flex-1 flex flex-col justify-end min-h-[240px] pt-4 pb-1 relative">
      {/* Background dashed grid lines */}
      <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-30 py-4">
        <div className="w-full h-[1px] bg-[var(--border-color)] border-dashed border-b" />
        <div className="w-full h-[1px] bg-[var(--border-color)] border-dashed border-b" />
        <div className="w-full h-[1px] bg-[var(--border-color)] border-dashed border-b" />
        <div className="w-full h-[1px] bg-[var(--border-color)] border-dashed border-b" />
      </div>

      {/* Vertical Columns / Bars */}
      <div className={`flex items-end justify-between ${isWide ? "gap-4 sm:gap-6 px-4" : "gap-3.5 px-2"} h-[190px] z-10 w-full`}>
        {heights.map((h, idx) => (
          <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
            <div
              style={{ height: h }}
              className={`w-full ${isWide ? "max-w-[76px] rounded-t-2xl" : "max-w-[28px] rounded-t-xl"} skeleton-box`}
            />
            <div className={`h-2.5 ${isWide ? "w-14" : "w-6"} rounded skeleton-box`} />
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Doughnut Chart Skeleton ──────────────────────────────────────────────────
function DoughnutChartSkeleton() {
  return (
    <div className="flex-1 min-h-[240px] flex flex-col items-center justify-center gap-5 py-2">
      {/* Doughnut ring */}
      <div className="relative w-40 h-40 rounded-full border-[14px] border-[var(--border-color)] flex items-center justify-center p-2">
        <div className="w-full h-full rounded-full border-[12px] border-[var(--bg-elevated)] flex items-center justify-center">
          <div className="flex flex-col items-center gap-1.5">
            <div className="h-4 w-12 skeleton-box" />
            <div className="h-3 w-16 skeleton-box" />
          </div>
        </div>
      </div>

      {/* Doughnut legend */}
      <div className="flex items-center gap-4 flex-wrap justify-center">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full skeleton-box" />
          <div className="h-3 w-14 skeleton-box" />
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full skeleton-box" />
          <div className="h-3 w-14 skeleton-box" />
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full skeleton-box" />
          <div className="h-3 w-14 skeleton-box" />
        </div>
      </div>
    </div>
  );
}

// ─── Main Analysis Loading Component ─────────────────────────────────────────
export default function AnalysisLoading() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-7xl mx-auto pb-16 select-none">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[var(--border-color)] pb-6">
        <div className="flex flex-col gap-2">
          <div className="h-8 w-44 skeleton-box" />
          <div className="h-4.5 w-72 skeleton-box" />
        </div>
        <div className="w-44 h-10.5 rounded-xl skeleton-box" />
      </div>

      {/* Stats Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCardSkeleton />
        <StatCardSkeleton />
        <StatCardSkeleton />
        <StatCardSkeleton />
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Growth Bar Chart skeleton */}
        <div className="lg:col-span-2 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-5 flex flex-col justify-between min-h-[340px]">
          <div className="mb-2 flex flex-col gap-2">
            <div className="h-5 w-48 skeleton-box" />
            <div className="h-3 w-36 skeleton-box" />
          </div>
          <BarChartSkeleton isWide={true} />
        </div>

        {/* Member Status Doughnut skeleton */}
        <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-5 flex flex-col justify-between min-h-[340px]">
          <div className="mb-2 flex flex-col gap-2">
            <div className="h-5 w-32 skeleton-box" />
            <div className="h-3 w-44 skeleton-box" />
          </div>
          <DoughnutChartSkeleton />
        </div>
      </div>

      {/* Secondary Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* New Members Line Chart skeleton */}
        <div className="lg:col-span-2 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-5 flex flex-col justify-between min-h-[340px]">
          <div className="mb-2 flex flex-col gap-2">
            <div className="h-5 w-48 skeleton-box" />
            <div className="h-3 w-36 skeleton-box" />
          </div>
          <BarChartSkeleton />
        </div>

        {/* Popular Packages list skeleton */}
        <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-5 flex flex-col justify-between min-h-[340px]">
          <div className="mb-4 flex flex-col gap-2">
            <div className="h-5 w-36 skeleton-box" />
            <div className="h-3 w-40 skeleton-box" />
          </div>
          <div className="flex-1 flex flex-col gap-4.5 justify-center">
            {[...Array(4)].map((_, idx) => (
              <div key={idx} className="flex flex-col gap-2.5 w-full">
                <div className="flex justify-between items-center">
                  <div className="h-3.5 w-20 skeleton-box" />
                  <div className="h-3.5 w-24 skeleton-box" />
                </div>
                <div className="w-full bg-[var(--bg-primary)] h-2.5 rounded-full skeleton-box" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tables Row Skeletons */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Table 1: Transactions Skeleton */}
        <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-5 flex flex-col">
          <div className="mb-4 flex flex-col gap-2">
            <div className="h-5 w-36 skeleton-box" />
            <div className="h-3.5 w-52 skeleton-box" />
          </div>

          <div className="w-full overflow-x-auto">
            <table className="w-full text-right text-xs animate-pulse">
              <thead>
                <tr className="border-b border-[var(--border-color)] pb-3">
                  <th className="pb-3 pt-1"><div className="h-3.5 w-16 skeleton-box" /></th>
                  <th className="pb-3 pt-1"><div className="h-3.5 w-16 skeleton-box" /></th>
                  <th className="pb-3 pt-1"><div className="h-3.5 w-16 skeleton-box" /></th>
                  <th className="pb-3 pt-1"><div className="h-3.5 w-16 skeleton-box" /></th>
                  <th className="pb-3 pt-1"><div className="h-3.5 w-16 skeleton-box" /></th>
                  <th className="pb-3 pt-1"><div className="h-3.5 w-16 skeleton-box" /></th>
                </tr>
              </thead>
              <tbody>
                {[...Array(6)].map((_, idx) => (
                  <tr key={idx} className="border-b border-[var(--border-color)]">
                    <td className="py-4"><div className="h-4 w-24 skeleton-box" /></td>
                    <td className="py-4"><div className="h-3.5 w-20 skeleton-box" /></td>
                    <td className="py-4"><div className="h-4 w-16 skeleton-box" /></td>
                    <td className="py-4"><div className="h-3.5 w-16 skeleton-box" /></td>
                    <td className="py-4"><div className="h-3.5 w-16 skeleton-box" /></td>
                    <td className="py-4"><div className="h-3.5 w-24 skeleton-box" /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Table 2: Top Renewing Members Skeleton */}
        <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-5 flex flex-col">
          <div className="mb-4 flex flex-col gap-2">
            <div className="h-5 w-44 skeleton-box" />
            <div className="h-3.5 w-60 skeleton-box" />
          </div>

          <div className="w-full overflow-x-auto">
            <table className="w-full text-right text-xs animate-pulse">
              <thead>
                <tr className="border-b border-[var(--border-color)] pb-3">
                  <th className="pb-3 pt-1"><div className="h-3.5 w-8 skeleton-box" /></th>
                  <th className="pb-3 pt-1"><div className="h-3.5 w-16 skeleton-box" /></th>
                  <th className="pb-3 pt-1"><div className="h-3.5 w-16 skeleton-box" /></th>
                  <th className="pb-3 pt-1"><div className="h-3.5 w-16 skeleton-box" /></th>
                  <th className="pb-3 pt-1"><div className="h-3.5 w-16 skeleton-box" /></th>
                  <th className="pb-3 pt-1"><div className="h-3.5 w-10 skeleton-box" /></th>
                </tr>
              </thead>
              <tbody>
                {[...Array(6)].map((_, idx) => (
                  <tr key={idx} className="border-b border-[var(--border-color)]">
                    <td className="py-4"><div className="h-4 w-6 skeleton-box" /></td>
                    <td className="py-4">
                      <div className="flex flex-col gap-1">
                        <div className="h-4 w-24 skeleton-box" />
                        <div className="h-3 w-16 skeleton-box" />
                      </div>
                    </td>
                    <td className="py-4"><div className="h-3.5 w-20 skeleton-box" /></td>
                    <td className="py-4"><div className="h-4 w-12 skeleton-box" /></td>
                    <td className="py-4"><div className="h-4 w-16 skeleton-box" /></td>
                    <td className="py-4"><div className="h-3.5 w-12 skeleton-box" /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
