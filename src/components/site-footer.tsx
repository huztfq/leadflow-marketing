import Link from "next/link";
import { LeadflowBrand } from "@/components/leadflow-brand";
import { FOOTER_LINKS } from "@/lib/site-config";

export function SiteFooter() {
  return (
    <footer className="mk-footer">
      <div className="mk-container mk-footer-grid">
        <div className="flex flex-col gap-3">
          <LeadflowBrand size="md" showByline />
          <p className="max-w-xs text-sm leading-relaxed text-[var(--muted)]">
            Design outreach with us — Leadflow plans your sequence, enriches leads, sends the
            campaign, and surfaces the replies worth acting on.
          </p>
        </div>

        <div>
          <p className="mk-footer-heading">Product</p>
          <nav className="mk-footer-links">
            {FOOTER_LINKS.product.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <p className="mk-footer-heading">Company</p>
          <nav className="mk-footer-links">
            {FOOTER_LINKS.company.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <p className="mk-footer-heading">Legal</p>
          <nav className="mk-footer-links">
            {FOOTER_LINKS.legal.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      <div className="mk-container mk-footer-bottom">
        <p>© {new Date().getFullYear()} Inferaform. All rights reserved.</p>
        <p>A product of Inferaform</p>
      </div>
    </footer>
  );
}
