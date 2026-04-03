import React, { useState } from "react";
import { CATEGORIES, INDIAN_STATES, formatINR } from "../utils/constants";

/**
 * EligibilityForm
 * The main input form — collects user details and triggers a check.
 */
export default function EligibilityForm({ onSubmit, isLoading }) {
  const [form, setForm] = useState({
    age:      "",
    income:   "",
    category: "",
    state:    "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    const age = Number(form.age);
    const income = Number(form.income);

    if (!form.age) {
      errs.age = "Age is required.";
    } else if (isNaN(age) || age < 1 || age > 120) {
      errs.age = "Please enter a valid age (1–120).";
    }

    if (!form.income && form.income !== 0) {
      errs.income = "Annual income is required.";
    } else if (isNaN(income) || income < 0) {
      errs.income = "Please enter a valid income (0 or more).";
    }

    if (!form.category) {
      errs.category = "Please select a category.";
    }

    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    onSubmit({
      age:      Number(form.age),
      income:   Number(form.income),
      category: form.category,
      state:    form.state,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Eligibility check form"
      className="space-y-5"
    >
      {/* ── Row 1: Age + Income ────────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Age */}
        <div>
          <label
            htmlFor="age"
            className="block text-sm font-semibold text-slate-700 mb-1.5"
          >
            Age <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <div className="relative">
            <input
              id="age"
              name="age"
              type="number"
              min="1"
              max="120"
              value={form.age}
              onChange={handleChange}
              placeholder="e.g. 24"
              className={`input-field pr-14 ${errors.age ? "border-red-400 focus:border-red-400 focus:ring-red-50" : ""}`}
              aria-describedby={errors.age ? "age-error" : undefined}
              aria-invalid={!!errors.age}
              disabled={isLoading}
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-medium pointer-events-none">
              yrs
            </span>
          </div>
          {errors.age && (
            <p id="age-error" className="mt-1.5 text-xs text-red-500 font-medium" role="alert">
              {errors.age}
            </p>
          )}
        </div>

        {/* Annual Income */}
        <div>
          <label
            htmlFor="income"
            className="block text-sm font-semibold text-slate-700 mb-1.5"
          >
            Annual Income <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold pointer-events-none select-none">
              ₹
            </span>
            <input
              id="income"
              name="income"
              type="number"
              min="0"
              value={form.income}
              onChange={handleChange}
              placeholder="e.g. 180000"
              className={`input-field pl-8 ${errors.income ? "border-red-400 focus:border-red-400 focus:ring-red-50" : ""}`}
              aria-describedby={errors.income ? "income-error" : undefined}
              aria-invalid={!!errors.income}
              disabled={isLoading}
            />
          </div>
          {form.income !== "" && !errors.income && (
            <p className="mt-1 text-xs text-slate-400 font-medium">
              {formatINR(Number(form.income))} per year
            </p>
          )}
          {errors.income && (
            <p id="income-error" className="mt-1.5 text-xs text-red-500 font-medium" role="alert">
              {errors.income}
            </p>
          )}
        </div>
      </div>

      {/* ── Row 2: Category + State ────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Category */}
        <div>
          <label
            htmlFor="category"
            className="block text-sm font-semibold text-slate-700 mb-1.5"
          >
            Category <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <select
            id="category"
            name="category"
            value={form.category}
            onChange={handleChange}
            className={`input-field appearance-none bg-[url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3E%3C/svg%3E")] bg-[right_12px_center] bg-no-repeat pr-10 cursor-pointer ${errors.category ? "border-red-400 focus:border-red-400 focus:ring-red-50" : ""}`}
            aria-describedby={errors.category ? "category-error" : undefined}
            aria-invalid={!!errors.category}
            disabled={isLoading}
          >
            <option value="">Select category…</option>
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
          {errors.category && (
            <p id="category-error" className="mt-1.5 text-xs text-red-500 font-medium" role="alert">
              {errors.category}
            </p>
          )}
        </div>

        {/* State (optional) */}
        <div>
          <label
            htmlFor="state"
            className="block text-sm font-semibold text-slate-700 mb-1.5"
          >
            State{" "}
            <span className="text-slate-400 font-normal text-xs">(optional)</span>
          </label>
          <select
            id="state"
            name="state"
            value={form.state}
            onChange={handleChange}
            className={`input-field appearance-none bg-[url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3E%3C/svg%3E")] bg-[right_12px_center] bg-no-repeat pr-10 cursor-pointer`}
            disabled={isLoading}
          >
            <option value="">All India</option>
            {INDIAN_STATES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* ── Submit ────────────────────────────────────────────────────────── */}
      <button
        type="submit"
        id="check-eligibility-btn"
        className="btn-primary w-full text-base flex items-center justify-center gap-2.5 mt-2"
        disabled={isLoading}
        aria-busy={isLoading}
      >
        {isLoading ? (
          <>
            <svg
              className="w-5 h-5 animate-spin"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Checking Eligibility…
          </>
        ) : (
          <>
            <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" />
            </svg>
            Find My Eligible Schemes
          </>
        )}
      </button>
    </form>
  );
}
