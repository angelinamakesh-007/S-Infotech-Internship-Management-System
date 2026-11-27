import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import Loading from "../components/Loading";
import { STATUSES } from "../data/internshipOptions";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { downloadApplicationsCsv, getStats } from "../services/dashboardService";
import { DomainBars } from "./Dashboard";

export default function Reports() {
  useDocumentTitle("Reports");
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    getStats().then(setStats).catch(() => setError("Could not load report data."));
  }, []);

  const exportCsv = async () => {
    setBusy(true);
    try {
      await downloadApplicationsCsv();
    } catch {
      setError("The CSV export failed. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  if (error && !stats) return <div className="alert alert-error">{error}</div>;
  if (!stats) return <Loading />;

  const a = stats.applications;
  const maxMonth = Math.max(1, ...stats.by_month.map((m) => m.total));

  return (
    <>
      <div className="admin-title">
        <div><h1>Reports</h1><p>Summary of internship applications.</p></div>
        <button className="btn btn-primary" onClick={exportCsv} disabled={busy}>
          {busy ? <span className="spinner" /> : <Download size={18} />} Export applications (CSV)
        </button>
      </div>
      {error && <div className="alert alert-error">{error}</div>}

      <div className="panel-grid">
        <div className="panel">
          <h2>By status</h2>
          {STATUSES.map(({ value, label }) => (
            <div className="bar-row" key={value}>
              <span>{label}</span>
              <div className="bar-track"><div className="bar-fill" style={{ width: `${(a[value] / (a.total || 1)) * 100}%` }} /></div>
              <span className="count">{a[value]}</span>
            </div>
          ))}
        </div>
        <div className="panel">
          <h2>By domain</h2>
          <DomainBars rows={stats.by_domain} total={a.total} />
        </div>
        <div className="panel">
          <h2>By internship mode</h2>
          {stats.by_mode.length === 0 && <p className="muted">No data yet.</p>}
          {stats.by_mode.map((row) => (
            <div className="bar-row" key={row.mode}>
              <span>{row.mode}</span>
              <div className="bar-track"><div className="bar-fill" style={{ width: `${(row.total / (a.total || 1)) * 100}%` }} /></div>
              <span className="count">{row.total}</span>
            </div>
          ))}
        </div>
        <div className="panel">
          <h2>Applications per month</h2>
          {stats.by_month.length === 0 && <p className="muted">No data yet.</p>}
          {stats.by_month.map((row) => (
            <div className="bar-row" key={row.month}>
              <span>{row.month}</span>
              <div className="bar-track"><div className="bar-fill" style={{ width: `${(row.total / maxMonth) * 100}%` }} /></div>
              <span className="count">{row.total}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
