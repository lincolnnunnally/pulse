import { Link } from "@tanstack/react-router";

export const LEGAL_UPDATED = "December 23, 2026";
const CONTACT = "lincoln@unitedundergod.org";

export type LegalSection = { heading: string; paragraphs?: string[]; items?: string[] };

/** Shared layout for /privacy and /terms. Keep the words true to what the app does today. */
export function LegalPage({
  title,
  intro,
  sections,
  other,
}: {
  title: string;
  intro: string[];
  sections: LegalSection[];
  other: "privacy" | "terms";
}) {
  return (
    <div className="page-shell max-w-2xl py-10 sm:py-14">
      <h1 className="font-display text-3xl font-semibold tracking-tight">{title}</h1>
      <p className="mt-2 text-sm text-fg-subtle">Last updated {LEGAL_UPDATED}</p>
      {intro.map((text) => (
        <p key={text} className="mt-3 text-sm leading-relaxed text-fg-muted">
          {text}
        </p>
      ))}
      {sections.map((s) => (
        <section key={s.heading} className="mt-8">
          <h2 className="font-display text-xl font-semibold">{s.heading}</h2>
          {s.paragraphs?.map((text) => (
            <p key={text} className="mt-3 text-sm leading-relaxed text-fg-muted">
              {text}
            </p>
          ))}
          {s.items ? (
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-fg-muted">
              {s.items.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}
      <section className="mt-8">
        <h2 className="font-display text-xl font-semibold">Contact</h2>
        <p className="mt-3 text-sm leading-relaxed text-fg-muted">
          Write to{" "}
          <a className="font-medium text-accent" href={`mailto:${CONTACT}`}>
            {CONTACT}
          </a>
          . See also our{" "}
          {other === "privacy" ? (
            <Link to="/privacy" className="font-medium text-accent">Privacy Policy</Link>
          ) : (
            <Link to="/terms" className="font-medium text-accent">Terms of Use</Link>
          )}
          .
        </p>
      </section>
    </div>
  );
}
