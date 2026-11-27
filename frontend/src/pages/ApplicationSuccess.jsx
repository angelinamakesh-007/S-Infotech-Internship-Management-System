import { Navigate, useLocation, Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function ApplicationSuccess() {
  useDocumentTitle("Application received");
  const { state } = useLocation();

  let receipt = state;
  if (!receipt) {
    try {
      receipt = JSON.parse(sessionStorage.getItem("sinfotech_last_application"));
    } catch {
      receipt = null;
    }
  }
  if (!receipt?.reference_id) return <Navigate to="/internship" replace />;

  return (
    <section className="section">
      <div className="narrow">
        <div className="form-card success-panel">
          <div className="success-icon"><CheckCircle2 size={40} /></div>
          <h1 style={{ fontSize: "1.8rem" }}>Application received</h1>
          <p className="muted">
            Thank you, {receipt.full_name}. We have saved your application and sent a confirmation to your email address.
          </p>
          <div className="reference-box">
            <span>Your application reference number</span>
            <strong>{receipt.reference_id}</strong>
          </div>
          <p className="muted">Please keep this number. Our team will review your application and contact you.</p>
          <Link to="/" className="btn btn-primary">Back to home</Link>
        </div>
      </div>
    </section>
  );
}
