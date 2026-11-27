import { Link } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import CtaBand from "../components/CtaBand";
import ImageCard from "../components/ImageCard";
import SafeImage from "../components/SafeImage";
import SectionHeading from "../components/SectionHeading";
import TestimonialCard from "../components/TestimonialCard";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { aboutText, company, digitalMarketing, portfolio, services, testimonials } from "../data/siteContent";
import { companyWhatsappLink } from "../utils/whatsapp";

export default function Home() {
  useDocumentTitle("");

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <h1>{company.tagline}</h1>
            <p className="lead">{aboutText.intro}</p>
            <div className="hero-actions">
              <Link to="/services" className="btn btn-light btn-lg">Explore Our Services</Link>
              <Link to="/contact" className="btn btn-ghost-light btn-lg">Get In Touch</Link>
            </div>
            <div className="powered">
              <span>Powered by</span>
              {company.poweredBy.map((item) => (
                <SafeImage key={item.name} src={item.image} alt={item.name} loading="eager" />
              ))}
            </div>
          </div>
          <div className="hero-media">
            <SafeImage src={company.heroImage} alt="S Infotech team at work" loading="eager" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading title="Our Services" text={aboutText.body} />
          <div className="grid grid-3">
            {services.map((service) => (
              <ImageCard key={service.title} {...service} />
            ))}
          </div>
          <p style={{ marginTop: "2rem" }}>
            <Link to="/services" className="btn btn-outline">See all services</Link>
          </p>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <SectionHeading
            title="Our Portfolio"
            text="Explore our successful projects and see how we've helped businesses transform their digital presence."
          />
          <div className="grid grid-3">
            {portfolio.slice(0, 3).map((project) => (
              <ImageCard key={project.title} {...project} />
            ))}
          </div>
          <p style={{ marginTop: "2rem" }}>
            <Link to="/portfolio" className="btn btn-outline">View full portfolio</Link>
          </p>
        </div>
      </section>

      <section className="section tint">
        <div className="container">
          <SectionHeading title="Digital Marketing" text={digitalMarketing.homeSummary} />
          <div className="grid grid-3">
            {digitalMarketing.services.map((item) => (
              <ImageCard key={item.title} image={item.image} title={item.title} description={item.homeDescription} />
            ))}
          </div>
          <p style={{ marginTop: "2rem" }}>
            <Link to="/digital-marketing" className="btn btn-primary">Read More</Link>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            title="What Our Clients Say"
            text="Hear from businesses that have transformed their operations with our technology solutions."
          />
          <div className="grid grid-3">
            {testimonials.map((item) => (
              <TestimonialCard key={item.name} {...item} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ display: "grid", gap: "1.5rem" }}>
          <CtaBand
            title="Start your internship with S Infotech"
            text="Work on live projects under the guidance of experienced mentors."
          >
            <Link to="/internship/apply" className="btn btn-light btn-lg">Apply for Internship</Link>
            <Link to="/internship" className="btn btn-ghost-light btn-lg">Learn more</Link>
          </CtaBand>
          <CtaBand
            tone="navy"
            title="Ready to transform your business with innovative technology solutions?"
            text="Contact us today."
          >
            <Link to="/contact" className="btn btn-light btn-lg">Contact us</Link>
            <a href={companyWhatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-lg">
              <MessageCircle size={20} /> WhatsApp
            </a>
          </CtaBand>
        </div>
      </section>
    </>
  );
}
