export default function SectionHeading({ title, text, center = false }) {
  return (
    <div className={`section-head ${center ? "center" : ""}`}>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}
