import { Link } from "react-router-dom";

export default function DeclarationSection({ values, errors, onChange }) {
  return (
    <section className="form-section" aria-labelledby="sec-decl">
      <h3 id="sec-decl">Declaration</h3>

      <div className={`check ${errors.consent_accuracy ? "invalid" : ""}`}>
        <input id="consent_accuracy" name="consent_accuracy" type="checkbox"
          checked={values.consent_accuracy} onChange={onChange}
          aria-invalid={!!errors.consent_accuracy} />
        <label htmlFor="consent_accuracy">
          I declare that the information submitted in this application is accurate and complete.
          <span className="req" aria-hidden="true">*</span>
          {errors.consent_accuracy && <span className="field-error" role="alert"> {errors.consent_accuracy}</span>}
        </label>
      </div>

      <div className={`check ${errors.consent_privacy ? "invalid" : ""}`}>
        <input id="consent_privacy" name="consent_privacy" type="checkbox"
          checked={values.consent_privacy} onChange={onChange}
          aria-invalid={!!errors.consent_privacy} />
        <label htmlFor="consent_privacy">
          I consent to S Infotech storing and using my personal details and resume to process my internship
          application.<span className="req" aria-hidden="true">*</span>
          {errors.consent_privacy && <span className="field-error" role="alert"> {errors.consent_privacy}</span>}
        </label>
      </div>

      {/* Honeypot field: hidden from people, bots tend to fill it in. */}
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off"
          value={values.website} onChange={onChange} />
      </div>
    </section>
  );
}
