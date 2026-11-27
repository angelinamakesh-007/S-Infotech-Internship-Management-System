import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { company } from "../data/siteContent";
import SafeImage from "./SafeImage";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/digital-marketing", label: "Digital Marketing" },
  { to: "/team", label: "Our Team" },
  { to: "/internship", label: "Internship" },
  { to: "/contact", label: "Contact Us" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // Close the mobile menu after navigating.
  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <header className="site-header">
      <div className="container">
        <Link to="/" className="brand" aria-label="S Infotech home">
          <SafeImage src={company.logo} alt="" loading="eager" />
          <span className="brand-text">
            Sudhan Infotech
            <small>Pvt Ltd · S Infotech</small>
          </span>
        </Link>

        <button
          className="menu-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>

        <nav className={`nav ${open ? "open" : ""}`} aria-label="Main navigation">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className="nav-link">
              {link.label}
            </NavLink>
          ))}
          <Link to="/internship/apply" className="btn btn-primary btn-sm">
            Apply for Internship
          </Link>
        </nav>
      </div>
    </header>
  );
}
