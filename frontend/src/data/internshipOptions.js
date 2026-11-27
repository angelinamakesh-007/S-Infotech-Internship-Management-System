/**
 * Dropdown options for the forms. They must match backend/internships/constants.py.
 *
 * NOTE: the original website lists no official internship domains, so the
 * domains are taken from the company's published services. Update when the
 * company confirms its internship tracks.
 */
export const DOMAINS = [
  "Software Development",
  "E-Commerce",
  "Mobile App Development",
  "Search Engine Optimization",
  "Digital Marketing",
  "Social Media Management",
  "Other",
];
export const MODES = ["Online", "Offline", "Hybrid"];
export const DURATIONS = ["1 month", "2 months", "3 months", "6 months"];
export const GENDERS = ["Male", "Female", "Other", "Prefer not to say"];
export const YEARS = ["1st year", "2nd year", "3rd year", "4th year", "Final year", "Graduated"];

export const SERVICE_OPTIONS = [
  "Software Development",
  "E-Commerce",
  "Social Media Management",
  "Search Engine Optimization",
  "Mobile App Development",
  "Digital Marketing",
  "Other",
];

export const STATUSES = [
  { value: "new", label: "New" },
  { value: "under_review", label: "Under Review" },
  { value: "shortlisted", label: "Shortlisted" },
  { value: "selected", label: "Selected" },
  { value: "rejected", label: "Rejected" },
];

export const ENQUIRY_STATUSES = [
  { value: "new", label: "New" },
  { value: "in_progress", label: "In Progress" },
  { value: "resolved", label: "Resolved" },
  { value: "closed", label: "Closed" },
];
