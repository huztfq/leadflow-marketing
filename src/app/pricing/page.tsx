import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { CheckIcon } from "@/components/icons";

export const metadata: Metadata = pageMeta({
  title: "Pricing",
  description: "Illustrative Leadflow pricing — Starter, Growth, and Scale plans with Apollo and AI credit framing.",
  path: "/pricing",
});

const TIERS = [
  {
    name: "Starter",
    price: "$0",
    unit: "/mo",
    desc: "For trying Leadflow with a small list before you commit to a plan.",
    highlight: false,
    cta: "Join the waitlist",
    features: [
      "1 seat",
      "1 active campaign",
      "100 Apollo enrichment credits / mo",
      "500 AI plan credits / mo",
      "Inbox reply triage",
      "Community support",
    ],
  },
  {
    name: "Growth",
    price: "$79",
    unit: "/mo",
    desc: "For a founder or small team running outreach as a real motion.",
    highlight: true,
    cta: "Join the waitlist",
    features: [
      "5 seats",
      "10 active campaigns",
      "2,500 Apollo enrichment credits / mo",
      "10,000 AI plan credits / mo",
      "Inbox reply triage + calendar sync",
      "Custom sending domain",
      "Priority email support",
    ],
  },
  {
    name: "Scale",
    price: "Custom",
    unit: "",
    desc: "For agencies and teams running outreach across multiple clients or brands.",
    highlight: false,
    cta: "Talk to us",
    features: [
      "Unlimited seats",
      "Unlimited campaigns",
      "Volume Apollo & AI credit pricing",
      "Team roles & oversight dashboard",
      "Dedicated onboarding",
      "SLA-backed support",
    ],
  },
] as const;

const FAQS = [
  {
    q: "What are Apollo enrichment credits?",
    a: "Each verified contact Leadflow enriches and imports from Apollo uses one credit. Unused credits don't roll over, but plans can flex — talk to us if you need a burst for a one-off campaign.",
  },
  {
    q: "What are AI plan credits?",
    a: "Every message exchanged with Leadflow while planning a campaign — drafting a search, revising a sequence, chatting about strategy — uses AI plan credits. Sending and tracking a campaign after it's approved doesn't consume additional credits.",
  },
  {
    q: "Is this pricing final?",
    a: "No — Leadflow is in private beta and this pricing is illustrative. We're building final plans with our beta cohort and will notify everyone before anything changes.",
  },
  {
    q: "Can I bring my own Resend or Apollo account?",
    a: "Yes. Growth and Scale plans support connecting your own sending domain and Apollo API key if you'd rather manage your own usage and billing with those providers directly.",
  },
] as const;

export default function PricingPage() {
  return (
    <div className="mk-section">
      <div className="mk-container">
        <div className="mx-auto max-w-2xl text-center">
          <span className="mk-eyebrow">
            <span className="mk-eyebrow-dot" aria-hidden />
            Illustrative pricing
          </span>
          <h1 className="mk-display mt-4 text-4xl font-semibold text-[var(--ink)] sm:text-5xl">
            Plans that grow with your pipeline
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--ink-soft)]">
            Leadflow is in private beta — the plans below are directional and framed around Apollo
            and AI credit usage. Final pricing will be confirmed as we open up general access.
          </p>
        </div>

        <div className="mk-pricing-grid mt-14">
          {TIERS.map((tier) => (
            <div key={tier.name} className={`mk-pricing-card${tier.highlight ? " mk-pricing-card--highlight" : ""}`}>
              <div>
                {tier.highlight ? <span className="mk-chip mb-3 inline-flex">Most popular</span> : null}
                <p className="mk-pricing-name">{tier.name}</p>
                <p className="mt-2">
                  <span className="mk-pricing-price">{tier.price}</span>
                  {tier.unit ? <span className="mk-pricing-price-unit">{tier.unit}</span> : null}
                </p>
                <p className="mk-pricing-desc mt-2">{tier.desc}</p>
              </div>
              <ul className="mk-pricing-list">
                {tier.features.map((feature) => (
                  <li key={feature}>
                    <span className="mk-pricing-check">
                      <CheckIcon width={15} height={15} />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className={`mk-btn mk-btn-block ${tier.highlight ? "mk-btn-primary" : "mk-btn-ghost"}`}
              >
                {tier.cta}
              </Link>
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-[var(--muted)]">
          Pricing shown is illustrative for the private beta and subject to change.
        </p>

        <div className="mx-auto mt-24 max-w-3xl">
          <h2 className="mk-display text-2xl font-semibold text-[var(--ink)]">Pricing FAQ</h2>
          <div className="mt-6 flex flex-col gap-4">
            {FAQS.map((item) => (
              <div key={item.q} className="mk-card p-6">
                <p className="text-sm font-semibold text-[var(--ink)]">{item.q}</p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
