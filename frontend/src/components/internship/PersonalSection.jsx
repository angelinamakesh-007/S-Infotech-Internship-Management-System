import FormField from "../FormField";
import { GENDERS } from "../../data/internshipOptions";

export default function PersonalSection({ values, errors, onChange }) {
  return (
    <section className="form-section" aria-labelledby="sec-personal">
      <h3 id="sec-personal">Personal information</h3>
      <div className="form-grid">
        <FormField label="Full name" name="full_name" required autoComplete="name"
          value={values.full_name} onChange={onChange} error={errors.full_name} />
        <FormField label="Email address" name="email" type="email" required autoComplete="email"
          value={values.email} onChange={onChange} error={errors.email} />
        <FormField label="Mobile number" name="mobile" type="tel" required autoComplete="tel"
          hint="Used for WhatsApp / phone follow-up. Example: 9876543210"
          value={values.mobile} onChange={onChange} error={errors.mobile} />
        <FormField label="Date of birth" name="date_of_birth" type="date"
          value={values.date_of_birth} onChange={onChange} error={errors.date_of_birth} />
        <FormField label="Gender" name="gender" as="select" options={GENDERS}
          value={values.gender} onChange={onChange} error={errors.gender} />
        <FormField label="City" name="city" autoComplete="address-level2"
          value={values.city} onChange={onChange} error={errors.city} />
      </div>
    </section>
  );
}
