import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import FormField from "../components/FormField";
import SafeImage from "../components/SafeImage";
import { company } from "../data/siteContent";
import { useAuth } from "../hooks/useAuth";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function AdminLogin() {
  useDocumentTitle("Admin login");
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const destination = location.state?.from || "/admin";
  if (isAuthenticated) return <Navigate to={destination} replace />;

  const onChange = (event) => setForm((f) => ({ ...f, [event.target.name]: event.target.value }));

  const onSubmit = async (event) => {
    event.preventDefault();
    if (busy) return;
    if (!form.username.trim() || !form.password) {
      setError("Enter your username or email and your password.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      await login(form.username.trim(), form.password);
      navigate(destination, { replace: true });
    } catch (err) {
      if (!err.response) setError("Cannot reach the server. Check that the backend is running.");
      else if (err.response.status === 429) setError("Too many attempts. Please wait and try again.");
      else setError("Incorrect username/email or password, or this account has no admin access.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={onSubmit} noValidate>
        <div className="brand">
          <SafeImage src={company.logo} alt="" loading="eager" />
          <span className="brand-text">S Infotech<small>Admin portal</small></span>
        </div>
        <h1 style={{ fontSize: "1.5rem" }}>Sign in</h1>
        {error && <div className="alert alert-error" role="alert">{error}</div>}
        <FormField label="Username or email" name="username" autoComplete="username" autoFocus
          value={form.username} onChange={onChange} />
        <FormField label="Password" name="password" type="password" autoComplete="current-password"
          value={form.password} onChange={onChange} />
        <button className="btn btn-primary" type="submit" disabled={busy} style={{ width: "100%", marginTop: "0.5rem" }}>
          {busy ? (<><span className="spinner" /> Signing in…</>) : "Sign in"}
        </button>
      </form>
    </div>
  );
}
