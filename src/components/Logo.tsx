/**
 * The owner's mark, shared with thedevdesk.si: </> resting on a desk line. Here the tile is the accent blue and the
 * marks are white, so it reads on the night ground. Colours come from tokens (site.css, .mark-*).
 */
export function LogoMark() {
  return (
    <svg className="mark" viewBox="0 0 32 32" aria-hidden focusable="false">
      <rect className="mark-tile" width="32" height="32" rx="9" />
      <path className="mark-code" d="M11.5 9.5 7 14.5l4.5 5M20.5 9.5l4.5 5-4.5 5" />
      <path className="mark-desk" d="M18 8.5 14 20.5M6 25h20" />
    </svg>
  );
}
