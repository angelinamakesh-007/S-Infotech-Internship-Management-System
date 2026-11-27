import { useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import FormField from "./FormField";
import { SERVICE_OPTIONS } from "../data/internshipOptions";
import { submitEnquiry } from "../services/enquiryService";
import { apiFieldErrors, apiMessage, isEmail, isMobile } from "../utils/validation";

const EMPTY = { name: "", email: "", phone: "", service: "", message: "", budget: "", website: "" };

export default function ContactForm() {
  const [searchParams] = useSearchParams();
  const preselected = SERVICE_OPTIONS.includes(searchParams.get("service")) ? searchParams.get("service") : "";
  const [values, setValues] = useState({ ...EMPTY, service: preselected });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const lock = useRef(false);

  const onChange = (event) => {
    const { name, value } = event.target;
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((e) => ({ ...e, [name]: undefined }));
  };

  const validate = () => {
    const found = {};
    if (!values.name.trim()) found.name = "Enter your name.";
    if (!values.email.trim()) found.email = "Enter your email address.";
    else if (!isEmail(values.email)) found.email = "Enter a valid email address.";
    if (!values.phone.trim()) found.phone = "Enter your phone number.";
    else if (!isMobile(values.phone)) found.phone = "Enter a valid phone number (10 to 15 digits).";
    if (!values.service) found.service = "Select the service you need.";
    if (values.message.trim().length < 10) found.message = "Describe your project in at least 10 characters.";
    return found;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (lock.current) return;
    setFormError("");
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length) return;

    lock.current = true;
    setSubmitting(true);
    try {
      await submitEnquiry(values);
      setSent(true);
      setValues(EMPTY);
    } catch (error) {
      setErrors(apiFieldErrors(error));
      setFormError(apiMessage(error, "We could not send your enquiry. Please try again."));
    } finally {
      lock.current = false;
      setSubmitting(false);
    }
  };

  if (sent) {
    return (
      <div className="form-card success-panel">
        <div className="success-icon"><CheckCircle2 size={38} /></div>
        <h3>Enquiry received</h3>
        <p className="muted">Thank you. Our team will get back to you using the details you provided.</p>
        <button className="btn btn-outline" onClick={() => setSent(false)}>Send another enquiry</button>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={handleSubmit} noValidate>
      <h3>Send us an enquiry</h3>
      {formError && <div className="alert alert-error" role="alert">{formError}</div>}
      <div className="form-grid">
        <FormField label="Name" name="name" required autoComplete="name" value={values.name} onChange={onChange} error={errors.name} />
        <FormField label="Email" name="email" type="email" required autoComplete="email" value={values.email} onChange={onChange} error={errors.email} />
        <FormField label="Phone number" name="phone" type="tel" required autoComplete="tel" value={values.phone} onChange={onChange} error={errors.phone} />
        <FormField label="Service required" name="service" as="select" options={SERVICE_OPTIONS} required value={values.service} onChange={onChange} error={errors.service} />
        <FormField label="Project description" name="message" as="textarea" rows={5} required className="full" value={values.message} onChange={onChange} error={errors.message} />
        <FormField label="Budget (optional)" name="budget" className="full" placeholder="e.g. ₹50,000" value={values.budget} onChange={onChange} error={errors.budget} />
      </div>
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="c-website">Website</label>
        <input id="c-website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={onChange} />
      </div>
      <button type="submit" className="btn btn-primary" disabled={submitting} style={{ marginTop: "0.5rem" }}>
        {submitting ? (<><span className="spinner" /> Sending…</>) : "Send enquiry"}
      </button>
    </form>
  );
}
