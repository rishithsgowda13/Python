import React from "react";

/**
 * LoadingGrid — 6 shimmer placeholder cards while fetching results.
 */
export default function LoadingGrid() {
  return (
    <div
      className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
      aria-label="Loading schemes"
      aria-live="polite"
      aria-busy="true"
    >
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="bg-white rounded-2xl border border-slate-100 p-6 space-y-4"
          style={{ boxShadow: "0 1px 4px rgba(0,0,0,0.05)" }}
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 space-y-2">
              <div className="shimmer h-5 w-3/4 rounded-lg" />
              <div className="shimmer h-3 w-1/2 rounded-md" />
            </div>
            <div className="shimmer h-6 w-16 rounded-full" />
          </div>
          {/* Why block */}
          <div className="shimmer h-20 rounded-xl" />
          {/* Benefit */}
          <div className="space-y-1.5">
            <div className="shimmer h-3 w-1/4 rounded-md" />
            <div className="shimmer h-4 w-full rounded-md" />
            <div className="shimmer h-4 w-3/4 rounded-md" />
          </div>
          {/* Tags */}
          <div className="flex gap-2">
            <div className="shimmer h-5 w-16 rounded-full" />
            <div className="shimmer h-5 w-20 rounded-full" />
          </div>
        </div>
      ))}
    </div>
  );
}
