import { useNavigate } from "react-router-dom";
import useApplicationForm from "../../hooks/useApplicationForm";
import DeclarationSection from "./DeclarationSection";
import EducationSection from "./EducationSection";
import InternshipSection from "./InternshipSection";
import PersonalSection from "./PersonalSection";
import ResumeSection from "./ResumeSection";

/** Assembles the sections; all logic lives in useApplicationForm. */
export default function ApplicationForm() {
  const navigate = useNavigate();
  const form = useApplicationForm();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const receipt = await form.submit();
    if (receipt) {
      sessionStorage.setItem("sinfotech_last_application", JSON.stringify(receipt));
      navigate("/internship/success", { replace: true, state: receipt });
    }
  };

  const { values, errors } = form;

  return (
    <form className="form-card" onSubmit={handleSubmit} noValidate>
      {form.formError && <div className="alert alert-error" role="alert">{form.formError}</div>}

      <PersonalSection values={values} errors={errors} onChange={form.handleChange} />
      <EducationSection values={values} errors={errors} onChange={form.handleChange} />
      <InternshipSection values={values} errors={errors} onChange={form.handleChange} />
      <ResumeSection resume={form.resume} error={errors.resume} onChange={form.handleResume} />
      <DeclarationSection values={values} errors={errors} onChange={form.handleChange} />

      <button type="submit" className="btn btn-primary btn-lg" disabled={form.submitting}>
        {form.submitting ? (<><span className="spinner" /> Submitting…</>) : "Submit application"}
      </button>
    </form>
  );
}
