import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

const OG_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Azadichords — Home for Free Voices",
};

// Adds what search engines and link previews need to a page's own
// title/description: canonical URL, the en/fa alternates, and Open Graph.
// (A page-level openGraph replaces the layout's, so it carries the image.)
export function pageMeta(base: Metadata, locale: string, path: string): Metadata {
  const loc = locale === "fa" ? "fa" : "en";
  const url = `/${loc}${path}`;
  return {
    ...base,
    alternates: {
      canonical: url,
      languages: {
        en: `/en${path}`,
        fa: `/fa${path}`,
        "x-default": `/en${path}`,
      },
    },
    openGraph: {
      type: "website",
      siteName: "Azadichords",
      locale: loc === "fa" ? "fa_IR" : "en_US",
      alternateLocale: loc === "fa" ? ["en_US"] : ["fa_IR"],
      url,
      title: typeof base.title === "string" ? base.title : undefined,
      description: base.description ?? undefined,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: typeof base.title === "string" ? base.title : undefined,
      description: base.description ?? undefined,
      images: [OG_IMAGE.url],
    },
  };
}

export const ORG_ID = `${SITE_URL}/#organization`;
// Google wants VideoObject.uploadDate as a full date-time with a time
// zone. Release dates are plain days (YYYY-MM-DD): pin them to noon UTC,
// which is the same calendar day in Paris and in Tehran.
export function isoDateTime(date: string): string {
  return /^\d{4}-\d{2}-\d{2}$/.test(date) ? `${date}T12:00:00Z` : date;
}

export const PERSON_ID = `${SITE_URL}/#kamran-rasoolzadeh`;

// One canonical "who is this" record for the artist. Every release, the
// artist page and the music page point at it by @id, so search engines
// connect all of the work to one name, in both scripts and spellings.
export function personNode() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: "Kamran Rasoolzadeh",
    alternateName: [
      "کامران رسول‌زاده",
      "کامران رسول زاده",
      "Kamran Rasoulzadeh",
      "Kamran Rasulzadeh",
    ],
    jobTitle: ["Singer-songwriter", "Composer", "Poet"],
    description:
      "Iranian poet, composer and singer-songwriter; first artist of Azadichords.",
    url: `${SITE_URL}/en/artists`,
    image: `${SITE_URL}/images/artists/kamran-rasoolzadeh.jpg`,
    sameAs: ["https://t.me/kamranpopchannel"],
  };
}
