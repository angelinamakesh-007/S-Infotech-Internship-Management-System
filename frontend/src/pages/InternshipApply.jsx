import PageHero from "../components/PageHero";
import ApplicationForm from "../components/internship/ApplicationForm";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function InternshipApply() {
  useDocumentTitle("Apply for Internship");
  return (
    <>
      <PageHero
        title="Apply for an internship"
        text="Fill in the form below. Fields marked * are required. You will receive a reference number and a confirmation email."
      />
      <section className="section" style={{ paddingTop: "2.5rem" }}>
        <div className="narrow" style={{ width: "min(860px, 100% - 2rem)" }}>
          <ApplicationForm />
        </div>
      </section>
    </>
  );
}
