import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Privacy policy",
  description: "How Inferaform collects, uses, and protects data for Leadflow.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="mk-section">
      <div className="mk-container">
        <div className="mx-auto max-w-3xl">
          <span className="mk-eyebrow">
            <span className="mk-eyebrow-dot" aria-hidden />
            Legal
          </span>
          <h1 className="mk-display mt-4 text-4xl font-semibold text-[var(--ink)]">Privacy policy</h1>
          <p className="mt-3 text-sm text-[var(--muted)]">Last updated: August 2026</p>

          <div className="mk-alert mk-alert-error mt-6">
            This is a starter privacy policy for Leadflow&rsquo;s private beta. It has not been
            reviewed by a lawyer and is not legal advice — have it reviewed before relying on it for
            a production launch.
          </div>

          <div className="mt-10 flex flex-col gap-8 text-sm leading-relaxed text-[var(--ink-soft)]">
            <section>
              <h2 className="mk-display text-xl font-semibold text-[var(--ink)]">1. What we collect</h2>
              <p className="mt-3">
                When you join the waitlist, contact us, or use the Leadflow app, we may collect: your
                name and email address; account and usage data (such as campaigns, imported leads,
                and inbox activity) within the app; and standard technical data (IP address, browser,
                device) collected automatically by our hosting and analytics providers.
              </p>
            </section>
            <section>
              <h2 className="mk-display text-xl font-semibold text-[var(--ink)]">2. How we use it</h2>
              <p className="mt-3">
                We use this information to operate Leadflow, respond to waitlist and contact
                submissions, improve the product, and communicate with you about your account or
                the beta program. We do not sell personal data.
              </p>
            </section>
            <section>
              <h2 className="mk-display text-xl font-semibold text-[var(--ink)]">3. Third parties</h2>
              <p className="mt-3">
                Leadflow integrates with third-party services to function — including Apollo (lead
                data), Resend (email delivery), Google (calendar and sign-in, where connected), and
                our hosting and database providers. Data shared with these providers is limited to
                what&rsquo;s required for the relevant feature to work.
              </p>
            </section>
            <section>
              <h2 className="mk-display text-xl font-semibold text-[var(--ink)]">4. Data retention</h2>
              <p className="mt-3">
                We retain waitlist and account data for as long as needed to run the beta program and
                the app, or until you ask us to delete it. You can request deletion at any time by
                emailing hello@inferaform.com.
              </p>
            </section>
            <section>
              <h2 className="mk-display text-xl font-semibold text-[var(--ink)]">5. Your choices</h2>
              <p className="mt-3">
                You can ask us to access, correct, or delete the personal data we hold about you at
                any time. Marketing emails include an unsubscribe link; you can also email us
                directly to opt out.
              </p>
            </section>
            <section>
              <h2 className="mk-display text-xl font-semibold text-[var(--ink)]">6. Contact</h2>
              <p className="mt-3">
                Questions about this policy? Email{" "}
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
