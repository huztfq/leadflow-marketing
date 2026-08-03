"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LeadflowBrand } from "@/components/leadflow-brand";
import { MenuIcon, CloseIcon } from "@/components/icons";
import { NAV_LINKS, LOGIN_URL } from "@/lib/site-config";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="mk-header">
      <div className="mk-container mk-header-inner">
        <Link href="/" onClick={() => setOpen(false)} aria-label="Leadflow home">
          <LeadflowBrand size="md" />
        </Link>

        <nav className="mk-nav" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`mk-nav-link${active ? " mk-nav-link--active" : ""}`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="mk-header-actions">
          <a href={LOGIN_URL} className="mk-btn mk-btn-ghost">
            Sign in
          </a>
          <Link href="/contact" className="mk-btn mk-btn-primary">
            Join waitlist
          </Link>
        </div>

        <button
          type="button"
          className="mk-menu-btn"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {open ? (
        <div className="mk-mobile-nav">
          <div className="mk-container">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`mk-mobile-nav-link${active ? " mk-mobile-nav-link--active" : ""}`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="mk-mobile-actions">
              <a href={LOGIN_URL} className="mk-btn mk-btn-ghost mk-btn-block">
                Sign in
              </a>
              <Link href="/contact" onClick={() => setOpen(false)} className="mk-btn mk-btn-primary mk-btn-block">
                Join waitlist
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
