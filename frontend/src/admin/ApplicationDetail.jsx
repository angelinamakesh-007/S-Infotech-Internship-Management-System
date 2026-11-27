import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Download, MessageCircle, RefreshCw, Trash2 } from "lucide-react";
import Loading from "../components/Loading";
import { STATUSES } from "../data/internshipOptions";
import { useAuth } from "../hooks/useAuth";
import useDocumentTitle from "../hooks/useDocumentTitle";
import {
  addApplicationNote, deleteApplication, downloadResume, getApplication,
  resendApplicationEmails, updateApplicationStatus,
} from "../services/internshipService";
import { formatDate } from "../utils/format";
import { apiMessage } from "../utils/validation";
import { applicantWhatsappLink, internshipMessage } from "../utils/whatsapp";
import ConfirmDialog from "./ConfirmDialog";
import StatusBadge from "./StatusBadge";

const Fact = ({ label, children }) => (
  <>
    <dt>{label}</dt>
    <dd>{children || "—"}</dd>
  </>
);

export default function ApplicationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [app, setApp] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [pendingStatus, setPendingStatus] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState("");
  const [confirm, setConfirm] = useState(null); // "reject" | "delete" | null

  useDocumentTitle(app ? app.reference_id : "Application");

  const load = useCallback(() => {
    getApplication(id)
      .then((data) => { setApp(data); setPendingStatus(data.status); })
      .catch((err) => setError(err.response?.status === 404 ? "Application not found." : "Could not load this application."));
  }, [id]);

  useEffect(load, [load]);

  const run = async (name, action, success) => {
    setBusy(name); setMessage(""); setError("");
    try {
      await action();
      if (success) setMessage(success);
    } catch (err) {
      setError(apiMessage(err));
    } finally {
      setBusy("");
    }
  };

  const saveStatus = () =>
    run("status", async () => {
      const updated = await updateApplicationStatus(id, pendingStatus);
      setApp(updated);
    }, "Status updated.");

  const onSaveStatusClick = () => (pendingStatus === "rejected" && app.status !== "rejected" ? setConfirm("reject") : saveStatus());

  const addNote = (event) => {
    event.preventDefault();
    if (!note.trim()) return;
    run("note", async () => {
      await addApplicationNote(id, note);
      setNote("");
      load();
    }, "Note added.");
  };

  if (error && !app) return <div className="alert alert-error">{error}</div>;
  if (!app) return <Loading />;

  const emailFailed = app.admin_email_status === "failed" || app.applicant_email_status === "failed";

  return (
    <>
      <Link to="/admin/applications" className="back-link"><ArrowLeft size={18} /> Back to applications</Link>
      <div className="admin-title">
        <div>
          <h1>{app.full_name}</h1>
          <p><span className="ref">{app.reference_id}</span> · Submitted {formatDate(app.created_at, true)}</p>
        </div>
        <StatusBadge status={app.status} />
      </div>

      {message && <div className="alert alert-success" role="status">{message}</div>}
      {error && <div className="alert alert-error" role="alert">{error}</div>}

      <div className="detail-grid">
        <div>
          <div className="panel">
            <h2>Personal information</h2>
            <dl className="facts">
              <Fact label="Full name">{app.full_name}</Fact>
              <Fact label="Email"><a href={`mailto:${app.email}`}>{app.email}</a></Fact>
              <Fact label="Mobile">{app.mobile}</Fact>
              <Fact label="Date of birth">{app.date_of_birth && formatDate(app.date_of_birth)}</Fact>
              <Fact label="Gender">{app.gender}</Fact>
              <Fact label="City">{app.city}</Fact>
            </dl>
          </div>

          <div className="panel">
            <h2>Educational details</h2>
            <dl className="facts">
              <Fact label="College / University">{app.college}</Fact>
              <Fact label="Degree">{app.degree}</Fact>
              <Fact label="Department">{app.department}</Fact>
              <Fact label="Year of study">{app.year_of_study}</Fact>
              <Fact label="Graduation year">{app.graduation_year}</Fact>
            </dl>
          </div>

          <div className="panel">
            <h2>Internship preferences</h2>
            <dl className="facts">
              <Fact label="Domain">{app.domain}</Fact>
              <Fact label="Mode">{app.mode}</Fact>
              <Fact label="Duration">{app.duration}</Fact>
              <Fact label="Expected start">{app.expected_start_date && formatDate(app.expected_start_date)}</Fact>
              <Fact label="Reason for applying"><span style={{ whiteSpace: "pre-wrap" }}>{app.reason}</span></Fact>
              <Fact label="Skills & interests"><span style={{ whiteSpace: "pre-wrap" }}>{app.skills}</span></Fact>
              <Fact label="Declarations">
                Accuracy: {app.consent_accuracy ? "agreed" : "no"} · Privacy: {app.consent_privacy ? "agreed" : "no"}
              </Fact>
            </dl>
          </div>
        </div>

        <aside>
          <div className="panel">
            <h2>Actions</h2>
            <div className="stack">
              <button className="btn btn-primary" disabled={!app.has_resume || busy === "resume"}
                onClick={() => run("resume", () => downloadResume(app.id, app.reference_id))}>
                {busy === "resume" ? <span className="spinner" /> : <Download size={18} />} Download resume (PDF)
              </button>
              <a className="btn btn-whatsapp" target="_blank" rel="noopener noreferrer"
                href={applicantWhatsappLink(app.mobile, internshipMessage(app.reference_id))}>
                <MessageCircle size={18} /> Open WhatsApp chat
              </a>
              <p className="field-hint" style={{ margin: 0 }}>
                Opens WhatsApp with a prefilled message. Nothing is sent until you press send there.
              </p>
            </div>
          </div>

          <div className="panel">
            <h2>Application status</h2>
            <div className="field">
              <label htmlFor="status">Change status</label>
              <select id="status" value={pendingStatus} onChange={(e) => setPendingStatus(e.target.value)}>
                {STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
            </div>
            <button className="btn btn-primary" style={{ marginTop: "0.8rem" }}
              disabled={pendingStatus === app.status || busy === "status"} onClick={onSaveStatusClick}>
              {busy === "status" ? <span className="spinner" /> : "Update status"}
            </button>
            {app.status_logs.length > 0 && (
              <>
                <h3 style={{ marginTop: "1.4rem", fontSize: "1rem" }}>History</h3>
                <ul className="timeline">
                  {app.status_logs.map((log, i) => (
                    <li key={i}>
                      <StatusBadge status={log.old_status} /> → <StatusBadge status={log.new_status} />
                      <small>{log.changed_by_name} · {formatDate(log.changed_at, true)}</small>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          <div className="panel">
            <h2>Internal notes</h2>
            <form onSubmit={addNote} className="stack">
              <div className="field">
                <label htmlFor="note" className="sr-only">New note</label>
                <textarea id="note" rows={3} placeholder="Add a note (not visible to the applicant)"
                  value={note} onChange={(e) => setNote(e.target.value)} />
              </div>
              <button className="btn btn-outline btn-sm" type="submit" disabled={!note.trim() || busy === "note"}>
                {busy === "note" ? <span className="spinner dark" /> : "Add note"}
              </button>
            </form>
            <div style={{ marginTop: "1rem" }}>
              {app.notes.length === 0 && <p className="muted">No notes yet.</p>}
              {app.notes.map((n) => (
                <div className="note-item" key={n.id}>
                  <span style={{ whiteSpace: "pre-wrap" }}>{n.text}</span>
                  <small>{n.author_name} · {formatDate(n.created_at, true)}</small>
                </div>
              ))}
            </div>
          </div>

          <div className="panel">
            <h2>Email notifications</h2>
            <p style={{ marginBottom: "0.4rem" }}>Admin email: <StatusBadge status={app.admin_email_status} /></p>
            <p>Applicant email: <StatusBadge status={app.applicant_email_status} /></p>
            {app.email_last_error && <p className="field-error">{app.email_last_error}</p>}
            {(emailFailed || app.admin_email_status === "pending" || app.applicant_email_status === "pending") && (
              <button className="btn btn-outline btn-sm" disabled={busy === "email"}
                onClick={() => run("email", async () => { await resendApplicationEmails(id); load(); }, "Email retry finished. Check the statuses above.")}>
                {busy === "email" ? <span className="spinner dark" /> : <RefreshCw size={15} />} Retry sending
              </button>
            )}
          </div>

          {user?.is_superuser && (
            <div className="panel">
              <h2>Danger zone</h2>
              <p className="muted">Permanently removes this application and its resume. Only superusers can do this.</p>
              <button className="btn btn-danger btn-sm" onClick={() => setConfirm("delete")}><Trash2 size={15} /> Delete application</button>
            </div>
          )}
        </aside>
      </div>

      <ConfirmDialog
        open={confirm === "reject"} danger title="Reject this application?"
        message={`${app.full_name}'s application will be marked as Rejected. You can change the status again later.`}
        confirmLabel="Mark as rejected" busy={busy === "status"}
        onCancel={() => setConfirm(null)}
        onConfirm={async () => { await saveStatus(); setConfirm(null); }}
      />
      <ConfirmDialog
        open={confirm === "delete"} danger title="Delete permanently?"
        message="This removes the application, notes and resume from the system. This cannot be undone."
        confirmLabel="Delete forever" busy={busy === "delete"}
        onCancel={() => setConfirm(null)}
        onConfirm={() => run("delete", async () => { await deleteApplication(id); navigate("/admin/applications", { replace: true }); })}
      />
    </>
  );
}
