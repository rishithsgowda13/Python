import React from "react";
import { getTagColor } from "../utils/constants";

/**
 * SchemeCard
 * Displays a single eligible government scheme with benefit and eligibility reasons.
 */
export default function SchemeCard({ scheme, index }) {
  return (
    <article
      className="scheme-card p-6 flex flex-col gap-4 group"
      style={{ animationDelay: `${index * 0.07}s` }}
      aria-labelledby={`scheme-name-${scheme.id}`}
    >
      {/* ── Header ──────────────────────────────────────────────────────── */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <h2
            id={`scheme-name-${scheme.id}`}
            className="text-lg font-bold text-slate-900 leading-snug group-hover:text-blue-700 transition-colors duration-200"
          >
            {scheme.name}
          </h2>
          {scheme.ministry && (
            <p className="text-xs text-slate-400 mt-0.5 font-medium uppercase tracking-wide">
              {scheme.ministry}
            </p>
          )}
        </div>
        {/* Eligibility badge */}
        <span className="shrink-0 flex items-center gap-1 px-3 py-1 rounded-full bg-green-50 border border-green-200 text-green-700 text-xs font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse inline-block" />
          Eligible
        </span>
      </div>

      {/* ── WHY Eligible Block ───────────────────────────────────────────── */}
      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
        <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-2 flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z" clipRule="evenodd" />
          </svg>
          Why You Qualify
        </p>
        <p className="text-sm text-blue-800 font-medium leading-relaxed">
          {scheme.reasonSummary}
        </p>
        {scheme.reasons && scheme.reasons.length > 0 && (
          <ul className="mt-2 space-y-1">
            {scheme.reasons.map((r, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-blue-700">
                <svg className="w-3.5 h-3.5 mt-0.5 shrink-0 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                </svg>
                <span>{r}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* ── Benefit ─────────────────────────────────────────────────────── */}
      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
          Benefit
        </p>
        <p className="text-sm text-slate-700 font-medium leading-relaxed">
          {scheme.benefit}
        </p>
      </div>

      {/* ── Tags ────────────────────────────────────────────────────────── */}
      {scheme.tags && scheme.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {scheme.tags.map((tag) => (
            <span
              key={tag}
              className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getTagColor(tag)}`}
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* ── CTA ─────────────────────────────────────────────────────────── */}
      <div className="pt-1 mt-auto">
        <a
          href={scheme.applyLink}
          target="_blank"
          rel="noopener noreferrer"
          id={`apply-${scheme.id}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors duration-150 group/link"
          aria-label={`Apply for ${scheme.name}`}
        >
          Apply on Official Portal
          <svg
            className="w-4 h-4 transition-transform duration-150 group-hover/link:translate-x-1"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path fillRule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" clipRule="evenodd" />
          </svg>
        </a>
      </div>
    </article>
  );
}
