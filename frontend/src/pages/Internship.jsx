import { Link } from "react-router-dom";
import ImageCard from "../components/ImageCard";
import PageHero from "../components/PageHero";
import SafeImage from "../components/SafeImage";
import SectionHeading from "../components/SectionHeading";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { internship } from "../data/siteContent";

export default function Internship() {
  useDocumentTitle("Internship");
  return (
    <>
      <PageHero title="Internship" text={internship.intro} />

      <section className="section">
        <div className="container">
          <div style={{ marginBottom: "2.5rem" }}>
            <Link to="/internship/apply" className="btn btn-primary btn-lg">Apply for Internship</Link>
          </div>
          <div className="grid grid-3">
            {internship.highlights.map((item) => (
              <ImageCard key={item.title} {...item} as="h4" />
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <SectionHeading title="Internship Gallery" text={internship.galleryIntro} />
          <div className="gallery">
            {internship.gallery.map((item) => (
              <figure key={item.title}>
                <SafeImage src={item.image} alt={item.title} />
                <figcaption>{item.title}</figcaption>
              </figure>
            ))}
          </div>
          <p style={{ marginTop: "2.5rem" }}>
            <Link to="/internship/apply" className="btn btn-primary btn-lg">Apply for Internship</Link>
          </p>
        </div>
      </section>
    </>
  );
}
