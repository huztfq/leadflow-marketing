import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";

export const metadata: Metadata = pageMeta({
  title: "About",
  description: "Inferaform builds Leadflow — the story behind a chat-guided outreach pipeline.",
  path: "/about",
});

const VALUES = [
  {
    title: "A human stays in the loop",
    desc: "Leadflow drafts and enriches, but nothing sends until a person approves the plan. Automation should earn trust one approval at a time.",
  },
  {
    title: "Plain English over query builders",
    desc: "You shouldn't need to learn a filter syntax to find the right leads. Describe who you want to reach — Leadflow translates that into a real search.",
  },
  {
    title: "Signal over noise",
    desc: "A full inbox isn't a full pipeline. Leadflow's job is to surface the two replies that matter out of the fifty that don't.",
  },
] as const;

export default function AboutPage() {
  return (
    <div className="mk-section">
      <div className="mk-container">
        <div className="mx-auto max-w-2xl text-center">
          <span className="mk-eyebrow">
            <span className="mk-eyebrow-dot" aria-hidden />
            About Inferaform
          </span>
          <h1 className="mk-display mt-4 text-4xl font-semibold text-[var(--ink)] sm:text-5xl">
            We build tools that plan themselves — with you, not around you
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--ink-soft)]">
            Inferaform is a small product studio building Leadflow: an outreach pipeline that plans
            itself in conversation with the people running it.
          </p>
        </div>

        <div className="mx-auto mt-16 flex max-w-3xl flex-col gap-5 text-base leading-relaxed text-[var(--ink-soft)]">
          <p>
            Leadflow started from a familiar frustration: finding leads, verifying emails, writing a
            sequence, and tracking replies usually means stitching together four different tools and
            a spreadsheet that&rsquo;s always slightly out of date. Something always falls through —
            a reply sits unread, a sequence stalls, a lead never gets enriched.
          </p>
          <p>
            We wanted something closer to working with a sharp operations hire: describe what you
            want, review the plan together, and then trust it to run — while staying able to look at
            every step along the way. That&rsquo;s Leadflow. You chat with it to design a campaign,
            approve the plan once, and it handles enrichment, sending, and reply triage from there.
          </p>
          <p>
            Leadflow is currently in a private beta with a small group of founders, recruiters, and
            growth teams helping us shape what ships next. If that sounds like you, we&rsquo;d love
            to have you on the waitlist.
          </p>
        </div>

        <div className="mt-20">
          <h2 className="mk-display text-center text-2xl font-semibold text-[var(--ink)]">
            What we optimize for
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {VALUES.map((value) => (
              <div key={value.title} className="mk-card p-6">
                <p className="text-sm font-semibold text-[var(--ink)]">{value.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mk-card mt-20 flex flex-col items-center gap-4 p-10 text-center">
          <h2 className="mk-display text-2xl font-semibold text-[var(--ink)]">
            Come build the next version with us
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-[var(--muted)]">
            We read every waitlist submission ourselves — join us, and tell us what you&rsquo;re
            trying to get done.
          </p>
          <Link href="/contact" className="mk-btn mk-btn-primary mk-btn-lg">
            Join the waitlist
          </Link>
        </div>
      </div>
    </div>
  );
}
