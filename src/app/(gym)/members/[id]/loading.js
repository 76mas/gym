import React from "react";

// ─── Member Profile Details Loading Page ─────────────────────────────────────
export default function MemberProfileLoading() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--bg-main)",
        direction: "rtl",
      }}
      className="select-none"
    >
      <div className="flex flex-col gap-6 w-full">
        {/* Back Header */}
        <div className="flex items-center justify-between">
          <div className="h-4 w-40 skeleton-box rounded-md" />
        </div>

        {/* Main Profile Info Card */}
        <div
          style={{
            background: "var(--bg-glass)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            border: "1px solid var(--border-color)",
            borderRadius: "24px",
            boxShadow: "var(--shadow-main)",
          }}
          className="p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden"
        >
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 min-w-0 flex-1">
            {/* Avatar */}
            <div
              style={{
                borderRadius: "20px",
                width: "72px",
                height: "72px",
              }}
              className="skeleton-box flex-shrink-0"
            />

            {/* Name & Phone */}
            <div className="flex-1 min-w-0 text-center sm:text-right flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                <div className="h-7 w-48 skeleton-box rounded-lg" />
                <div className="h-5 w-16 skeleton-box rounded-md" />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="h-4 w-32 skeleton-box rounded-md mx-auto sm:mx-0" />
                <div className="h-4 w-44 skeleton-box rounded-md mx-auto sm:mx-0" />
                <div className="h-4 w-36 skeleton-box rounded-md mx-auto sm:mx-0" />
              </div>
            </div>
          </div>

          {/* Current Subscription Dates Info Box */}
          <div className="border-t sm:border-t-0 sm:border-r border-[var(--border-color)] pt-4 sm:pt-0 sm:pr-6 flex flex-col gap-2.5 text-right w-full sm:w-auto">
            <div className="flex justify-between items-center gap-6">
              <div className="h-3 w-16 skeleton-box rounded-md" />
              <div className="h-4 w-28 skeleton-box rounded-md" />
            </div>
            <div className="flex justify-between items-center gap-6">
              <div className="h-3 w-16 skeleton-box rounded-md" />
              <div className="h-4 w-28 skeleton-box rounded-md" />
            </div>
          </div>
        </div>

        {/* Action Buttons Toolbar */}
        <div className="flex flex-wrap items-center gap-3">
          <div
            className="h-9.5 w-32 skeleton-box rounded-xl"
            style={{ height: "38px" }}
          />
          <div
            className="h-9.5 w-32 skeleton-box rounded-xl"
            style={{ height: "38px" }}
          />
          <div
            className="h-9.5 w-32 skeleton-box rounded-xl"
            style={{ height: "38px" }}
          />
          <div
            className="h-9.5 w-32 skeleton-box rounded-xl mr-auto sm:mr-0"
            style={{ height: "38px" }}
          />
        </div>

        {/* Tabs Selector */}
        <div className="flex border-b border-[var(--border-color)] gap-6 pb-0.5">
          <div className="h-8 w-44 skeleton-box rounded-t-md" />
          <div className="h-8 w-40 skeleton-box rounded-t-md opacity-60" />
          <div className="h-8 w-36 skeleton-box rounded-t-md opacity-60" />
        </div>

        {/* Tab Contents: Subscription & Finance Tab */}
        <div className="flex flex-col gap-6">
          {/* Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div
              style={{
                background: "var(--bg-glass)",
                border: "1px solid var(--border-color)",
                borderRadius: "18px",
              }}
              className="p-5 flex flex-col gap-2.5 text-right"
            >
              <div className="h-3.5 w-36 skeleton-box rounded-md" />
              <div className="h-7 w-20 skeleton-box rounded-md" />
            </div>
            <div
              style={{
                background: "var(--bg-glass)",
                border: "1px solid var(--border-color)",
                borderRadius: "18px",
              }}
              className="p-5 flex flex-col gap-2.5 text-right"
            >
              <div className="h-3.5 w-36 skeleton-box rounded-md" />
              <div className="h-7 w-40 skeleton-box rounded-md" />
            </div>
          </div>

          {/* History Table */}
          <div
            style={{
              background: "var(--bg-glass)",
              border: "1px solid var(--border-color)",
              borderRadius: "20px",
              overflow: "hidden",
            }}
          >
            {/* Table Header */}
            <div
              style={{
                background: "var(--bg-elevated)",
                borderBottom: "1px solid var(--border-color)",
              }}
              className="grid grid-cols-4 px-5 py-3.5 gap-4"
            >
              <div className="h-3.5 w-20 skeleton-box rounded-md" />
              <div className="h-3.5 w-20 skeleton-box rounded-md" />
              <div className="h-3.5 w-24 skeleton-box rounded-md" />
              <div className="h-3.5 w-20 skeleton-box rounded-md" />
            </div>

            {/* Table Body */}
            <div className="divide-y divide-[var(--border-color)]">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="grid grid-cols-4 px-5 py-4 gap-4 items-center"
                >
                  <div className="h-4.5 w-28 skeleton-box rounded-md" />
                  <div className="h-4.5 w-24 skeleton-box rounded-md" />
                  <div className="h-4 w-36 skeleton-box rounded-md" />
                  <div className="h-4 w-24 skeleton-box rounded-md" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
