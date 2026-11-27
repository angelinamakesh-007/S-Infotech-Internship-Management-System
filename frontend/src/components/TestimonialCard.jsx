export default function TestimonialCard({ quote, name, location, initials }) {
  return (
    <figure className="quote-card" style={{ margin: 0 }}>
      <blockquote>“{quote}”</blockquote>
      <figcaption className="quote-by">
        <span className="avatar" aria-hidden="true">{initials}</span>
        <div>
          <strong>{name}</strong>
          <span>{location}</span>
        </div>
      </figcaption>
    </figure>
  );
}
