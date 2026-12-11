"use client";

import { useEffect, useState } from "react";

/** The home page headline. The last word isn't in LINES: it's typed in after the rest has come in. */
const LINES = [["From", "the"], ["database", "to"], ["the"]];
const TYPED = "button.";
const TEXT = "From the database to the button.";

/** Letters that rise in, 28ms apart, as in home.css. */
const RISING = LINES.flat().join("").length;
/** When the caret shows up, when it starts typing, and the delay between keys. */
const CARET_AT = 150 + RISING * 28 + 500;
const TYPE_AT = CARET_AT + 650;
const KEY_MS = 80;

type Phase = "rise" | "caret" | "typing" | "typed" | "done";

/**
 * The letters rise in one after another, then a caret types the last word in the serif. Without JavaScript the
 * finished headline shows at once (home.css), and the same goes for reduced motion.
 */
export function HeroTitle() {
  const [phase, setPhase] = useState<Phase>("rise");
  const [count, setCount] = useState(0);

  useEffect(() => {
    // home.css shows the finished headline for reduced motion, so there's nothing to play.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers: number[] = [];
    const at = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));
    at(CARET_AT, () => setPhase("caret"));
    at(TYPE_AT, () => setPhase("typing"));
    for (let i = 1; i <= TYPED.length; i++) at(TYPE_AT + i * KEY_MS, () => setCount(i));
    const typedAt = TYPE_AT + TYPED.length * KEY_MS;
    at(typedAt + 100, () => setPhase("typed"));
    at(typedAt + 450, () => setPhase("done"));
    return () => timers.forEach(clearTimeout);
  }, []);

  let n = 0;
  const caret =
    phase === "rise" ? null : (
      <span className={`caret${phase === "typing" ? " caret-typing" : ""}${phase === "done" ? " caret-gone" : ""}`} />
    );

  return (
    <h1 id="hero-title" className={`hero-title hero-type${phase === "done" ? " typed" : ""}`} aria-label={TEXT}>
      {LINES.map((words, l) => (
        <span key={l} className="line" aria-hidden>
          {words.map((word, w) => (
            <span key={w}>
              {w > 0 ? " " : null}
              <span className="w">
                {[...word].map((c, i) => (
                  <span key={i} className="rise" style={{ "--n": n++ } as React.CSSProperties}>
                    {c}
                  </span>
                ))}
              </span>
            </span>
          ))}
          {l === LINES.length - 1 ? (
            <>
              {" "}
              <em className="serif">
                {[...TYPED].map((c, i) => (
                  <span key={i}>
                    {i === count ? caret : null}
                    <span className={i < count ? "key on" : "key"}>{c}</span>
                  </span>
                ))}
                {count === TYPED.length ? caret : null}
              </em>
            </>
          ) : null}
        </span>
      ))}
    </h1>
  );
}
