import React, { useState, useRef } from "react";
import EligibilityForm from "./components/EligibilityForm";
import SchemeCard from "./components/SchemeCard";
import LoadingGrid from "./components/LoadingGrid";
import EmptyState from "./components/EmptyState";
import { checkEligibility } from "./services/api";

// ── Status enum ───────────────────────────────────────────────────────────────
const STATUS = {
  IDLE:    "idle",
  LOADING: "loading",
  SUCCESS: "success",
  ERROR:   "error",
};

export default function App() {
  const [status,  setStatus]  = useState(STATUS.IDLE);
  const [results, setResults] = useState([]);
  const [error,   setError]   = useState(null);
  const [profile, setProfile] = useState(null); // store submitted profile for display

  const resultsRef = useRef(null);

  const handleSubmit = async (userData) => {
    setStatus(STATUS.LOADING);
    setError(null);
    setProfile(userData);

    try {
      const data = await checkEligibility(userData);
      setResults(data.results || []);
      setStatus(STATUS.SUCCESS);
      // Smooth scroll to results
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
      setStatus(STATUS.ERROR);
    }
  };

  const handleReset = () => {
    setStatus(STATUS.IDLE);
    setResults([]);
    setError(null);
    setProfile(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-violet-50/20">

      {/* ── Navbar ──────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2.5" aria-label="SchemeSnap home">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center shadow-sm">
              <svg className="w-4.5 h-4.5 text-white" viewBox="0 0 20 20" fill="currentColor" width="18" height="18">
                <path d="M10 1a6 6 0 00-3.815 10.631C7.237 12.5 8 13.443 8 14.456v.644a.75.75 0 00.572.729 6.016 6.016 0 002.856 0A.75.75 0 0012 15.1v-.644c0-1.013.762-1.957 1.815-2.825A6 6 0 0010 1zM8.863 17.414a.75.75 0 00-.226 1.483 9.066 9.066 0 002.726 0 .75.75 0 00-.226-1.483 7.553 7.553 0 01-2.274 0z" />
              </svg>
            </div>
            <span className="text-lg font-extrabold text-slate-900 tracking-tight">
              Scheme<span className="text-blue-600">Snap</span>
            </span>
          </a>
          <nav className="flex items-center gap-1">
            <a
              href="https://scholarships.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex text-sm font-medium text-slate-600 hover:text-blue-600 px-3 py-1.5 rounded-lg hover:bg-blue-50 transition-colors duration-150"
            >
              Official Portal ↗
            </a>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pb-20">

        {/* ── Hero ──────────────────────────────────────────────────────── */}
        <section className="text-center pt-14 pb-10 animate-[fadeIn_0.5s_ease-out]" aria-labelledby="hero-heading">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            12+ Government Schemes • Updated 2024
          </div>

          <h1
            id="hero-heading"
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.1] tracking-tight mb-4"
          >
            Find government schemes<br />
            <span className="gradient-text">you're eligible for</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-500 font-medium max-w-2xl mx-auto leading-relaxed">
            Enter your details below. We'll instantly match you with{" "}
            <span className="text-slate-700 font-semibold">real Indian government schemes</span>{" "}
            and explain exactly why you qualify.
          </p>

          {/* Stats row */}
          <div className="flex items-center justify-center gap-6 sm:gap-10 mt-8 mb-2 flex-wrap">
            {[
              { value: "12+",    label: "Active Schemes" },
              { value: "Free",   label: "Always Free" },
              { value: "Instant",label: "Results" },
            ].map(({ value, label }) => (
              <div key={label} className="flex flex-col items-center">
                <span className="text-2xl font-extrabold text-blue-700">{value}</span>
                <span className="text-xs text-slate-500 font-medium mt-0.5">{label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── Form Card ─────────────────────────────────────────────────── */}
        <section aria-labelledby="form-heading" className="mb-10">
          <div className="glass-card rounded-3xl p-6 sm:p-8 max-w-3xl mx-auto shadow-xl shadow-blue-900/5">
            <h2
              id="form-heading"
              className="text-xl font-bold text-slate-800 mb-1"
            >
              Your Profile
            </h2>
            <p className="text-sm text-slate-500 mb-6 font-medium">
              Fields marked <span className="text-red-500 font-semibold">*</span> are required.
            </p>
            <EligibilityForm
              onSubmit={handleSubmit}
              isLoading={status === STATUS.LOADING}
            />
          </div>
        </section>

        {/* ── Error State ───────────────────────────────────────────────── */}
        {status === STATUS.ERROR && (
          <div
            role="alert"
            className="max-w-3xl mx-auto mb-8 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 flex items-start gap-3 animate-[fadeIn_0.3s_ease-out]"
          >
            <svg className="w-5 h-5 mt-0.5 shrink-0" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z" clipRule="evenodd" />
            </svg>
            <div>
              <p className="font-semibold text-sm">Connection Error</p>
              <p className="text-sm mt-0.5">{error}</p>
              <p className="text-xs mt-1 text-red-500">Make sure the backend server is running on port 5000.</p>
            </div>
          </div>
        )}

        {/* ── Results Section ───────────────────────────────────────────── */}
        {(status === STATUS.LOADING || status === STATUS.SUCCESS) && (
          <section
            ref={resultsRef}
            aria-labelledby="results-heading"
            aria-live="polite"
            className="mt-2"
          >
            {/* Results header */}
            {status === STATUS.SUCCESS && (
              <div className="flex items-center justify-between mb-6 flex-wrap gap-3 animate-[fadeIn_0.3s_ease-out]">
                <div>
                  <h2
                    id="results-heading"
                    className="text-2xl font-extrabold text-slate-900"
                  >
                    {results.length > 0 ? (
                      <>
                        <span className="text-blue-600">{results.length}</span> scheme
                        {results.length !== 1 ? "s" : ""} matched
                      </>
                    ) : (
                      "No schemes found"
                    )}
                  </h2>
                  {profile && results.length > 0 && (
                    <p className="text-sm text-slate-500 mt-0.5 font-medium">
                      Based on: age {profile.age}, ₹{Number(profile.income).toLocaleString("en-IN")}/yr,{" "}
                      {profile.category}{profile.state ? `, ${profile.state}` : ""}
                    </p>
                  )}
                </div>
                {results.length > 0 && (
                  <button
                    onClick={handleReset}
                    id="modify-search-btn"
                    className="text-sm font-semibold text-slate-600 hover:text-blue-600 flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 hover:border-blue-300 hover:bg-blue-50 transition-all duration-150"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M2.695 14.763l-1.262 3.154a.5.5 0 00.65.65l3.155-1.262a4 4 0 001.343-.885L17.5 5.5a2.121 2.121 0 00-3-3L3.58 13.42a4 4 0 00-.885 1.343z" />
                    </svg>
                    Modify Search
                  </button>
                )}
              </div>
            )}

            {/* Grid */}
            {status === STATUS.LOADING && <LoadingGrid />}

            {status === STATUS.SUCCESS && results.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 animate-stagger">
                {results.map((scheme, i) => (
                  <SchemeCard key={scheme.id} scheme={scheme} index={i} />
                ))}
              </div>
            )}

            {status === STATUS.SUCCESS && results.length === 0 && (
              <EmptyState onReset={handleReset} />
            )}
          </section>
        )}

        {/* ── How It Works (idle state) ──────────────────────────────────── */}
        {status === STATUS.IDLE && (
          <section
            aria-labelledby="how-heading"
            className="max-w-3xl mx-auto mt-2 animate-[fadeIn_0.5s_ease-out_0.2s_both]"
          >
            <h2
              id="how-heading"
              className="text-center text-sm font-semibold text-slate-400 uppercase tracking-widest mb-8"
            >
              How it works
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {[
                {
                  step: "01",
                  icon: (
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                    </svg>
                  ),
                  title: "Enter Your Details",
                  desc: "Provide your age, annual income, and category.",
                },
                {
                  step: "02",
                  icon: (
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1 1 .03 2.798-1.442 2.798H4.24c-1.47 0-2.441-1.798-1.442-2.798L4.5 15.3" />
                    </svg>
                  ),
                  title: "Smart Matching",
                  desc: "Our rule engine checks 12+ real government schemes against your profile.",
                },
                {
                  step: "03",
                  icon: (
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  ),
                  title: "See Why You Qualify",
                  desc: "Get clear explanations for each matching scheme.",
                },
              ].map(({ step, icon, title, desc }) => (
                <div
                  key={step}
                  className="bg-white rounded-2xl p-5 border border-slate-100 text-center"
                  style={{ boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}
                >
                  <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                    {icon}
                  </div>
                  <p className="text-xs font-bold text-blue-500 uppercase tracking-widest mb-1">{step}</p>
                  <h3 className="text-sm font-bold text-slate-800 mb-1">{title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* ── Footer ────────────────────────────────────────────────────────── */}
      <footer className="border-t border-slate-100 bg-white/60 backdrop-blur-sm mt-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-400">
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold text-slate-600">SchemeSnap</span> — Find government schemes you're eligible for
          </p>
          <p className="text-xs">
            Data sourced from official Indian government portals. Always verify on the official website.
          </p>
        </div>
      </footer>
    </div>
  );
}
