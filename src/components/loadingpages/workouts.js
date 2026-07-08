import React from "react";

// ─── Workout Plan Card Skeleton ──────────────────────────────────────────────
function WorkoutPlanCardSkeleton() {
  return (
    <div
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border-color)",
        borderRadius: "22px",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "14px",
      }}
    >
      {/* Member & Header */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-[12px] skeleton-box flex-shrink-0" />
          <div className="flex flex-col gap-2">
            <div className="h-4 w-28 skeleton-box" />
            <div className="h-3 w-40 skeleton-box" />
          </div>
        </div>
        <div className="w-20 h-6.5 rounded-[8px] skeleton-box flex-shrink-0" />
      </div>

      {/* Title & Notes */}
      <div className="flex flex-col gap-2">
        <div className="h-4.5 w-48 skeleton-box" />
        <div className="h-3.5 w-full skeleton-box" />
        <div className="h-3.5 w-3/4 skeleton-box" />
      </div>

      {/* Training Days Quick Summary */}
      <div
        style={{
          background: "var(--bg-elevated)",
          border: "1px solid var(--border-color)",
          borderRadius: "14px",
          padding: "10px 14px",
          display: "flex",
          flexDirection: "column",
          gap: "8px",
        }}
      >
        <div className="flex justify-between items-center">
          <div className="h-3.5 w-16 skeleton-box" />
          <div className="h-3.5 w-12 skeleton-box" />
        </div>
        <div className="flex justify-between items-center">
          <div className="h-3.5 w-14 skeleton-box" />
          <div className="h-3.5 w-12 skeleton-box" />
        </div>
        <div className="h-3 w-24 skeleton-box mx-auto mt-0.5" />
      </div>

      {/* Actions Footer */}
      <div
        style={{ borderTop: "1px solid var(--border-color)", paddingTop: "14px" }}
        className="flex items-center justify-between mt-1"
      >
        <div className="h-3.5 w-28 skeleton-box" />
        <div className="flex gap-2">
          <div className="w-[84px] h-[28px] rounded-[10px] skeleton-box" />
          <div className="w-[62px] h-[28px] rounded-[10px] skeleton-box" />
          <div className="w-[32px] h-[28px] rounded-[10px] skeleton-box" />
        </div>
      </div>
    </div>
  );
}

// ─── Main Workouts Loading Component ──────────────────────────────────────────
export default function WorkoutsLoading() {
  return (
    <div className="w-full max-w-7xl mx-auto pb-16 select-none">
      <div className="flex flex-col gap-7">
        {/* Page Header */}
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex flex-col gap-2">
            <div className="h-7 w-48 skeleton-box" />
            <div className="h-4 w-72 skeleton-box" />
          </div>
          <div className="w-36 h-10 rounded-[14px] skeleton-box" />
        </div>

        {/* Filters Row */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="h-11 flex-1 w-full rounded-[14px] skeleton-box" />
        </div>

        {/* Plans Grid List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <WorkoutPlanCardSkeleton />
          <WorkoutPlanCardSkeleton />
          <WorkoutPlanCardSkeleton />
          <WorkoutPlanCardSkeleton />
        </div>
      </div>
    </div>
  );
}
