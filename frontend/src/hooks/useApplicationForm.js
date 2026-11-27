import { useCallback, useRef, useState } from "react";
import { submitApplication } from "../services/internshipService";
import { apiFieldErrors, apiMessage, isEmail, isMobile, resumeError } from "../utils/validation";

const INITIAL_VALUES = {
  full_name: "", email: "", mobile: "", date_of_birth: "", gender: "", city: "",
  college: "", degree: "", department: "", year_of_study: "", graduation_year: "",
  domain: "", mode: "", duration: "", expected_start_date: "", reason: "", skills: "",
  consent_accuracy: false, consent_privacy: false,
  website: "", // honeypot: must stay empty
};

const REQUIRED = {
  full_name: "Enter your full name.",
  email: "Enter your email address.",
  mobile: "Enter your mobile number.",
  college: "Enter your college or university name.",
  degree: "Enter your degree.",
  department: "Enter your department or specialization.",
  year_of_study: "Select your current year of study.",
  graduation_year: "Enter your graduation year.",
  domain: "Select an internship domain.",
};

/** Validates the whole form and returns { field: message }. */
export function validateApplication(values, resume) {
  const errors = {};
  Object.entries(REQUIRED).forEach(([field, message]) => {
    if (!String(values[field]).trim()) errors[field] = message;
  });

  if (!errors.email && !isEmail(values.email)) errors.email = "Enter a valid email address.";
  if (!errors.mobile && !isMobile(values.mobile)) {
    errors.mobile = "Enter a valid mobile number (10 to 15 digits).";
  }
  if (!errors.graduation_year) {
    const year = Number(values.graduation_year);
    const now = new Date().getFullYear();
    if (!Number.isInteger(year) || year < now - 10 || year > now + 10) {
      errors.graduation_year = "Enter a valid graduation year.";
    }
  }
  if (values.date_of_birth && new Date(values.date_of_birth) >= new Date()) {
    errors.date_of_birth = "Date of birth must be in the past.";
  }

  const fileProblem = resumeError(resume);
  if (fileProblem) errors.resume = fileProblem;

  if (!values.consent_accuracy) errors.consent_accuracy = "Please confirm the information is accurate.";
  if (!values.consent_privacy) errors.consent_privacy = "Please accept the privacy consent.";
  return errors;
}

/** All state and behaviour of the internship application form. */
export default function useApplicationForm() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [resume, setResume] = useState(null);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const lockRef = useRef(false); // blocks double clicks / double submits

  const setValue = useCallback((name, value) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => (current[name] ? { ...current, [name]: undefined } : current));
  }, []);

  const handleChange = (event) => {
    const { name, type, checked, value } = event.target;
    setValue(name, type === "checkbox" ? checked : value);
  };

  const handleResume = (event) => {
    const file = event.target.files?.[0] || null;
    setResume(file);
    setErrors((current) => ({ ...current, resume: file ? resumeError(file) || undefined : undefined }));
  };

  /** Returns the saved receipt ({ reference_id, ... }) or null if it failed. */
  const submit = async () => {
    if (lockRef.current) return null;
    setFormError("");

    const found = validateApplication(values, resume);
    setErrors(found);
    if (Object.keys(found).length) {
      setFormError("Please correct the highlighted fields and try again.");
      requestAnimationFrame(() =>
        document.querySelector("[aria-invalid='true'], .check.invalid input")?.focus()
      );
      return null;
    }

    lockRef.current = true;
    setSubmitting(true);
    try {
      return await submitApplication(values, resume);
    } catch (error) {
      const serverErrors = apiFieldErrors(error);
      setErrors(serverErrors);
      setFormError(
        Object.keys(serverErrors).length
          ? "Please correct the highlighted fields and try again."
          : apiMessage(error, "We could not submit your application. Please try again.")
      );
      return null;
    } finally {
      lockRef.current = false;
      setSubmitting(false);
    }
  };

  return { values, resume, errors, formError, submitting, handleChange, handleResume, submit };
}
