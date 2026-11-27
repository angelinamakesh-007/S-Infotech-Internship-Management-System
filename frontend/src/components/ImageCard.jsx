import SafeImage from "./SafeImage";

/** Generic card with an image on top. `children` renders extra content (buttons, lists). */
export default function ImageCard({ image, title, description, as: Heading = "h3", children }) {
  return (
    <article className="card hoverable">
      {image && (
        <div className="card-media">
          <SafeImage src={image} alt={title} />
        </div>
      )}
      <div className="card-body">
        <Heading>{title}</Heading>
        {description && <p>{description}</p>}
        {children}
      </div>
    </article>
  );
}
