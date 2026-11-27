import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import {
  ApolloIcon,
  CalendarIcon,
  CampaignIcon,
  InboxIcon,
  StudioIcon,
  TeamIcon,
} from "@/components/icons";

export const metadata: Metadata = pageMeta({
  title: "Features",
  description:
    "Studio, Apollo enrichment, campaigns, inbox AI, calendar sync, and team tools — everything Leadflow runs for your outreach pipeline.",
  path: "/features",
});

const FEATURES = [
  {
    icon: StudioIcon,
    title: "Studio",
    tagline: "Design outreach visually, one chat at a time",
    desc: "Chat with Leadflow to plan a campaign as a node canvas — audience, sequence, timing — before anything sends. Approve the plan once, then let it run.",
    points: [
      "Plain-English brief in, structured plan out",
      "Visual node canvas you can edit by hand",
      "Nothing sends until you approve",
    ],
  },
  {
    icon: ApolloIcon,
    title: "Apollo enrich",
    tagline: "Verified contacts, without leaving Leadflow",
    desc: "Leadflow drafts an Apollo search from your brief, previews results, and imports verified, deduped contacts straight into a campaign.",
    points: [
      "AI-drafted Apollo search filters",
      "Preview and adjust before importing",
      "Automatic dedupe against existing leads",
    ],
  },
  {
    icon: CampaignIcon,
    title: "Campaigns",
    tagline: "Multi-step sequences that track themselves",
    desc: "Build multi-touch email sequences with scheduling, personalization, and delivery via Resend — with opens, clicks, and replies tracked per step.",
    points: [
      "Multi-step, time-delayed sequences",
      "Delivery, opens, and click tracking",
      "Pause, resume, or edit steps mid-flight",
    ],
  },
  {
    icon: InboxIcon,
    title: "Inbox AI",
    tagline: "Every reply, triaged automatically",
    desc: "Incoming replies are categorized automatically — interested, not interested, out-of-office, bounce — so your team only spends time on real signal.",
    points: [
      "Automatic reply categorization",
      "Surfaces interest worth acting on first",
      "Full thread history per lead",
    ],
  },
  {
    icon: CalendarIcon,
    title: "Calendar",
    tagline: "From reply to booked call",
    desc: "Connect Google Calendar or an iCal feed so interested replies can be booked straight into your availability, closing the loop from outreach to meeting.",
    points: [
      "Google Calendar sync or iCal feed",
      "Agenda view alongside your pipeline",
      "Booking links for warm replies",
    ],
  },
  {
    icon: TeamIcon,
    title: "Team & oversight",
    tagline: "Invite your team, keep visibility",
    desc: "Invite teammates, manage roles, and get an oversight view across every campaign, reply, and credit spend — so nothing runs in a blind spot.",
    points: [
      "Role-based invites",
      "Cross-campaign activity feed",
      "Usage and credit oversight",
    ],
  },
] as const;

export default function FeaturesPage() {
  return (
    <div className="mk-section">
      <div className="mk-container">
        <div className="mx-auto max-w-2xl text-center">
          <span className="mk-eyebrow">
            <span className="mk-eyebrow-dot" aria-hidden />
            Inside Leadflow
          </span>
          <h1 className="mk-display mt-4 text-4xl font-semibold text-[var(--ink)] sm:text-5xl">
            Everything your outreach pipeline needs, in one product
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--ink-soft)]">
            Leadflow replaces the spreadsheet-and-five-tabs setup with one place to plan, send, and
            triage outreach — guided by a chat that keeps a human in the loop.
          </p>
        </div>

        <div className="mt-16 flex flex-col gap-6">
          {FEATURES.map((feature, index) => (
            <div key={feature.title} className="mk-card grid gap-6 p-6 sm:p-8 lg:grid-cols-[auto_1fr] lg:items-start">
              <span className="mk-feature-icon" style={{ width: "3.25rem", height: "3.25rem" }}>
                <feature.icon width={26} height={26} />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--muted)]">
                  {String(index + 1).padStart(2, "0")} · {feature.title}
                </p>
                <h2 className="mk-display mt-2 text-2xl font-semibold text-[var(--ink)]">
                  {feature.tagline}
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ink-soft)]">
                  {feature.desc}
                </p>
                <ul className="mt-4 grid gap-2 sm:grid-cols-3">
                  {feature.points.map((point) => (
                    <li
                      key={point}
                      className="rounded-lg border border-[var(--line)] bg-[color-mix(in_srgb,var(--paper)_45%,white)] px-3 py-2 text-xs font-medium text-[var(--ink-soft)]"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mk-card mt-16 flex flex-col items-center gap-4 p-10 text-center">
          <h2 className="mk-display text-2xl font-semibold text-[var(--ink)]">
            See it running on your own outreach
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-[var(--muted)]">
            Leadflow is invite-only during the private beta. Join the waitlist and we&rsquo;ll set
            up a walkthrough.
          </p>
          <Link href="/contact" className="mk-btn mk-btn-primary mk-btn-lg">
            Join the waitlist
          </Link>
        </div>
      </div>
    </div>
  );
}
