/**
 * SchemeSnap Rule Engine
 * ----------------------
 * Core eligibility matching logic.
 * Each rule checker returns { pass: boolean, reason: string }
 * so we can explain WHY the user qualifies (or doesn't).
 */

// ── Individual rule checkers ──────────────────────────────────────────────────

/**
 * Check if user's age falls within the scheme's age range.
 */
function checkAge(user, scheme) {
  const { minAge = 0, maxAge = 120 } = scheme.eligibility;
  const age = Number(user.age);

  if (isNaN(age) || age < 0) {
    return { pass: false, reason: "Invalid age provided." };
  }

  if (age < minAge) {
    return {
      pass: false,
      reason: `Minimum age required is ${minAge} years (you are ${age}).`,
    };
  }
  if (age > maxAge) {
    return {
      pass: false,
      reason: `Maximum age allowed is ${maxAge} years (you are ${age}).`,
    };
  }

  // Build a human-readable reason for WHY the age qualifies
  if (minAge === 0 && maxAge >= 100) {
    return { pass: true, reason: "Open to all age groups." };
  }
  if (minAge === 0) {
    return { pass: true, reason: `Open to individuals up to ${maxAge} years old — you qualify at ${age}.` };
  }
  return {
    pass: true,
    reason: `Age bracket ${minAge}–${maxAge} years — you qualify at ${age}.`,
  };
}

/**
 * Check if user's annual income is within the scheme's maximum.
 */
function checkIncome(user, scheme) {
  const { maxIncome } = scheme.eligibility;
  const income = Number(user.income);

  if (isNaN(income) || income < 0) {
    return { pass: false, reason: "Invalid income provided." };
  }

  // If scheme has no income cap, it's open to all
  if (!maxIncome || maxIncome >= 1_000_000_000) {
    return { pass: true, reason: "No income restriction for this scheme." };
  }

  if (income > maxIncome) {
    return {
      pass: false,
      reason: `Annual income must be ≤ ₹${maxIncome.toLocaleString("en-IN")} (yours: ₹${income.toLocaleString("en-IN")}).`,
    };
  }

  return {
    pass: true,
    reason: `Annual income of ₹${income.toLocaleString("en-IN")} is within the ₹${maxIncome.toLocaleString("en-IN")} limit.`,
  };
}

/**
 * Check if user's category matches one of the scheme's target categories.
 */
function checkCategory(user, scheme) {
  const { categories = [] } = scheme.eligibility;

  // If categories list is empty or contains "general", it's open to all
  if (!categories || categories.length === 0) {
    return { pass: true, reason: "Open to all citizen categories." };
  }

  const userCategory = (user.category || "general").toLowerCase().trim();

  // "general" in scheme means open to everyone
  if (categories.includes("general")) {
    return { pass: true, reason: "Open to the general public." };
  }

  if (categories.includes(userCategory)) {
    return {
      pass: true,
      reason: `Specifically designed for ${userCategory}s — your profile matches.`,
    };
  }

  return {
    pass: false,
    reason: `This scheme targets: ${categories.join(", ")}. Your category (${userCategory}) does not qualify.`,
  };
}

/**
 * Check location/state eligibility (if the scheme is state-restricted).
 */
function checkLocation(user, scheme) {
  const { states = [] } = scheme.eligibility;

  // Empty states array = national scheme, open to all
  if (!states || states.length === 0) {
    return { pass: true, reason: "National scheme — available across all states." };
  }

  if (!user.state || user.state.trim() === "") {
    return {
      pass: true,
      reason: "State information not provided; scheme may be available in your area.",
    };
  }

  const userState = user.state.toLowerCase().trim();
  const normalizedStates = states.map((s) => s.toLowerCase());

  if (normalizedStates.includes(userState)) {
    return {
      pass: true,
      reason: `Available in ${user.state} — your location qualifies.`,
    };
  }

  return {
    pass: false,
    reason: `This scheme is limited to: ${states.join(", ")}. Not available in ${user.state}.`,
  };
}

// ── Master eligibility evaluator ──────────────────────────────────────────────

/**
 * Evaluate a single scheme against the user profile.
 * Returns null if not eligible, or an enriched scheme object with reasons.
 *
 * @param {Object} user   - { age, income, category, state }
 * @param {Object} scheme - Scheme object from schemes.json
 * @returns {Object|null}
 */
function evaluateScheme(user, scheme) {
  const checks = [
    { name: "age",      fn: checkAge },
    { name: "income",   fn: checkIncome },
    { name: "category", fn: checkCategory },
    { name: "location", fn: checkLocation },
  ];

  const results = checks.map(({ name, fn }) => ({
    rule: name,
    ...fn(user, scheme),
  }));

  const failed = results.filter((r) => !r.pass);

  if (failed.length > 0) {
    return null; // Not eligible
  }

  // Build the WHY explanation
  const passedReasons = results
    .filter((r) => r.pass)
    .map((r) => r.reason)
    .filter(Boolean);

  return {
    id:          scheme.id,
    name:        scheme.name,
    description: scheme.description,
    benefit:     scheme.benefit,
    applyLink:   scheme.applyLink,
    ministry:    scheme.ministry,
    tags:        scheme.tags || [],
    reasons:     passedReasons,
    // Short summary reason string for easy display
    reasonSummary: buildReasonSummary(passedReasons, scheme, user),
  };
}

/**
 * Build a short, human-readable "why you qualify" line.
 */
function buildReasonSummary(reasons, scheme, user) {
  const parts = [];

  const { minAge, maxAge, maxIncome, categories } = scheme.eligibility;
  const age      = Number(user.age);
  const income   = Number(user.income);
  const category = (user.category || "general").toLowerCase();

  if (age >= (minAge || 0) && age <= (maxAge || 120)) {
    parts.push(`age ${age}`);
  }
  if (!maxIncome || income <= maxIncome) {
    parts.push(`income ₹${income.toLocaleString("en-IN")}`);
  }
  if (categories && categories.length > 0 && !categories.includes("general")) {
    parts.push(`category: ${category}`);
  }

  return parts.length > 0
    ? `You qualify because of your ${parts.join(", ")}.`
    : "You meet all the eligibility criteria for this scheme.";
}

// ── Public API ─────────────────────────────────────────────────────────────────

/**
 * Run the rule engine across all schemes for a given user.
 *
 * @param {Object}   user    - { age, income, category, state }
 * @param {Object[]} schemes - Array of scheme objects
 * @returns {Object[]}       - Array of eligible schemes with reasons
 */
function checkEligibility(user, schemes) {
  const eligible = [];

  for (const scheme of schemes) {
    const result = evaluateScheme(user, scheme);
    if (result) {
      eligible.push(result);
    }
  }

  // Sort: schemes with more matching tags first (relevance ranking)
  return eligible.sort((a, b) => b.reasons.length - a.reasons.length);
}

module.exports = { checkEligibility, evaluateScheme };
