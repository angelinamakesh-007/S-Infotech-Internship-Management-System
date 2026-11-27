import { Link } from "react-router-dom";
import ImageCard from "../components/ImageCard";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { aboutText, services } from "../data/siteContent";

export default function Services() {
  useDocumentTitle("Services");
  return (
    <>
      <PageHero title="Our Services" text={aboutText.intro} />
      <section className="section">
        <div className="container">
          <div className="grid grid-3">
            {services.map((service) => (
              <ImageCard key={service.title} {...service}>
                <Link
                  to={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="btn btn-outline btn-sm"
                >
                  Enquire about this service
                </Link>
              </ImageCard>
            ))}
          </div>
          <div style={{ marginTop: "3rem" }}>
            <CtaBand title="Need something specific?" text="Tell us about your project and we will get back to you.">
              <Link to="/contact" className="btn btn-light btn-lg">Get In Touch</Link>
            </CtaBand>
          </div>
        </div>
      </section>
    </>
  );
}
