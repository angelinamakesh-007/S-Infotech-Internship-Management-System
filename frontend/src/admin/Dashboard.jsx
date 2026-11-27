import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Loading from "../components/Loading";
import { STATUSES } from "../data/internshipOptions";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { getStats } from "../services/dashboardService";

export default function Dashboard() {
  useDocumentTitle("Dashboard");
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getStats().then(setStats).catch(() => setError("Could not load dashboard statistics."));
  }, []);

  if (error) return <div className="alert alert-error">{error}</div>;
  if (!stats) return <Loading />;

  const a = stats.applications;
  return (
    <>
      <div className="admin-title">
        <div>
          <h1>Dashboard</h1>
          <p>Live figures from the database.</p>
        </div>
        <Link to="/admin/applications" className="btn btn-primary">View applications</Link>
      </div>

      <div className="stat-grid">
        <div className="stat-card s-total"><div className="num">{a.total}</div><div className="label">Total applications</div></div>
        {STATUSES.map(({ value, label }) => (
          <Link key={value} to={`/admin/applications?status=${value}`} style={{ textDecoration: "none" }}>
            <div className={`stat-card s-${value}`}>
              <div className="num">{a[value]}</div>
              <div className="label">{label === "New" ? "New applications" : label}</div>
            </div>
          </Link>
        ))}
      </div>

      <div className="panel-grid">
        <div className="panel">
          <h2>Applications by domain</h2>
          <DomainBars rows={stats.by_domain} total={a.total} />
        </div>
        <div className="panel">
          <h2>Contact enquiries</h2>
          <div className="stat-grid" style={{ marginBottom: 0 }}>
            <div className="stat-card"><div className="num">{stats.enquiries.total}</div><div className="label">Total enquiries</div></div>
            <Link to="/admin/enquiries?status=new" style={{ textDecoration: "none" }}>
              <div className="stat-card s-new"><div className="num">{stats.enquiries.new}</div><div className="label">New enquiries</div></div>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export function DomainBars({ rows, total }) {
  if (!rows.length) return <p className="muted">No applications yet.</p>;
  return rows.map((row) => (
    <div className="bar-row" key={row.domain}>
      <span>{row.domain}</span>
      <div className="bar-track"><div className="bar-fill" style={{ width: `${(row.total / (total || 1)) * 100}%` }} /></div>
      <span className="count">{row.total}</span>
    </div>
  ));
}
