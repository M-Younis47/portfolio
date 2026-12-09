/**
 * The site's signature: diagonal beams of the accent blue, fading into the night. Pure CSS (site.css, .beams), still,
 * decorative only. "hero" is the full set behind the headline; "end" is a smaller pair behind the closing call.
 */
export function Beams({ variant = "hero" }: { variant?: "hero" | "end" }) {
  const count = variant === "hero" ? 5 : 2;
  return (
    <div className={`beams beams-${variant}`} aria-hidden>
      {Array.from({ length: count }, (_, i) => (
        <span key={i} className={`beam beam-${i + 1}`} />
      ))}
      <span className="beams-fade" />
    </div>
  );
}
