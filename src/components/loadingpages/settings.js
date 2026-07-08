import React from "react";

// ─── Main Settings Loading Component ─────────────────────────────────────────
export default function SettingsLoading() {
  return (
    <div className="w-full max-w-5xl mx-auto pb-16 select-none">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div className="flex flex-col gap-2">
          <div className="h-7 w-48 skeleton-box" />
          <div className="h-4 w-72 skeleton-box" />
        </div>
        <div className="w-full md:w-36 h-11 rounded-2xl skeleton-box" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        {/* Sidebar Nav Tabs */}
        <div
          style={{
            background: "var(--bg-glass-bright)",
            border: "1px solid var(--border-color)",
            borderRadius: "20px",
            boxShadow: "var(--shadow-main)",
          }}
          className="p-1.5 sm:p-2.5 flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible gap-2 lg:gap-1.5 lg:col-span-1 w-full"
        >
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="flex-shrink-0 lg:w-full flex items-center justify-center lg:justify-start gap-2 sm:gap-3 px-4 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl"
            >
              <div className="w-5 h-5 rounded skeleton-box flex-shrink-0" />
              <div className="h-4.5 w-24 skeleton-box" />
            </div>
          ))}
        </div>

        {/* Form Panel container */}
        <div
          style={{
            background: "var(--bg-secondary)",
            border: "1px solid var(--border-color)",
            borderRadius: "28px",
            boxShadow: "var(--shadow-main)",
          }}
          className="p-4 sm:p-6 md:p-8 lg:col-span-3 min-h-[480px] flex flex-col"
        >
          <div className="flex flex-col gap-6">
            <div className="border-b border-[var(--border-color)] pb-4 flex flex-col gap-2">
              <div className="h-5.5 w-44 skeleton-box" />
              <div className="h-3.5 w-64 skeleton-box" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-2">
              {/* Input 1 */}
              <div className="flex flex-col gap-2.5">
                <div className="h-3.5 w-28 skeleton-box" />
                <div className="h-12 w-full rounded-xl skeleton-box" />
              </div>

              {/* Input 2 */}
              <div className="flex flex-col gap-2.5">
                <div className="h-3.5 w-36 skeleton-box" />
                <div className="h-12 w-full rounded-xl skeleton-box" />
              </div>

              {/* Input 3 */}
              <div className="flex flex-col gap-2.5">
                <div className="h-3.5 w-28 skeleton-box" />
                <div className="h-12 w-full rounded-xl skeleton-box" />
              </div>

              {/* Input 4 */}
              <div className="flex flex-col gap-2.5">
                <div className="h-3.5 w-24 skeleton-box" />
                <div className="h-12 w-full rounded-xl skeleton-box" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
