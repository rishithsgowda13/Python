/**
 * CATEGORIES available in the system.
 * Keep in sync with the backend scheme data.
 */
export const CATEGORIES = [
  { value: "general",  label: "General Citizen" },
  { value: "student",  label: "Student" },
  { value: "farmer",   label: "Farmer" },
  { value: "worker",   label: "Worker / Labourer" },
];

/**
 * INDIAN STATES for the optional location field.
 */
export const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
  "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Delhi", "Jammu and Kashmir", "Ladakh", "Puducherry",
];

/**
 * TAG COLOR MAP for visual variety on scheme cards.
 */
export const TAG_COLORS = {
  agriculture:       "bg-green-50 text-green-700 border-green-200",
  education:         "bg-blue-50 text-blue-700 border-blue-200",
  scholarship:       "bg-blue-50 text-blue-700 border-blue-200",
  health:            "bg-red-50 text-red-700 border-red-200",
  insurance:         "bg-red-50 text-red-700 border-red-200",
  housing:           "bg-amber-50 text-amber-700 border-amber-200",
  business:          "bg-purple-50 text-purple-700 border-purple-200",
  loan:              "bg-purple-50 text-purple-700 border-purple-200",
  entrepreneurship:  "bg-purple-50 text-purple-700 border-purple-200",
  pension:           "bg-slate-50 text-slate-700 border-slate-200",
  employment:        "bg-teal-50 text-teal-700 border-teal-200",
  rural:             "bg-lime-50 text-lime-700 border-lime-200",
  farmer:            "bg-green-50 text-green-700 border-green-200",
  student:           "bg-blue-50 text-blue-700 border-blue-200",
  default:           "bg-slate-50 text-slate-600 border-slate-200",
};

/**
 * Get the Tailwind classes for a given tag.
 */
export function getTagColor(tag) {
  return TAG_COLORS[tag] || TAG_COLORS.default;
}

/**
 * Format a number as Indian currency string.
 * e.g.  500000 → "₹5,00,000"
 */
export function formatINR(amount) {
  if (amount === undefined || amount === null) return "";
  return `₹${Number(amount).toLocaleString("en-IN")}`;
}
