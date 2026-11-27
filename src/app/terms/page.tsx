import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Terms of service",
  description: "Terms of service for the Leadflow private beta, by Inferaform.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="mk-section">
      <div className="mk-container">
        <div className="mx-auto max-w-3xl">
          <span className="mk-eyebrow">
            <span className="mk-eyebrow-dot" aria-hidden />
            Legal
          </span>
          <h1 className="mk-display mt-4 text-4xl font-semibold text-[var(--ink)]">Terms of service</h1>
          <p className="mt-3 text-sm text-[var(--muted)]">Last updated: August 2026</p>

          <div className="mk-alert mk-alert-error mt-6">
            This is a starter terms of service for Leadflow&rsquo;s private beta. It has not been
            reviewed by a lawyer and is not legal advice — have it reviewed before relying on it for
            a production launch.
          </div>

          <div className="mt-10 flex flex-col gap-8 text-sm leading-relaxed text-[var(--ink-soft)]">
            <section>
              <h2 className="mk-display text-xl font-semibold text-[var(--ink)]">1. The beta</h2>
              <p className="mt-3">
                Leadflow is currently offered as an invite-only private beta. Features, pricing, and
                availability described on this site are illustrative and may change before general
                availability. We may modify or discontinue any part of the beta at any time.
              </p>
            </section>
            <section>
              <h2 className="mk-display text-xl font-semibold text-[var(--ink)]">2. Acceptable use</h2>
              <p className="mt-3">
                You agree to use Leadflow only for lawful outreach and to comply with applicable
                anti-spam and data protection laws (including CAN-SPAM, GDPR, and similar
                regulations) for any contacts you import, message, or enrich through the product.
              </p>
            </section>
            <section>
              <h2 className="mk-display text-xl font-semibold text-[var(--ink)]">3. Your data</h2>
              <p className="mt-3">
                You retain ownership of the lead and campaign data you bring into or generate within
                Leadflow. We process it only to provide the service, as described in our{" "}
                <a href="/privacy" className="font-semibold text-[var(--signal-deep)]">
                  privacy policy
                </a>
                .
              </p>
            </section>
            <section>
              <h2 className="mk-display text-xl font-semibold text-[var(--ink)]">4. Third-party services</h2>
              <p className="mt-3">
                Leadflow relies on third-party providers such as Apollo, Resend, and Google. Your use
                of features backed by these providers is also subject to their respective terms.
                We&rsquo;re not responsible for outages or changes on their end.
              </p>
            </section>
            <section>
              <h2 className="mk-display text-xl font-semibold text-[var(--ink)]">5. No warranty</h2>
              <p className="mt-3">
                During the beta, Leadflow is provided &ldquo;as is&rdquo; without warranties of any
                kind. We&rsquo;ll do our best to keep things working, but beta software can break.
              </p>
            </section>
            <section>
              <h2 className="mk-display text-xl font-semibold text-[var(--ink)]">6. Contact</h2>
              <p className="mt-3">
                Questions about these terms? Email{" "}
                <a href="mailto:hello@inferaform.com" className="font-semibold text-[var(--signal-deep)]">
                  hello@inferaform.com
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
