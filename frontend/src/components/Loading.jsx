export default function Loading({ text = "Loading…" }) {
  return (
    <div className="loading-block" role="status">
      <span className="spinner dark" />
      <span>{text}</span>
    </div>
  );
}
