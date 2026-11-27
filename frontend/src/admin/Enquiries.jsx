import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Eye, Search } from "lucide-react";
import Loading from "../components/Loading";
import { ENQUIRY_STATUSES } from "../data/internshipOptions";
import useDebounce from "../hooks/useDebounce";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { listEnquiries } from "../services/enquiryService";
import { formatDate } from "../utils/format";
import Pagination from "./Pagination";
import StatusBadge from "./StatusBadge";

const PAGE_SIZE = 10;

export default function Enquiries() {
  useDocumentTitle("Contact enquiries");
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState(params.get("search") || "");
  const debounced = useDebounce(search);
  const status = params.get("status") || "";
  const page = Number(params.get("page") || 1);

  const [data, setData] = useState({ count: 0, results: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const update = (changes) =>
    setParams((current) => {
      const next = new URLSearchParams(current);
      Object.entries(changes).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)));
      if (!("page" in changes)) next.delete("page");
      return next;
    }, { replace: true });

  useEffect(() => {
    if (debounced !== (params.get("search") || "")) update({ search: debounced });
  }, [debounced]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    listEnquiries({ page, page_size: PAGE_SIZE, search: params.get("search") || undefined, status: status || undefined })
      .then((r) => !cancelled && (setData(r), setError("")))
      .catch(() => !cancelled && setError("Could not load enquiries."))
      .finally(() => !cancelled && setLoading(false));
    return () => { cancelled = true; };
  }, [params]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      <div className="admin-title"><div><h1>Contact Enquiries</h1><p>Enquiries sent from the website contact form.</p></div></div>

      <div className="toolbar" style={{ gridTemplateColumns: "2fr 1fr" }}>
        <div className="field">
          <label htmlFor="e-search">Search</label>
          <div className="search-wrap">
            <Search size={16} />
            <input id="e-search" type="text" placeholder="Name, email, phone or message"
              value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
        </div>
        <div className="field">
          <label htmlFor="e-status">Status</label>
          <select id="e-status" value={status} onChange={(e) => update({ status: e.target.value })}>
            <option value="">All statuses</option>
            {ENQUIRY_STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="table-wrap">
        <table className="data" style={{ minWidth: 800 }}>
          <thead>
            <tr><th>Name</th><th>Email</th><th>Phone</th><th>Service</th><th>Received</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {loading && <tr><td colSpan={7}><Loading text="Loading enquiries…" /></td></tr>}
            {!loading && data.results.length === 0 && <tr><td colSpan={7}><div className="empty-state">No enquiries found.</div></td></tr>}
            {!loading && data.results.map((row) => (
              <tr key={row.id}>
                <td><strong>{row.name}</strong></td>
                <td>{row.email}</td>
                <td>{row.phone}</td>
                <td>{row.service}</td>
                <td>{formatDate(row.created_at)}</td>
                <td><StatusBadge status={row.status} /></td>
                <td><Link className="btn btn-outline btn-sm" to={`/admin/enquiries/${row.id}`}><Eye size={15} /> View</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pagination page={page} pageSize={PAGE_SIZE} count={data.count} onPage={(p) => update({ page: p > 1 ? String(p) : "" })} />
    </>
  );
}
