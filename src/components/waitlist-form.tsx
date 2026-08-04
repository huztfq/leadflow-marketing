"use client";

import { FormEvent, useState } from "react";
import { CheckIcon, CloseIcon } from "@/components/icons";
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

  function handleDismissThankYou() {
    setState("idle");
    setName("");
    setEmail("");
    setUseCase("");
  }

  return (
    <>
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

      {state === "done" ? <WaitlistThankYouModal onClose={handleDismissThankYou} /> : null}
    </>
  );
}

/** Confirmation popup shown after a successful waitlist submission. */
function WaitlistThankYouModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="mk-modal-backdrop" onClick={onClose}>
      <div className="mk-modal" onClick={(event) => event.stopPropagation()}>
        <div className="mk-modal-header">
          <div>
            <p className="mk-modal-eyebrow">Private beta</p>
            <h2 className="mk-modal-title">Thanks for joining the waitlist</h2>
          </div>
          <button type="button" onClick={onClose} className="mk-icon-btn" aria-label="Close">
            <CloseIcon />
          </button>
        </div>
        <div className="mk-modal-body items-center text-center">
          <span className="mk-waitlist-success-icon">
            <CheckIcon width={20} height={20} />
          </span>
          <p className="text-sm leading-relaxed text-[var(--muted)]">
            Someone from Inferaform will reach out about your Leadflow access soon.
          </p>
          <button type="button" onClick={onClose} className="mk-btn mk-btn-primary mt-2 mk-btn-block">
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}
