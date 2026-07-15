import React from "react";

// ─── Stat Card Skeleton Component ────────────────────────────────────────────
function StatCardSkeleton() {
  return (
    <div className="stat-card p-5 flex flex-col gap-4">
      {/* Top row */}
      <div className="flex items-start justify-between">
        <div className="w-11 h-11 rounded-2xl skeleton-box flex-shrink-0" />
        <div className="w-12 h-6 rounded-lg skeleton-box" />
      </div>
      {/* Bottom */}
      <div className="flex flex-col gap-2">
        <div className="h-3 w-20 skeleton-box" />
        <div className="h-8 w-24 skeleton-box" />
      </div>
    </div>
  );
}

// ─── Main Homepage Loading Component ─────────────────────────────────────────
export default function HomeLoading() {
  return (
    <div className="flex flex-col gap-8 w-full max-w-7xl mx-auto pb-16 select-none">
      {/* ── Hero Banner Skeleton ─────────────────────────────────────────── */}
      <div
        className="hero-gradient lg:h-[300px] relative overflow-hidden rounded-3xl p-8 md:p-10"
        style={{
          border: "1px solid var(--border-color)",
          boxShadow: "var(--hero-shadow)",
        }}
      >
        {/* Decorative orbs */}
        <div
          style={{
            position: "absolute",
            top: "-60px",
            left: "10%",
            width: "200px",
            height: "200px",
            borderRadius: "50%",
            background: "var(--hero-orb-1)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-80px",
            left: "40%",
            width: "300px",
            height: "300px",
            borderRadius: "50%",
            background: "var(--hero-orb-2)",
            pointerEvents: "none",
          }}
        />

        <div className="relative z-10 flex flex-col lg:flex-row items-stretch justify-between gap-8">
          {/* Right Side: Greeting & Dynamic Welcome Info */}
          <div className="flex-1 flex flex-col justify-between py-2 text-right">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span
                  className="pulse-dot w-2 h-2 rounded-full inline-block"
                  style={{
                    background: "#10b981",
                    boxShadow: "0 0 6px rgba(16,185,129,0.7)",
                  }}
                />
                <div className="h-4 w-36 skeleton-box opacity-75" />
              </div>
              <div className="h-10 w-[320px] max-w-full skeleton-box mb-4" />
              <div className="h-5 w-[260px] max-w-full skeleton-box" />
            </div>

            {/* Quick Action inside the hero banner */}
            <div className="mt-6 flex flex-wrap gap-3">
              <div className="h-9 w-28 rounded-2xl skeleton-box" />
            </div>
          </div>

          {/* Left Side: Out-of-the-box futuristic Control Widget */}
          <div className="flex items-center lg:w-[280px] w-full flex-shrink-0">
            <div
              style={{
                background: "var(--bg-glass-bright)",
                border: "1px solid var(--border-bright)",
                backdropFilter: "blur(12px)",
              }}
              className="w-full flex items-center gap-3.5 p-3.5 rounded-2xl"
            >
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl skeleton-box flex-shrink-0" />
              <div className="flex-1 flex flex-col justify-center gap-1.5 select-none text-right">
                <div className="h-2.5 w-24 skeleton-box" />
                <div className="h-4 w-16 skeleton-box" />
                <div className="flex gap-1.5 mt-0.5">
                  <div className="h-3.5 w-8 rounded-full skeleton-box" />
                  <div className="h-3.5 w-10 rounded-full skeleton-box" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Stats Grid Skeleton ──────────────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
        <StatCardSkeleton />
        <StatCardSkeleton />
        <StatCardSkeleton />
        <StatCardSkeleton />
      </div>

      {/* ── Main Content Grid Skeleton ────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Members Table (2/3) */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          {/* Header */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex flex-col gap-2">
              <div className="h-6 w-32 skeleton-box" />
              <div className="h-4 w-44 skeleton-box" />
            </div>
            <div className="w-28 h-10 rounded-2xl skeleton-box" />
          </div>

          {/* Table (Desktop Only) */}
          <div
            className="hidden md:block"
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
              className="grid grid-cols-4 px-5 py-3.5"
            >
              {["الاسم", "الباقة", "تاريخ الانتهاء", "الحالة"].map((col) => (
                <span
                  key={col}
                  style={{ color: "var(--text-muted)" }}
                  className="text-[15px] font-bold"
                >
                  {col}
                </span>
              ))}
            </div>

            {/* Table Rows */}
            <div
              className="divide-y"
              style={{ borderColor: "var(--border-color)" }}
            >
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="grid grid-cols-4 px-5 py-4 items-center"
                >
                  {/* Name + Avatar */}
                  <div className="flex items-center gap-3">
                    <div className="w-[34px] h-[34px] rounded-[10px] skeleton-box flex-shrink-0" />
                    <div className="flex flex-col gap-2 w-full">
                      <div className="h-4.5 w-28 skeleton-box" />
                      <div className="h-3 w-20 skeleton-box" />
                    </div>
                  </div>

                  {/* Package */}
                  <div>
                    <div className="h-4 w-24 skeleton-box" />
                  </div>

                  {/* End Date */}
                  <div>
                    <div className="h-4 w-24 skeleton-box" />
                  </div>

                  {/* Status */}
                  <div>
                    <div className="h-6 w-16 rounded-[8px] skeleton-box" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Player Cards (Mobile Only) */}
          <div className="flex flex-col gap-3 md:hidden">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                style={{
                  background: "var(--bg-glass)",
                  border: "1px solid var(--border-color)",
                  borderRadius: "20px",
                }}
                className="p-4 flex flex-col gap-3"
              >
                {/* Top: Avatar + Name + Status */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 w-full">
                    <div className="w-[38px] h-[38px] rounded-[11px] skeleton-box flex-shrink-0" />
                    <div className="flex flex-col gap-1.5 w-full">
                      <div className="h-4 w-28 skeleton-box" />
                      <div className="h-3.5 w-20 skeleton-box" />
                    </div>
                  </div>
                  {/* Status Badge */}
                  <div className="h-6 w-16 rounded-[8px] skeleton-box flex-shrink-0" />
                </div>

                {/* Horizontal Divider */}
                <div
                  style={{ height: "1px", background: "var(--border-color)" }}
                />

                {/* Bottom: Package details & End date */}
                <div className="grid grid-cols-2 gap-3 text-right">
                  <div>
                    <div className="h-3 w-20 skeleton-box mb-1.5" />
                    <div className="h-4 w-24 skeleton-box" />
                  </div>
                  <div>
                    <div className="h-3 w-20 skeleton-box mb-1.5" />
                    <div className="h-4 w-24 skeleton-box" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Side Panel (1/3) */}
        <div className="flex flex-col gap-5">
          {/* Packages Card */}
          <div
            style={{
              background: "var(--bg-glass)",
              border: "1px solid var(--border-color)",
              borderRadius: "20px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                borderBottom: "1px solid var(--border-color)",
                padding: "16px 20px",
              }}
            >
              <div className="h-5 w-20 skeleton-box" />
              <div className="h-3.5 w-28 skeleton-box mt-1.5" />
            </div>
            <div className="p-4 flex flex-col gap-3">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  style={{
                    background: "var(--bg-glass-bright)",
                    border: "1px solid var(--border-color)",
                    borderRadius: "14px",
                    padding: "12px 14px",
                  }}
                  className="flex items-center justify-between"
                >
                  <div className="flex flex-col gap-1.5">
                    <div className="h-4 w-16 skeleton-box" />
                    <div className="h-3 w-10 skeleton-box" />
                  </div>
                  <div className="h-6 w-16 skeleton-box" />
                </div>
              ))}
            </div>
          </div>

          {/* Date + Active Subscription Percentage Card */}
          <div className="flex flex-col gap-3">
            <div
              style={{
                background: "var(--bg-glass)",
                border: "1px solid var(--border-color)",
                borderRadius: "20px",
              }}
              className="p-4 flex flex-col items-center gap-1.5"
            >
              <div className="h-3 w-16 skeleton-box" />
              <div className="h-4.5 w-32 skeleton-box" />
            </div>

            <div
              style={{
                background: "var(--bg-glass)",
                border: "1px solid var(--border-color)",
                borderRadius: "20px",
              }}
              className="p-4 flex flex-col gap-2.5"
            >
              <div className="h-3.5 w-36 skeleton-box" />
              <div className="h-6 w-12 skeleton-box" />
              {/* Fake MiniBar */}
              <div
                style={{
                  backgroundColor: "var(--bg-elevated)",
                  borderRadius: "4px",
                  height: "6px",
                  width: "100%",
                }}
                className="skeleton-box"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
