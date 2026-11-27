import type { Metadata } from "next";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://leadflow.inferaform.com";

// A page that sets its own openGraph drops the inherited file-based image, so name it here.
const image = { url: "/opengraph-image", width: 1200, height: 630, alt: "Leadflow by Inferaform: plan outreach in plain English" };

/**
 * Canonical plus matching Open Graph / Twitter tags for one page. `title` is the
 * short page title (the layout template adds " · Leadflow" to <title>).
 */
export function pageMeta({
  title,
  description,
  path,
  article,
}: {
  title: string;
  description: string;
  path: string;
  article?: { publishedTime: string };
}): Metadata {
  const full = title.includes("Leadflow") ? title : `${title} · Leadflow`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: full,
      description,
      url: path,
      siteName: "Leadflow",
      locale: "en_US",
      images: [image],
      ...(article ? { type: "article", publishedTime: article.publishedTime } : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title: full, description, images: [image.url] },
  };
}

export const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.inferaform.com/#organization",
  name: "Inferaform",
  url: "https://www.inferaform.com",
};

export const softwareApp = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Leadflow",
  url: SITE_URL,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "Plan cold outreach in plain English, enrich Apollo leads, send the sequence and triage replies worth acting on.",
  publisher: { "@id": "https://www.inferaform.com/#organization" },
};

export const blogPosting = (p: { title: string; description: string; slug: string; date: string }) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: p.title,
  description: p.description,
  url: `${SITE_URL}/blog/${p.slug}`,
  mainEntityOfPage: `${SITE_URL}/blog/${p.slug}`,
  datePublished: p.date,
  author: { "@type": "Organization", name: "Inferaform", url: "https://www.inferaform.com" },
  publisher: { "@id": "https://www.inferaform.com/#organization" },
  image: `${SITE_URL}/opengraph-image`,
});

// "<" is escaped so content can never close the script tag early.
export const ldJson = (data: object | object[]) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });
