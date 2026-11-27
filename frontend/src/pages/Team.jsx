import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import SafeImage from "../components/SafeImage";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { team } from "../data/siteContent";

export default function Team() {
  useDocumentTitle("Our Team");
  return (
    <>
      <PageHero title="Our Team" text="The people behind S Infotech." />
      <section className="section">
        <div className="container">
          {team.length === 0 ? (
            <div className="notice">
              <strong>Team details to be supplied</strong>
              The original S Infotech website does not publish team member information, so none has been added.
              Add each person to <code>team</code> in <code>src/data/siteContent.js</code> to show them here.
              <p style={{ marginTop: "0.8rem", marginBottom: 0 }}>
                Want to join us? <Link to="/internship">See our internship program</Link>.
              </p>
            </div>
          ) : (
            <div className="grid grid-3">
              {team.map((person) => (
                <article key={person.name} className="card">
                  {person.photo && <div className="card-media"><SafeImage src={person.photo} alt={person.name} /></div>}
                  <div className="card-body">
                    <h3>{person.name}</h3>
                    <p>{person.role}</p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
