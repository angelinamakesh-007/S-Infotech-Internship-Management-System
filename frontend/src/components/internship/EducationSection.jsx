import FormField from "../FormField";
import { YEARS } from "../../data/internshipOptions";

export default function EducationSection({ values, errors, onChange }) {
  return (
    <section className="form-section" aria-labelledby="sec-edu">
      <h3 id="sec-edu">Educational information</h3>
      <div className="form-grid">
        <FormField label="College / University name" name="college" required className="full"
          value={values.college} onChange={onChange} error={errors.college} />
        <FormField label="Degree" name="degree" required placeholder="e.g. B.E., B.Sc., MCA"
          value={values.degree} onChange={onChange} error={errors.degree} />
        <FormField label="Department / Specialization" name="department" required
          value={values.department} onChange={onChange} error={errors.department} />
        <FormField label="Current year of study" name="year_of_study" as="select" options={YEARS} required
          value={values.year_of_study} onChange={onChange} error={errors.year_of_study} />
        <FormField label="Graduation year" name="graduation_year" type="number" required
          min={new Date().getFullYear() - 10} max={new Date().getFullYear() + 10}
          value={values.graduation_year} onChange={onChange} error={errors.graduation_year} />
      </div>
    </section>
  );
}
