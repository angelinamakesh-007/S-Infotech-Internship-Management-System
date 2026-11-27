export default function CtaBand({ title, text, children, tone = "blue" }) {
  return (
    <div className={`cta-band ${tone === "navy" ? "navy" : ""}`}>
      <div>
        <h2>{title}</h2>
        {text && <p>{text}</p>}
      </div>
      <div style={{ display: "flex", gap: "0.7rem", flexWrap: "wrap" }}>{children}</div>
    </div>
  );
}
