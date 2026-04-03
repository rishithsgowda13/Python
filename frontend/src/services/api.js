/**
 * SchemeSnap API service
 * Centralizes all HTTP communication with the backend.
 */

const BASE_URL = import.meta.env.VITE_API_URL || "/api";

/**
 * Check scheme eligibility for a given user profile.
 * @param {{ age: number, income: number, category: string, state?: string }} userData
 * @returns {Promise<{ count: number, results: object[] }>}
 */
export async function checkEligibility(userData) {
  const response = await fetch(`${BASE_URL}/check`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    throw new Error(errData.error || `Server error: ${response.status}`);
  }

  return response.json();
}

/**
 * Fetch all available schemes (for browsing).
 * @returns {Promise<{ count: number, schemes: object[] }>}
 */
export async function fetchAllSchemes() {
  const response = await fetch(`${BASE_URL}/schemes`);
  if (!response.ok) throw new Error("Failed to fetch schemes.");
  return response.json();
}
