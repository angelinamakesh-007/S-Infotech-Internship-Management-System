import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import ContactForm from "../components/ContactForm";
import PageHero from "../components/PageHero";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { contact } from "../data/siteContent";
import { companyWhatsappLink } from "../utils/whatsapp";

const tel = (value) => `tel:${value.replace(/\s/g, "")}`;

export default function Contact() {
  useDocumentTitle("Contact Us");
  return (
    <>
      <PageHero title="Get In Touch" text="Ready to transform your business with innovative technology solutions? Contact us today." />

      <section className="section">
        <div className="container contact-layout">
          <div>
            <h2>Contact Information</h2>
            <ul className="contact-list">
              <li>
                <span className="ico"><MapPin size={20} /></span>
                <div><strong>Address</strong>{contact.branchOffice.address}</div>
              </li>
              <li>
                <span className="ico"><Phone size={20} /></span>
                <div><strong>Phone</strong><a href={tel(contact.mainPhone)}>{contact.mainPhone}</a></div>
              </li>
              <li>
                <span className="ico"><Mail size={20} /></span>
                <div>
                  <strong>HR Contact</strong>
                  <a href={`mailto:${contact.hrEmail}`}>{contact.hrEmail}</a><br />
                  <a href={tel(contact.hrPhone)}>{contact.hrPhone}</a>
                </div>
              </li>
              <li>
                <span className="ico"><Clock size={20} /></span>
                <div>
                  <strong>Business Hours</strong>
                  {contact.hours.map((row) => <div key={row.days}>{row.days}: {row.time}</div>)}
                </div>
              </li>
              <li>
                <span className="ico"><MapPin size={20} /></span>
                <div><strong>{contact.headOffice.label}</strong>{contact.headOffice.address}</div>
              </li>
            </ul>
            <a href={companyWhatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
              <MessageCircle size={20} /> Chat on WhatsApp
            </a>
            <iframe
              className="map-frame"
              style={{ marginTop: "1.5rem" }}
              title="S Infotech location map"
              src={contact.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
