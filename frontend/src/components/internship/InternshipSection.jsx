import FormField from "../FormField";
import { DOMAINS, DURATIONS, MODES } from "../../data/internshipOptions";

export default function InternshipSection({ values, errors, onChange }) {
  return (
    <section className="form-section" aria-labelledby="sec-int">
      <h3 id="sec-int">Internship information</h3>
      <div className="form-grid">
        <FormField label="Internship domain" name="domain" as="select" options={DOMAINS} required
          value={values.domain} onChange={onChange} error={errors.domain} />
        <FormField label="Preferred internship mode" name="mode" as="select" options={MODES}
          value={values.mode} onChange={onChange} error={errors.mode} />
        <FormField label="Preferred duration" name="duration" as="select" options={DURATIONS}
          value={values.duration} onChange={onChange} error={errors.duration} />
        <FormField label="Expected start date" name="expected_start_date" type="date"
          value={values.expected_start_date} onChange={onChange} error={errors.expected_start_date} />
        <FormField label="Reason for applying" name="reason" as="textarea" className="full" rows={4}
          value={values.reason} onChange={onChange} error={errors.reason} />
        <FormField label="Skills and technical interests" name="skills" as="textarea" className="full" rows={3}
          placeholder="e.g. HTML, CSS, Python, SEO, graphic design"
          value={values.skills} onChange={onChange} error={errors.skills} />
      </div>
    </section>
  );
}
