import { Link } from "react-router-dom";
import { Facebook, Globe, Instagram, Linkedin, MessageCircle } from "lucide-react";
import { company, contact, services, socialLinks } from "../data/siteContent";
import SafeImage from "./SafeImage";

const icons = { Facebook, LinkedIn: Linkedin, Instagram, WhatsApp: MessageCircle, Google: Globe };

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <SafeImage src={company.logo} alt="Sudhan Infotech logo" />
            <h4>{company.name}</h4>
            <p>{company.footerTagline}</p>
            <div className="social">
              {socialLinks.map(({ name, url }) => {
                const Icon = icons[name] || Globe;
                return (
                  <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name}>
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/portfolio">Portfolio</Link></li>
              <li><Link to="/digital-marketing">Digital Marketing</Link></li>
              <li><Link to="/internship">Internship</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4>Services</h4>
            <ul>
              {services.map((service) => (
                <li key={service.title}><Link to="/services">{service.title}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Contact</h4>
            <ul>
              <li>{contact.branchOffice.address}</li>
              <li><a href={`tel:${contact.mainPhone.replace(/\s/g, "")}`}>{contact.mainPhone}</a></li>
            </ul>
            <h4 style={{ marginTop: "1.2rem" }}>Head Office</h4>
            <ul>
              <li>{contact.headOffice.address}</li>
              <li><a href={`tel:${contact.headOffice.phone.replace(/\s/g, "")}`}>{contact.headOffice.phone}</a></li>
              <li><a href={`mailto:${contact.hrEmail}`}>{contact.hrEmail}</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">© Sudhan Infotech. All rights reserved.</div>
      </div>
    </footer>
  );
}
