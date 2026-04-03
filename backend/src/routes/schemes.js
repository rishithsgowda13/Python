const express  = require("express");
const router   = express.Router();
const { checkEligibility } = require("../engine/ruleEngine");
const schemes  = require("../data/schemes.json");

/**
 * POST /api/check
 *
 * Body: { age: number, income: number, category: string, state?: string }
 *
 * Response:
 * {
 *   count: number,
 *   results: [{ name, benefit, reasons, reasonSummary, applyLink, ministry, tags }]
 * }
 */
router.post("/check", (req, res) => {
  const { age, income, category, state } = req.body;

  // ── Input validation ──────────────────────────────────────────────────────
  const errors = [];

  if (age === undefined || age === null || age === "") {
    errors.push("age is required.");
  } else if (isNaN(Number(age)) || Number(age) < 0 || Number(age) > 120) {
    errors.push("age must be a number between 0 and 120.");
  }

  if (income === undefined || income === null || income === "") {
    errors.push("income is required.");
  } else if (isNaN(Number(income)) || Number(income) < 0) {
    errors.push("income must be a non-negative number.");
  }

  if (!category || category.trim() === "") {
    errors.push("category is required.");
  }

  if (errors.length > 0) {
    return res.status(400).json({ error: "Validation failed.", details: errors });
  }

  // ── Run rule engine ────────────────────────────────────────────────────────
  const user = {
    age:      Number(age),
    income:   Number(income),
    category: category.trim().toLowerCase(),
    state:    (state || "").trim(),
  };

  try {
    const eligible = checkEligibility(user, schemes);

    return res.json({
      count:   eligible.length,
      results: eligible,
    });
  } catch (err) {
    console.error("[/api/check] Rule engine error:", err);
    return res.status(500).json({ error: "Internal server error while processing eligibility." });
  }
});

/**
 * GET /api/schemes
 * Returns all schemes (for browsing / admin purposes).
 */
router.get("/schemes", (req, res) => {
  return res.json({
    count:   schemes.length,
    schemes: schemes.map(({ id, name, description, ministry, tags, applyLink }) => ({
      id, name, description, ministry, tags, applyLink,
    })),
  });
});

/**
 * GET /api/health
 * Liveness probe for deployment platforms.
 */
router.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString(), service: "SchemeSnap API" });
});

module.exports = router;
