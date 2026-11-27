import type { Metadata } from "next";
import { BLOG_POSTS } from "@/lib/blog-posts";
import { pageMeta, blogPosting, ldJson } from "@/lib/seo";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";

const post = BLOG_POSTS.find((p) => p.slug === "from-apollo-search-to-booked-call")!;

export const metadata: Metadata = pageMeta({
  title: "From Apollo search to booked call: a full Leadflow run-through",
  description:
    "A walkthrough of one anonymized private-beta campaign, from the first plain-English brief to the reply that became a booked call.",
  path: "/blog/from-apollo-search-to-booked-call",
  article: { publishedTime: post.date },
});

export default function PostPage() {
  return (
    <article className="mk-section">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={ldJson(blogPosting({ title: post.title, description: String(metadata.description), slug: post.slug, date: post.date }))}
      />
      <div className="mk-container">
        <div className="mx-auto max-w-2xl">
          <Link href="/blog" className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--signal-deep)]">
            <span className="rotate-180 inline-flex">
              <ArrowRightIcon width={14} height={14} />
            </span>
            Back to blog
          </Link>

          <div className="mt-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--muted)]">
            <span className="mk-chip">Case study</span>
            <span>June 2, 2026</span>
            <span>·</span>
            <span>7 min read</span>
          </div>

          <h1 className="mk-display mt-4 text-3xl font-semibold text-[var(--ink)] sm:text-4xl">
            From Apollo search to booked call: a full Leadflow run-through
          </h1>

          <div className="mt-8 flex flex-col gap-5 text-base leading-relaxed text-[var(--ink-soft)]">
            <p>
              One of our private-beta teams runs outbound for a small B2B services agency. Here&rsquo;s
              (an anonymized version of) how a single campaign moved from brief to booked call inside
              Leadflow.
            </p>
            <h2 className="mk-display mt-2 text-2xl font-semibold text-[var(--ink)]">The brief</h2>
            <p>
              The team typed roughly this into Leadflow&rsquo;s Studio chat: &ldquo;Find ops leaders
              at logistics companies with 50–500 employees in the US who don&rsquo;t already use a
              routing optimization tool.&rdquo; Leadflow drafted an Apollo search matching that brief
              and previewed the first page of results for review.
            </p>
            <h2 className="mk-display mt-2 text-2xl font-semibold text-[var(--ink)]">
              Enrichment and import
            </h2>
            <p>
              After a small tweak to exclude a couple of adjacent titles, the team approved the
              search. Leadflow enriched and verified the matching contacts and imported roughly 180
              deduped leads directly into a new campaign — no CSV exports or spreadsheet cleanup.
            </p>
            <h2 className="mk-display mt-2 text-2xl font-semibold text-[var(--ink)]">
              The sequence
            </h2>
            <p>
              Leadflow proposed a three-step sequence: an opener referencing the specific pain point
              from the brief, a follow-up with a short case study, and a break-up email. The team
              edited the opener&rsquo;s tone slightly, approved the plan, and Resend handled delivery
              on schedule from there.
            </p>
            <h2 className="mk-display mt-2 text-2xl font-semibold text-[var(--ink)]">
              The reply
            </h2>
            <p>
              Over the next two weeks, Inbox AI categorized replies as they came in — mostly
              out-of-office and not-interested, automatically filtered out of the team&rsquo;s
              attention. One reply was tagged as genuinely interested. The team saw it flagged,
              replied directly from Leadflow&rsquo;s inbox view, and booked a call using the
              connected calendar link — closing the loop from a one-line brief to a meeting on the
              calendar.
            </p>
          </div>

          <div className="mk-card mt-14 flex flex-col items-center gap-4 p-8 text-center">
            <h3 className="mk-display text-xl font-semibold text-[var(--ink)]">
              Want to run something similar?
            </h3>
            <Link href="/contact" className="mk-btn mk-btn-primary">
              Join the waitlist
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
