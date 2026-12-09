import Link from "next/link";
import { Beams } from "@/components/Beams";
import { SiteNav } from "@/components/SiteNav";
import "./home.css";

export default function NotFound() {
  return (
    <section className="hero night" aria-labelledby="nf-title" style={{ minHeight: "100svh" }}>
      <Beams variant="hero" />
      <SiteNav />
      <div className="container hero-body">
        <h1 id="nf-title" className="hero-title">
          This page doesn&apos;t exist.
        </h1>
        <p className="hero-text">The link may be old, or mistyped.</p>
        <div className="actions actions-center hero-actions">
          <Link className="btn btn-light" href="/">
            Go to the home page
          </Link>
        </div>
      </div>
    </section>
  );
}
