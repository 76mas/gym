import React from "react";

export default function WorkoutFormLoading() {
  return (
    <div
      className="w-full max-w-7xl mx-auto pb-16 select-none animate-fadeIn"
      style={{ direction: "rtl" }}
    >
      {/* ── Top Header Section Skeleton ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-[var(--border-color)]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl skeleton-box flex-shrink-0" />
          <div className="flex flex-col gap-2">
            <div className="h-6 w-48 skeleton-box" />
            <div className="h-3.5 w-64 skeleton-box" />
          </div>
        </div>

        <div className="flex gap-2">
          <div className="w-20 h-10 rounded-2xl skeleton-box" />
          <div className="w-28 h-10 rounded-2xl skeleton-box" />
        </div>
      </div>

      {/* ── Main Upsert Layout Skeleton ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left Side: General Info Card Skeleton */}
        <div
          style={{
            background: "var(--bg-glass)",
            border: "1px solid var(--border-color)",
            borderRadius: "22px",
            padding: "24px",
          }}
          className="lg:col-span-1 flex flex-col gap-5"
        >
          <div className="h-5 w-40 skeleton-box mb-1 border-b border-[var(--border-color)] pb-3" />

          {/* Member select input */}
          <div className="flex flex-col gap-2">
            <div className="h-3.5 w-24 skeleton-box" />
            <div className="h-11 w-full rounded-xl skeleton-box" />
          </div>

          {/* Workout title input */}
          <div className="flex flex-col gap-2">
            <div className="h-3.5 w-24 skeleton-box" />
            <div className="h-11 w-full rounded-xl skeleton-box" />
          </div>

          {/* Notes textarea */}
          <div className="flex flex-col gap-2">
            <div className="h-3.5 w-32 skeleton-box" />
            <div className="h-28 w-full rounded-xl skeleton-box" />
          </div>
        </div>

        {/* Right Side: Training Days & Exercises Block Skeleton */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div
            style={{
              background: "var(--bg-glass)",
              border: "1px solid var(--border-color)",
              borderRadius: "22px",
              padding: "24px",
            }}
            className="flex flex-col gap-6"
          >
            <div className="flex items-center justify-between pb-4 border-b border-[var(--border-color)]">
              <div className="flex flex-col gap-2">
                <div className="h-5 w-36 skeleton-box" />
                <div className="h-3.5 w-56 skeleton-box" />
              </div>
              <div className="h-8 w-28 rounded-xl skeleton-box" />
            </div>

            {/* Skeleton Day Card 1 */}
            <div
              style={{
                background: "var(--bg-glass)",
                border: "1px solid var(--border-color)",
                borderRadius: "20px",
                padding: "20px",
              }}
              className="flex flex-col gap-4"
            >
              <div className="flex items-center justify-between">
                <div className="h-5 w-32 skeleton-box" />
                <div className="h-8 w-8 rounded-lg skeleton-box" />
              </div>
              <div className="h-10 w-full rounded-xl skeleton-box" />

              <div className="flex flex-col gap-2 mt-2">
                <div className="h-10 w-full rounded-lg skeleton-box" />
                <div className="h-10 w-full rounded-lg skeleton-box" />
              </div>
            </div>

            {/* Skeleton Day Card 2 */}
            <div
              style={{
                background: "var(--bg-glass)",
                border: "1px solid var(--border-color)",
                borderRadius: "20px",
                padding: "20px",
              }}
              className="flex flex-col gap-4"
            >
              <div className="flex items-center justify-between">
                <div className="h-5 w-32 skeleton-box" />
                <div className="h-8 w-8 rounded-lg skeleton-box" />
              </div>
              <div className="h-10 w-full rounded-xl skeleton-box" />

              <div className="flex flex-col gap-2 mt-2">
                <div className="h-10 w-full rounded-lg skeleton-box" />
              </div>
            </div>

            {/* Add Day Button Skeleton */}
            <div className="h-12 w-full rounded-2xl skeleton-box mt-2" />
          </div>
        </div>
      </div>
    </div>
  );
}
