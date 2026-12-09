"use client";

import { useState, useSyncExternalStore } from "react";
import { SERVICES } from "@/lib/content";
import { SITE } from "@/lib/site";

const TOPICS = [
  ...SERVICES.map((s) => ({ value: s.slug, label: s.title })),
  { value: "role", label: "A full-time or contract role" },
  { value: "other", label: "Something else" },
];

// The query string doesn't change while the page is open, so there's nothing to subscribe to.
const subscribeNever = () => () => {};

function topicFromUrl() {
  const wanted = new URLSearchParams(window.location.search).get("for");
  return wanted && TOPICS.some((t) => t.value === wanted) ? wanted : null;
}

const BUDGETS = ["Not sure yet", "Under $1,000", "$1,000 to $5,000", "$5,000 to $15,000", "Over $15,000"];
const TIMELINES = ["As soon as possible", "Within a month", "In 1 to 3 months", "Just exploring"];

/**
 * The contact form. The site is static, so sending opens the visitor's email app with everything filled in. Without
 * JavaScript the browser's own mailto form does the same, less neatly. To receive messages on a server instead, post
 * the same fields to an endpoint in onSubmit.
 */
export function ContactForm() {
  // ?for=<service slug> or ?for=role picks the starting topic, from the "Hire me" and service-page buttons. The page
  // is prerendered without it, so it's read in the browser; the visitor's own pick wins after that.
  const fromUrl = useSyncExternalStore(subscribeNever, topicFromUrl, () => null);
  const [picked, setTopic] = useState<string | null>(null);
  const topic = picked ?? fromUrl ?? TOPICS[0].value;

  const isRole = topic === "role";

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const topicLabel = TOPICS.find((t) => t.value === topic)?.label ?? topic;
    const lines = [
      `Name: ${get("name")}`,
      get("company") ? `Company: ${get("company")}` : "",
      `About: ${topicLabel}`,
      isRole ? "" : `Budget: ${get("budget")}`,
      `When: ${get("timeline")}`,
      "",
      get("message"),
    ].filter((line, i, all) => line !== "" || all[i - 1] !== "");
    const subject = isRole ? `A role for you, from ${get("name")}` : `${topicLabel}, from ${get("name")}`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
  }

  return (
    <form className="form" action={`mailto:${SITE.email}`} method="post" encType="text/plain" onSubmit={onSubmit}>
      <div className="form-row">
        <div className="field">
          <label htmlFor="f-name">Your name</label>
          <input id="f-name" name="name" type="text" autoComplete="name" required />
        </div>
        <div className="field">
          <label htmlFor="f-company">
            Company <span className="field-opt">(optional)</span>
          </label>
          <input id="f-company" name="company" type="text" autoComplete="organization" />
        </div>
      </div>

      <div className="field">
        <label htmlFor="f-topic">What is it about?</label>
        <select id="f-topic" name="topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
          {TOPICS.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </div>

      <div className="form-row">
        {isRole ? null : (
          <div className="field">
            <label htmlFor="f-budget">Budget</label>
            <select id="f-budget" name="budget" defaultValue={BUDGETS[0]}>
              {BUDGETS.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
          </div>
        )}
        <div className="field">
          <label htmlFor="f-timeline">{isRole ? "Start date" : "When do you need it?"}</label>
          <select id="f-timeline" name="timeline" defaultValue={TIMELINES[0]}>
            {TIMELINES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="f-message">{isRole ? "About the role and the team" : "What are you building?"}</label>
        <textarea id="f-message" name="message" rows={6} required />
      </div>

      <div className="form-foot">
        <button className="btn btn-dark" type="submit">
          Open in my email app
        </button>
        <p className="form-note">
          Your email app opens with this filled in, ready to send to {SITE.email}.
        </p>
      </div>
    </form>
  );
}
