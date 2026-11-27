import type { Metadata, Viewport } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SITE_URL, pageMeta } from "@/lib/seo";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
});

const home = pageMeta({
  title: "Leadflow · Design outreach with us",
  description:
    "Leadflow by Inferaform plans your outreach in plain English, enriches Apollo leads, sends the sequence, and surfaces replies worth acting on.",
  path: "/",
});

export const metadata: Metadata = {
  ...home,
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Leadflow · Design outreach with us",
    template: "%s · Leadflow",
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
