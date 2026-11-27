import { FileText } from "lucide-react";

export default function ResumeSection({ resume, error, onChange }) {
  return (
    <section className="form-section" aria-labelledby="sec-resume">
      <h3 id="sec-resume">Resume</h3>
      <div className={`field ${error ? "invalid" : ""}`}>
        <span className="field-label" id="resume-label">
          Upload your resume (PDF, max 5 MB)<span className="req" aria-hidden="true">*</span>
        </span>
        <div className="file-drop">
          <input
            id="field-resume"
            name="resume"
            type="file"
            accept="application/pdf,.pdf"
            aria-labelledby="resume-label"
            aria-invalid={!!error}
            aria-describedby={error ? "field-resume-error" : undefined}
            onChange={onChange}
          />
          {resume && !error && (
            <p className="field-hint" style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
              <FileText size={16} /> {resume.name} ({(resume.size / 1024).toFixed(0)} KB)
            </p>
          )}
        </div>
        {error && <p className="field-error" id="field-resume-error" role="alert">{error}</p>}
      </div>
    </section>
  );
}
