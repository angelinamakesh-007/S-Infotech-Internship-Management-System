import { Link } from "react-router-dom";
import ImageCard from "../components/ImageCard";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { portfolio } from "../data/siteContent";

export default function Portfolio() {
  useDocumentTitle("Portfolio");
  return (
    <>
      <PageHero
        title="Our Portfolio"
        text="Explore our successful projects and see how we've helped businesses transform their digital presence."
      />
      <section className="section">
        <div className="container">
          <div className="grid grid-3">
            {portfolio.map((project) => (
              <ImageCard key={project.title} {...project} />
            ))}
          </div>
          <div style={{ marginTop: "3rem" }}>
            <CtaBand title="Have a project in mind?">
              <Link to="/contact" className="btn btn-light btn-lg">Contact us</Link>
            </CtaBand>
          </div>
        </div>
      </section>
    </>
  );
}
