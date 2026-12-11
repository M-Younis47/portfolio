import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";
import "./home.css";

export default function NotFound() {
  return (
    <section className="hero night nf" aria-labelledby="nf-title">
      <span className="glow glow-hero" aria-hidden />
      <SiteNav />
      <div className="container nf-body">
        <h1 id="nf-title" className="hero-title">
          This page doesn&apos;t <em className="serif">exist.</em>
        </h1>
        <p className="hero-text">The link may be old, or mistyped.</p>
        <div className="actions hero-actions">
          <Link className="btn btn-accent" href="/">
            Go to the home page <span className="arr" aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
