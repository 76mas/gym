import React from "react";

// ─── Workout Plan Card Skeleton ──────────────────────────────────────────────
function WorkoutPlanCardSkeleton() {
  return (
    <div
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border-color)",
        borderRadius: "28px",
        borderTopRightRadius: "0px", // Folders tab shape
        padding: "24px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        position: "relative",
        marginTop: "36px", // Space for the tab
        minHeight: "380px",
      }}
    >
      {/* Folder Tab for Actions */}
      <div
        style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border-color)",
          borderBottom: "none",
          borderTopLeftRadius: "16px",
          borderTopRightRadius: "28px",
          height: "44px",
          width: "200px",
          position: "absolute",
          top: "-43px",
          right: "-1px",
          padding: "0 16px",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          zIndex: 2,
        }}
      >
        {/* Skeleton Action buttons */}
        <div className="w-8 h-8 rounded-lg skeleton-box" />
        <div className="w-8 h-8 rounded-lg skeleton-box" />{" "}
        <div className="w-8 h-8 rounded-lg skeleton-box" />
        <div className="w-8 h-8 rounded-lg skeleton-box" />{" "}
        <div className="w-8 h-8 rounded-lg skeleton-box" />
        {/* Fillet curve connecting left of the tab to the card top */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: "-20px",
            width: "20px",
            height: "20px",
            background: "transparent",
            borderBottomRightRadius: "16px",
            borderRight: "1px solid var(--border-color)",
            boxShadow: "6px 6px 0 0 var(--bg-card)",
            zIndex: 1,
            pointerEvents: "none",
          }}
        />
        {/* Inner shadow overlay or line to mask the border underneath */}
        <div
          style={{ background: "var(--bg-card)" }}
          className="absolute -bottom-[2px] left-0 right-0 h-[3px]"
        />
      </div>

      {/* Upper Body Area */}
      <div className="flex-1 flex flex-col gap-4">
        {/* Header: Member Info */}
        <div className="flex flex-col gap-1.5">
          <div className="h-3.5 w-24 skeleton-box" />
          <div className="h-5 w-40 skeleton-box mt-0.5" />
        </div>

        {/* Plan Title & Notes */}
        <div className="flex flex-col gap-2">
          <div className="h-3 w-16 skeleton-box" />
          <div className="h-4.5 w-48 skeleton-box" />
          <div className="flex flex-col gap-1.5 mt-0.5">
            <div className="h-3.5 w-full skeleton-box" />
            <div className="h-3.5 w-3/4 skeleton-box" />
          </div>
        </div>

        {/* Dynamic Theme Days Progress Bar Widget */}
        <div
          style={{
            background: "var(--bg-secondary)",
            border: "1px solid var(--border-color)",
            borderRadius: "18px",
            padding: "12px 16px",
          }}
          className="flex flex-col relative overflow-hidden mt-auto"
        >
          {/* Header line inside the widget */}
          <div className="flex items-center justify-between w-full mb-2.5 opacity-90">
            <div className="h-3.5 w-32 skeleton-box" />
            <div className="h-3.5 w-12 skeleton-box" />
          </div>

          {/* Grid of days */}
          <div className="grid grid-cols-4 gap-1.5 text-center items-center justify-center">
            {[1, 2, 3, 4].map((index) => (
              <div
                key={index}
                style={{
                  background: "var(--bg-primary)",
                  border: "1px solid var(--border-color)",
                  borderRadius: "12px",
                  height: "44px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: "3px",
                }}
              >
                <div className="h-2 w-8 skeleton-box" />
                <div className="h-2.5 w-4 skeleton-box" />
              </div>
            ))}
          </div>

          {/* Progress bar timeline indicator */}
          <div className="w-full h-3 flex items-center mt-3">
            <div className="w-full h-[3px] bg-[var(--border-color)] rounded-full relative overflow-hidden">
              <div
                style={{ width: "65%" }}
                className="absolute top-0 right-0 h-full rounded-full skeleton-box"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Footer Info (Locked to Bottom) */}
      <div className="flex items-center justify-between border-t border-[var(--border-color)] pt-3.5 mt-3.5">
        <div className="h-3.5 w-36 skeleton-box" />
        <div className="h-5.5 w-14 rounded-lg skeleton-box" />
      </div>
    </div>
  );
}

// ─── Main Workouts Loading Component ──────────────────────────────────────────
export default function WorkoutsLoading() {
  return (
    <div
      className="w-full max-w-7xl mx-auto pb-16 select-none"
      style={{ direction: "rtl" }}
    >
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-x-6 gap-y-12">
          <WorkoutPlanCardSkeleton />
          <WorkoutPlanCardSkeleton />
          <WorkoutPlanCardSkeleton />
          <WorkoutPlanCardSkeleton />
          <WorkoutPlanCardSkeleton />
          <WorkoutPlanCardSkeleton />
        </div>
      </div>
    </div>
  );
}
