import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, MessageCircle } from "lucide-react";
import Loading from "../components/Loading";
import { ENQUIRY_STATUSES } from "../data/internshipOptions";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { getEnquiry, updateEnquiry } from "../services/enquiryService";
import { formatDate } from "../utils/format";
import { apiMessage } from "../utils/validation";
import { applicantWhatsappLink } from "../utils/whatsapp";
import StatusBadge from "./StatusBadge";

export default function EnquiryDetail() {
  useDocumentTitle("Enquiry");
  const { id } = useParams();
  const [enquiry, setEnquiry] = useState(null);
  const [status, setStatus] = useState("");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    getEnquiry(id)
      .then((data) => { setEnquiry(data); setStatus(data.status); setNotes(data.admin_notes); })
      .catch(() => setError("Could not load this enquiry."));
  }, [id]);

  const save = async () => {
    setSaving(true); setMessage(""); setError("");
    try {
      const updated = await updateEnquiry(id, { status, admin_notes: notes });
      setEnquiry(updated);
      setMessage("Changes saved.");
    } catch (err) {
      setError(apiMessage(err));
    } finally {
      setSaving(false);
    }
  };

  if (error && !enquiry) return <div className="alert alert-error">{error}</div>;
  if (!enquiry) return <Loading />;

  const waMessage = `Hello ${enquiry.name}, this is S Infotech regarding your enquiry about ${enquiry.service}.`;

  return (
    <>
      <Link to="/admin/enquiries" className="back-link"><ArrowLeft size={18} /> Back to enquiries</Link>
      <div className="admin-title">
        <div><h1>{enquiry.name}</h1><p>Received {formatDate(enquiry.created_at, true)}</p></div>
        <StatusBadge status={enquiry.status} />
      </div>
      {message && <div className="alert alert-success" role="status">{message}</div>}
      {error && <div className="alert alert-error" role="alert">{error}</div>}

      <div className="detail-grid">
        <div className="panel">
          <h2>Enquiry</h2>
          <dl className="facts">
            <dt>Name</dt><dd>{enquiry.name}</dd>
            <dt>Email</dt><dd><a href={`mailto:${enquiry.email}`}>{enquiry.email}</a></dd>
            <dt>Phone</dt><dd>{enquiry.phone}</dd>
            <dt>Service required</dt><dd>{enquiry.service}</dd>
            <dt>Budget</dt><dd>{enquiry.budget || "—"}</dd>
            <dt>Project description</dt><dd style={{ whiteSpace: "pre-wrap" }}>{enquiry.message}</dd>
          </dl>
        </div>

        <aside>
          <div className="panel">
            <h2>Contact client</h2>
            <a className="btn btn-whatsapp" target="_blank" rel="noopener noreferrer"
              href={applicantWhatsappLink(enquiry.phone, waMessage)}>
              <MessageCircle size={18} /> Open WhatsApp chat
            </a>
            <p className="field-hint">Opens WhatsApp with a prefilled message. Nothing is sent until you press send there.</p>
          </div>
          <div className="panel">
            <h2>Status & notes</h2>
            <div className="stack">
              <div className="field">
                <label htmlFor="enq-status">Status</label>
                <select id="enq-status" value={status} onChange={(e) => setStatus(e.target.value)}>
                  {ENQUIRY_STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                </select>
              </div>
              <div className="field">
                <label htmlFor="enq-notes">Internal notes</label>
                <textarea id="enq-notes" rows={5} value={notes} onChange={(e) => setNotes(e.target.value)} />
              </div>
              <button className="btn btn-primary" onClick={save} disabled={saving}>
                {saving ? <span className="spinner" /> : "Save changes"}
              </button>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
