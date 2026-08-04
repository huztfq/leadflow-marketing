import type { Metadata, Viewport } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://leadflow.inferaform.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Leadflow · Design outreach with us",
    template: "%s · Leadflow",
  },
  description:
    "Leadflow by Inferaform plans your outreach in plain English, enriches Apollo leads, sends the sequence, and surfaces replies worth acting on.",
  openGraph: {
    title: "Leadflow · Design outreach with us",
    description:
      "Chat with Leadflow to plan a sequence, approve it once, then let it enrich leads, send outreach, and triage replies.",
    siteName: "Leadflow",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Leadflow · Design outreach with us",
    description:
      "Chat with Leadflow to plan a sequence, approve it once, then let it enrich leads, send outreach, and triage replies.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${dmSans.variable} ${fraunces.variable} h-full`}>
      <body className="mk-shell antialiased">
        <SiteHeader />
        <main className="mk-main">{children}</main>
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}
