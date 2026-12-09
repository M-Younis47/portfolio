import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { SiteFooter } from "@/components/SiteFooter";
import { emailHref, profileLinks, SITE } from "@/lib/site";
import "./contact.css";

export const metadata: Metadata = {
  title: "Contact",
  description: `Start a project or offer a role. ${SITE.availability}`,
  alternates: { canonical: "/contact/" },
};

/** The contact page: the form, and the plain ways to reach me beside it. */
export default function ContactPage() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <PageHero
        id="contact-title"
        title="Tell me about it."
        summary="A project to build or a role to fill. I'll reply with questions or a rough plan."
      />

      <main id="main">
        <section className="day section" aria-label="Contact form">
          <div className="container contact">
            <ContactForm />
            <aside className="contact-side" aria-labelledby="direct-title">
              <h2 id="direct-title" className="contact-side-title">
                Or reach me directly
              </h2>
              <ul className="contact-links">
                <li>
                  <span className="contact-label">Email</span>
                  <a href={emailHref}>{SITE.email}</a>
                </li>
                {profileLinks.map((p) => (
                  <li key={p.label}>
                    <span className="contact-label">{p.label}</span>
                    <a href={p.href} target="_blank" rel="noopener">
                      {p.href.replace(/\/$/, "").split("/").pop()}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="contact-where">{SITE.location}, UTC+5.</p>
            </aside>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
