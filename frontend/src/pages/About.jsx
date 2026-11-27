import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import SafeImage from "../components/SafeImage";
import SectionHeading from "../components/SectionHeading";
import ImageCard from "../components/ImageCard";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { aboutText, company, projectsWeBuildFor } from "../data/siteContent";

export default function About() {
  useDocumentTitle("About Us");
  return (
    <>
      <PageHero title="About S Infotech" text={`Established in ${company.established}.`} />

      <section className="section">
        <div className="container hero-grid" style={{ alignItems: "start" }}>
          <div>
            <h2>Who we are</h2>
            <p>{aboutText.intro}</p>
            <p>{aboutText.body}</p>
            <p className="pull-quote">“{aboutText.quote}”</p>
          </div>
          <div className="hero-media" style={{ background: "var(--blue-light)" }}>
            <SafeImage src={company.heroImage} alt="S Infotech" />
          </div>
        </div>
      </section>

      {/* MISSING: mission / vision / company history / achievements - not published on the original
          website. Sections are intentionally omitted until the company supplies the text. */}

      <section className="section alt">
        <div className="container">
          <SectionHeading title="Projects We Build For" text={projectsWeBuildFor.intro} />
          <div className="grid grid-3">
            {projectsWeBuildFor.items.map((item) => (
              <ImageCard key={item.title} {...item} />
            ))}
          </div>
          <p style={{ marginTop: "2rem" }}>
            <Link to="/contact" className="btn btn-primary">Talk to us about your project</Link>
          </p>
        </div>
      </section>
    </>
  );
}
