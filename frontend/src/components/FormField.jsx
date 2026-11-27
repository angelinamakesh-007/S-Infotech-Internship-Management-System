/**
 * Label + input + error message in one reusable piece.
 * `as` may be "input" (default), "select" or "textarea".
 */
export default function FormField({
  label, name, error, hint, required = false, as = "input", options = [],
  className = "", children, ...inputProps
}) {
  const id = `field-${name}`;
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;
  const common = { id, name, "aria-invalid": !!error, "aria-describedby": describedBy, ...inputProps };

  let control;
  if (as === "select") {
    control = (
      <select {...common}>
        <option value="">Select…</option>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    );
  } else if (as === "textarea") {
    control = <textarea {...common} />;
  } else {
    control = <input {...common} />;
  }

  return (
    <div className={`field ${error ? "invalid" : ""} ${className}`}>
      <label htmlFor={id}>
        {label}
        {required && <span className="req" aria-hidden="true">*</span>}
      </label>
      {control}
      {children}
      {hint && !error && <p className="field-hint" id={`${id}-hint`}>{hint}</p>}
      {error && <p className="field-error" id={`${id}-error`} role="alert">{error}</p>}
    </div>
  );
}
