import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { WaitlistForm } from "@/components/waitlist-form";

export const metadata: Metadata = pageMeta({
  title: "Contact",
  description: "Join the Leadflow private beta waitlist or reach the Inferaform team directly.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="mk-section">
      <div className="mk-container">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <div>
            <span className="mk-eyebrow">
              <span className="mk-eyebrow-dot" aria-hidden />
              Private beta
            </span>
            <h1 className="mk-display mt-4 text-4xl font-semibold text-[var(--ink)] sm:text-5xl">
              Let&rsquo;s talk about your outreach
            </h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[var(--ink-soft)]">
              Leadflow is invite-only while we&rsquo;re in private beta. Join the waitlist below and
              a real person from Inferaform will follow up — usually within a couple of days.
            </p>

            <div className="mt-10 flex flex-col gap-4">
              <div className="mk-card p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--muted)]">
                  Email
                </p>
                <a href="mailto:hello@inferaform.com" className="mt-1 block text-sm font-semibold text-[var(--signal-deep)]">
                  hello@inferaform.com
                </a>
              </div>
              <div className="mk-card p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--muted)]">
                  Already invited?
                </p>
                <p className="mt-1 text-sm text-[var(--ink-soft)]">
                  Head straight to sign in from the header above, or use the Google sign-in option
                  on the login page.
                </p>
              </div>
            </div>
          </div>

          <WaitlistForm />
        </div>
      </div>
    </div>
  );
}
