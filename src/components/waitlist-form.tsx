"use client";

import { FormEvent, useState } from "react";
import { CheckIcon } from "@/components/icons";
import { APP_URL } from "@/lib/site-config";

const USE_CASE_OPTIONS = ["Cold outreach", "Recruiting", "Investor outreach", "Partnerships"] as const;

type WaitlistState = "idle" | "submitting" | "done";

export function WaitlistForm({ className = "" }: { className?: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [useCase, setUseCase] = useState("");
  const [state, setState] = useState<WaitlistState>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("submitting");
    setError("");

    try {
      const response = await fetch(`${APP_URL}/api/waitlist`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, useCase }),
      });
      if (!response.ok) {
        const data = await response.json().catch(() => ({}) as { error?: string });
        setError(data.error ?? "Something went wrong. Try again, or email us directly.");
        setState("idle");
        return;
      }
      setState("done");
    } catch {
      setError(
        "Couldn't reach Leadflow directly from your browser. Email hello@inferaform.com instead — we'll add you by hand.",
      );
      setState("idle");
    }
  }

  if (state === "done") {
    return (
      <div className={`mk-card flex flex-col items-center gap-3 p-8 text-center ${className}`}>
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--signal-soft)] text-[var(--signal-deep)]">
          <CheckIcon width={20} height={20} />
        </span>
        <h3 className="mk-display text-lg font-semibold text-[var(--ink)]">You&rsquo;re on the list</h3>
        <p className="max-w-sm text-sm leading-relaxed text-[var(--muted)]">
          Thanks — someone from Inferaform will reach out about Leadflow access soon.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`mk-card flex flex-col gap-4 p-6 sm:p-8 ${className}`}>
      <div>
        <p className="mk-display text-lg font-semibold text-[var(--ink)]">Join the waitlist</p>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Leadflow is in private beta. Tell us a bit about you and we&rsquo;ll reach out.
        </p>
      </div>

      <label className="mk-label">
        Name
        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Your name"
          className="mk-input"
          required
        />
      </label>

      <label className="mk-label">
        Email
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@company.com"
          className="mk-input"
          required
        />
      </label>

      <label className="mk-label">
        What will you use Leadflow for?
        <input
          type="text"
          value={useCase}
          onChange={(event) => setUseCase(event.target.value)}
          placeholder="e.g. cold outreach for my agency"
          className="mk-input"
        />
      </label>

      <div className="flex flex-wrap gap-1.5">
        {USE_CASE_OPTIONS.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setUseCase(option)}
            className={`mk-waitlist-chip${useCase === option ? " is-active" : ""}`}
          >
            {option}
          </button>
        ))}
      </div>

      {error ? (
        <p className="mk-alert mk-alert-error" role="alert">
          {error}
        </p>
      ) : null}

      <button type="submit" disabled={state === "submitting"} className="mk-btn mk-btn-primary mk-btn-block">
        {state === "submitting" ? "Submitting…" : "Request access"}
      </button>
      <p className="text-center text-xs leading-relaxed text-[var(--muted)]">
        We&rsquo;ll only use this to reach out about Leadflow access — no spam, no account created yet.
      </p>
    </form>
  );
}
