import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { BarChart3, LayoutDashboard, LogOut, Mail, Menu, Users } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { company } from "../data/siteContent";
import SafeImage from "../components/SafeImage";

const items = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/applications", label: "Internship Applications", icon: Users },
  { to: "/admin/enquiries", label: "Contact Enquiries", icon: Mail },
  { to: "/admin/reports", label: "Reports", icon: BarChart3 },
];

export default function AdminLayout() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/admin/login", { replace: true });
  };

  return (
    <div className="admin-shell">
      <aside className={`admin-sidebar ${open ? "open" : ""}`}>
        <div className="admin-brand">
          <SafeImage src={company.logo} alt="" loading="eager" />
          S Infotech Admin
        </div>
        <nav className="admin-nav" aria-label="Admin navigation">
          {items.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} onClick={() => setOpen(false)}>
              <Icon size={19} /> {label}
            </NavLink>
          ))}
          <button type="button" onClick={handleLogout} style={{ marginTop: "auto" }}>
            <LogOut size={19} /> Logout
          </button>
        </nav>
        <div className="admin-user">
          <strong>{user?.full_name}</strong>
          {user?.email}
        </div>
      </aside>

      <div className="admin-main">
        <div className="admin-topbar">
          <button type="button" aria-label="Open menu" onClick={() => setOpen((v) => !v)}>
            <Menu size={24} />
          </button>
          S Infotech Admin
        </div>
        <div className="admin-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
