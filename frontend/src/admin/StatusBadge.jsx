import { ENQUIRY_STATUSES, STATUSES } from "../data/internshipOptions";

const LABELS = Object.fromEntries([...STATUSES, ...ENQUIRY_STATUSES].map((s) => [s.value, s.label]));

/** Colour-coded status pill. Works for application, enquiry and email statuses. */
export default function StatusBadge({ status }) {
  const label = LABELS[status] || status.charAt(0).toUpperCase() + status.slice(1);
  return <span className={`badge badge-${status}`}>{label}</span>;
}
