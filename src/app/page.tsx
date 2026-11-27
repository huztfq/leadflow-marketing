import Link from "next/link";
import { ldJson, organization, softwareApp } from "@/lib/seo";
import {
  ApolloIcon,
  ArrowRightIcon,
  CampaignIcon,
  InboxIcon,
  StudioIcon,
} from "@/components/icons";

const PIPELINE = [
  { title: "Describe the outreach you want", desc: "Tell Leadflow who you're trying to reach and why, in plain English — no query builder required." },
  { title: "Approve the plan once", desc: "Leadflow drafts an Apollo search and a sequence. You review it once, adjust anything, and approve." },
  { title: "Enrich & import automatically", desc: "Verified contacts land in Leadflow, deduped and ready to sequence — no spreadsheet wrangling." },
  { title: "Send, track, and triage replies", desc: "Resend delivers each step on schedule. Inbox AI sorts what comes back so you only act on real interest." },
] as const;

const FEATURE_TEASERS = [
  {
    icon: StudioIcon,
    title: "Studio",
    desc: "Chat with Leadflow to design a campaign visually, node by node, before anything sends.",
  },
  {
    icon: ApolloIcon,
    title: "Apollo enrich",
    desc: "Search, verify, and import leads from Apollo without leaving Leadflow.",
  },
  {
    icon: CampaignIcon,
    title: "Campaigns",
    desc: "Multi-step sequences with scheduling, opens, clicks, and reply tracking built in.",
  },
  {
    icon: InboxIcon,
    title: "Inbox AI",
    desc: "Every reply is triaged automatically, so interested leads never get buried.",
  },
] as const;

