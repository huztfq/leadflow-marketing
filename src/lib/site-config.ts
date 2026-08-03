export const NAV_LINKS = [
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const FOOTER_LINKS = {
  product: [
    { href: "/features", label: "Features" },
    { href: "/pricing", label: "Pricing" },
    { href: "/#how-it-works", label: "How it works" },
    { href: "/contact", label: "Join the waitlist" },
  ],
  company: [
    { href: "/about", label: "About Inferaform" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
  ],
  legal: [
    { href: "/privacy", label: "Privacy policy" },
    { href: "/terms", label: "Terms of service" },
  ],
} as const;

/**
 * The Leadflow app lives in a separate repo/deployment from this marketing
 * site. Defaults to the production app domain; override per-environment via
 * NEXT_PUBLIC_APP_URL (e.g. a Vercel preview URL, or http://localhost:3000
 * while developing the app locally).
 */
export const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "") ?? "https://app.leadflow.inferaform.com";

export const LOGIN_URL = `${APP_URL}/login`;
