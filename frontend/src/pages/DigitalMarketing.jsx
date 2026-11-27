import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import ImageCard from "../components/ImageCard";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import CtaBand from "../components/CtaBand";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { contact, digitalMarketing as dm } from "../data/siteContent";

export default function DigitalMarketing() {
  useDocumentTitle("Digital Marketing");
  return (
    <>
      <PageHero title={dm.title} text={dm.intro} />

      <section className="section">
        <div className="container">
          <SectionHeading title={dm.aboutHeading} text={dm.about} />
          <div className="grid grid-3">
            {dm.services.map((item) => (
              <ImageCard key={item.title} image={item.image} title={item.title} description={item.description}>
                <ul className="checklist">
                  {item.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </ImageCard>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <SectionHeading title="Why Choose Us" />
          <ul className="checklist grid grid-2" style={{ gap: "0.6rem 2rem" }}>
            {dm.whyChooseUs.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading title="Service Packages" />
          <div className="grid grid-3">
            {dm.packages.map((plan) => (
              <article className="plan" key={plan.name}>
                <h3>{plan.name}</h3>
                <ul className="checklist">
                  {plan.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
                <p className="note">{plan.note}</p>
              </article>
            ))}
          </div>
          <div style={{ marginTop: "3rem" }}>
            <CtaBand title={dm.ctaHeading} text={dm.ctaText}>
              <a href={`tel:${contact.mainPhone.replace(/\s/g, "")}`} className="btn btn-light btn-lg">
                <Phone size={18} /> Contact Us
              </a>
              <Link to="/contact" className="btn btn-ghost-light btn-lg">Send an enquiry</Link>
            </CtaBand>
          </div>
        </div>
      </section>
    </>
  );
}
