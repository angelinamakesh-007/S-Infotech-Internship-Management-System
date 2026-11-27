/** Small, reusable validation helpers used by the public forms. */

export const MAX_RESUME_BYTES = 5 * 1024 * 1024;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const isEmail = (value) => EMAIL_PATTERN.test(String(value).trim());

/** 10-15 digits, optional leading +, spaces/dashes allowed. */
export function isMobile(value) {
  const cleaned = String(value).replace(/[\s\-()]/g, "");
  return /^\+?\d{10,15}$/.test(cleaned);
}

/** Returns an error message or "" if the file is a valid PDF under 5 MB. */
export function resumeError(file) {
  if (!file) return "Please upload your resume (PDF).";
  if (!file.name.toLowerCase().endsWith(".pdf") || (file.type && file.type !== "application/pdf")) {
    return "Only PDF files are accepted.";
  }
  if (file.size > MAX_RESUME_BYTES) return "The resume must be 5 MB or smaller.";
  return "";
}

/** Turn a Django error payload into { field: "message" }. */
export function apiFieldErrors(error) {
  const errors = error?.response?.data?.errors;
  if (!errors || typeof errors !== "object") return {};
  const result = {};
  Object.entries(errors).forEach(([field, messages]) => {
    result[field] = Array.isArray(messages) ? messages.join(" ") : String(messages);
  });
  return result;
}

export function apiMessage(error, fallback = "Something went wrong. Please try again.") {
  if (!error.response) return "Cannot reach the server. Check your connection and try again.";
  if (error.response.status === 429) return "Too many attempts. Please wait a while and try again.";
  return error.response.data?.message || fallback;
}
