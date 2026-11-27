import { useCallback, useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowDown, ArrowUp, ArrowUpDown, Eye, Search } from "lucide-react";
import Loading from "../components/Loading";
import { DOMAINS, STATUSES } from "../data/internshipOptions";
import useDebounce from "../hooks/useDebounce";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { listApplications } from "../services/internshipService";
import { formatDate } from "../utils/format";
import Pagination from "./Pagination";
import StatusBadge from "./StatusBadge";

const PAGE_SIZE = 10;

const COLUMNS = [
  { key: "reference_id", label: "Reference ID" },
  { key: "full_name", label: "Applicant", sort: "full_name" },
  { key: "email", label: "Email" },
  { key: "mobile", label: "Mobile" },
  { key: "college", label: "College", sort: "college" },
  { key: "department", label: "Department" },
  { key: "domain", label: "Domain", sort: "domain" },
  { key: "created_at", label: "Submitted", sort: "created_at" },
  { key: "status", label: "Status", sort: "status" },
];

export default function Applications() {
  useDocumentTitle("Internship applications");
  // Filters live in the URL so a filtered view can be bookmarked / opened from the dashboard.
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState(params.get("search") || "");
  const debouncedSearch = useDebounce(search);

  const status = params.get("status") || "";
  const domain = params.get("domain") || "";
  const dateFrom = params.get("date_from") || "";
  const dateTo = params.get("date_to") || "";
  const ordering = params.get("ordering") || "-created_at";
  const page = Number(params.get("page") || 1);

  const [data, setData] = useState({ count: 0, results: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const update = useCallback((changes) => {
    setParams((current) => {
      const next = new URLSearchParams(current);
      Object.entries(changes).forEach(([key, value]) => (value ? next.set(key, value) : next.delete(key)));
      if (!("page" in changes)) next.delete("page"); // any filter change returns to page 1
      return next;
    }, { replace: true });
  }, [setParams]);

  useEffect(() => {
    if (debouncedSearch !== (params.get("search") || "")) update({ search: debouncedSearch });
  }, [debouncedSearch]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    listApplications({
      page, page_size: PAGE_SIZE, ordering,
      search: params.get("search") || undefined,
      status: status || undefined, domain: domain || undefined,
      date_from: dateFrom || undefined, date_to: dateTo || undefined,
    })
      .then((result) => !cancelled && (setData(result), setError("")))
      .catch(() => !cancelled && setError("Could not load applications."))
      .finally(() => !cancelled && setLoading(false));
    return () => { cancelled = true; };
  }, [params]); // eslint-disable-line react-hooks/exhaustive-deps

  const toggleSort = (field) => update({ ordering: ordering === field ? `-${field}` : field });
  const clearFilters = () => { setSearch(""); setParams({}, { replace: true }); };
  const hasFilters = search || status || domain || dateFrom || dateTo;

  return (
    <>
      <div className="admin-title">
        <div><h1>Internship Applications</h1><p>Search, filter and review submitted applications.</p></div>
      </div>

      <div className="toolbar">
        <div className="field">
          <label htmlFor="f-search">Search</label>
          <div className="search-wrap">
            <Search size={16} />
            <input id="f-search" type="text" placeholder="Name, email or reference ID"
              value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
        </div>
        <div className="field">
          <label htmlFor="f-domain">Domain</label>
          <select id="f-domain" value={domain} onChange={(e) => update({ domain: e.target.value })}>
            <option value="">All domains</option>
            {DOMAINS.map((d) => <option key={d}>{d}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="f-status">Status</label>
          <select id="f-status" value={status} onChange={(e) => update({ status: e.target.value })}>
            <option value="">All statuses</option>
            {STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="f-from">Submitted from</label>
          <input id="f-from" type="date" value={dateFrom} onChange={(e) => update({ date_from: e.target.value })} />
        </div>
        <div className="field">
          <label htmlFor="f-to">Submitted to</label>
          <input id="f-to" type="date" value={dateTo} onChange={(e) => update({ date_to: e.target.value })} />
        </div>
        <button className="btn btn-outline btn-sm" onClick={clearFilters} disabled={!hasFilters}>Clear</button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              {COLUMNS.map((col) => {
                const active = ordering === col.sort || ordering === `-${col.sort}`;
                const Icon = !active ? ArrowUpDown : ordering.startsWith("-") ? ArrowDown : ArrowUp;
                return (
                  <th key={col.key} aria-sort={active ? (ordering.startsWith("-") ? "descending" : "ascending") : undefined}>
                    {col.sort ? (
                      <button onClick={() => toggleSort(col.sort)}>{col.label} <Icon size={14} /></button>
                    ) : col.label}
                  </th>
                );
              })}
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading && <tr><td colSpan={COLUMNS.length + 1}><Loading text="Loading applications…" /></td></tr>}
            {!loading && data.results.length === 0 && (
              <tr><td colSpan={COLUMNS.length + 1}>
                <div className="empty-state">{hasFilters ? "No applications match these filters." : "No applications have been submitted yet."}</div>
              </td></tr>
            )}
            {!loading && data.results.map((row) => (
              <tr key={row.id}>
                <td className="ref">{row.reference_id}</td>
                <td><strong>{row.full_name}</strong></td>
                <td>{row.email}</td>
                <td>{row.mobile}</td>
                <td>{row.college}</td>
                <td>{row.department}</td>
                <td>{row.domain}</td>
                <td>{formatDate(row.created_at)}</td>
                <td><StatusBadge status={row.status} /></td>
                <td>
                  <div className="row-actions">
                    <Link className="btn btn-outline btn-sm" to={`/admin/applications/${row.id}`}><Eye size={15} /> View</Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination page={page} pageSize={PAGE_SIZE} count={data.count} onPage={(p) => update({ page: p > 1 ? String(p) : "" })} />
    </>
  );
}