const QUOTES = [
  {
    quote:
      "We replaced three tools and a shared spreadsheet with one chat. Leadflow drafted our first sequence in under ten minutes.",
    name: "Founder, early-access agency",
    role: "Cold outreach",
  },
  {
    quote:
      "The reply triage alone paid for itself — we stopped missing warm leads buried under auto-replies and bounces.",
    name: "Head of growth, seed-stage startup",
    role: "Partnerships",
  },
] as const;

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson([organization, softwareApp])} />
      <section className="mk-hero">
        <div className="mk-hero-dots" aria-hidden />
        <div className="mk-container">
          <div className="mk-hero-inner">
            <span className="mk-hero-eyebrow">
              <span className="mk-hero-eyebrow-dot" aria-hidden />
              Private beta
            </span>
            <h1 className="mk-hero-headline">Design outreach with us</h1>
            <p className="mk-hero-sub">
              Leadflow plans your outreach in plain English, enriches Apollo leads, sends the
              sequence, and surfaces the replies worth acting on — so your pipeline runs itself.
            </p>
            <div className="mk-hero-actions">
              <Link href="/contact" className="mk-btn mk-btn-primary mk-btn-lg">
                Join the waitlist
              </Link>
              <Link href="#how-it-works" className="mk-btn mk-btn-ghost-light mk-btn-lg">
                See how it works
              </Link>
            </div>
            <p className="mk-hero-note">No credit card. Invite-only during the private beta.</p>
          </div>
        </div>
      </section>

      <section className="mk-section">
        <div className="mk-container">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="mk-eyebrow">
                <span className="mk-eyebrow-dot" aria-hidden />
                The problem
              </span>
              <h2 className="mk-display mt-4 text-3xl font-semibold text-[var(--ink)] sm:text-4xl">
                Outreach tools multiply. Pipeline visibility doesn&rsquo;t.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--ink-soft)]">
                Finding leads, verifying emails, writing sequences, and tracking replies usually
                means stitching together four different tools and a spreadsheet. Something always
                falls through — a reply sits unread, a sequence stalls, a lead never gets enriched.
              </p>
            </div>
            <div>
              <span className="mk-eyebrow">
                <span className="mk-eyebrow-dot" aria-hidden />
                The Leadflow way
              </span>
              <h2 className="mk-display mt-4 text-3xl font-semibold text-[var(--ink)] sm:text-4xl">
                One chat plans it. One approval runs it.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--ink-soft)]">
                Leadflow is the layer that sits across Apollo, your inbox, and your calendar. Describe
                the outreach you want, approve the plan, and Leadflow handles enrichment, sending,
                and triage end to end.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="mk-section mk-section--tight">
        <div className="mk-container">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-start">
            <div>
              <span className="mk-eyebrow">
                <span className="mk-eyebrow-dot" aria-hidden />
                How it works
              </span>
              <h2 className="mk-display mt-4 text-3xl font-semibold text-[var(--ink)] sm:text-4xl">
                From brief to booked call
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-[var(--ink-soft)]">
                Four steps, one approval. Leadflow keeps a human in the loop where it matters and
                automates the rest.
              </p>
            </div>
            <div className="mk-card p-6 sm:p-10">
              <div className="mk-pipeline">
                {PIPELINE.map((step, index) => (
                  <div key={step.title} className="mk-pipeline-row">
                    <span className="mk-pipeline-rail">
                      <span className="mk-pipeline-dot">{index + 1}</span>
                      {index < PIPELINE.length - 1 ? <span className="mk-pipeline-thread" /> : null}
                    </span>
                    <div>
                      <p className="mk-pipeline-title">{step.title}</p>
                      <p className="mk-pipeline-desc">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mk-section mk-section--tight">
        <div className="mk-container">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="mk-eyebrow">
                <span className="mk-eyebrow-dot" aria-hidden />
                Inside Leadflow
              </span>
              <h2 className="mk-display mt-4 text-3xl font-semibold text-[var(--ink)] sm:text-4xl">
                Every part of the pipeline, one product
              </h2>
            </div>
            <Link href="/features" className="mk-btn mk-btn-ghost">
              See all features
              <ArrowRightIcon />
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURE_TEASERS.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="mk-feature-card">
                <span className="mk-feature-icon">
                  <Icon width={22} height={22} />
                </span>
                <p className="mk-feature-title">{title}</p>
                <p className="mk-feature-desc">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mk-section mk-section--tight">
        <div className="mk-container">
          <span className="mk-eyebrow">
            <span className="mk-eyebrow-dot" aria-hidden />
            Built for teams shipping outreach
          </span>
          <h2 className="mk-display mt-4 max-w-2xl text-3xl font-semibold text-[var(--ink)] sm:text-4xl">
            Early access teams are using Leadflow for cold outreach, recruiting, and investor
            updates
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {QUOTES.map((item) => (
              <div key={item.name} className="mk-quote-card">
                <p className="mk-quote-text">&ldquo;{item.quote}&rdquo;</p>
                <div className="mk-quote-byline">
                  <span className="mk-quote-avatar">
                    {item.name
                      .split(" ")
                      .map((word) => word[0])
                      .slice(0, 2)
                      .join("")}
                  </span>
                  <div>
                    <p className="mk-quote-name">{item.name}</p>
                    <p className="mk-quote-role">{item.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-[var(--muted)]">
            Illustrative quotes from private-beta conversations — full case studies coming as the
            beta opens up.
          </p>
        </div>
      </section>

      <section className="mk-band">
        <div className="mk-band-glow" aria-hidden />
        <div className="mk-container mk-section mk-section--tight relative flex flex-col items-center gap-6 text-center">
          <h2 className="mk-display max-w-xl text-3xl font-semibold text-white sm:text-4xl">
            Ready to design outreach with us?
          </h2>
          <p className="max-w-md text-base leading-relaxed text-white/70">
            Join the private beta waitlist and we&rsquo;ll reach out with access details and a short
            onboarding call.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/contact" className="mk-btn mk-btn-primary mk-btn-lg">
              Join the waitlist
            </Link>
            <Link href="/pricing" className="mk-btn mk-btn-ghost-light mk-btn-lg">
              See pricing
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
