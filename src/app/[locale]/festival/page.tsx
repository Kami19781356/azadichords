import type { Metadata } from "next";
import Festival from "@/components/sections/Festival";
import type { Locale } from "@/lib/content.types";
import { pageMeta, ORG_ID } from "@/lib/seo";
import { content } from "@/lib/content";
import { SITE_URL } from "@/lib/site";
import JsonLd from "@/components/JsonLd";

const meta: Record<Locale, Metadata> = {
  en: {
    title: "Song Festival 2027 — Azadichords",
    description:
      "Azadichords Song Festival, February 27, 2027 in Chantilly, Greater Paris: international music videos, a special section for songs for the road to freedom, and an international section for songs in any language.",
  },
  fa: {
    title: "جشنواره‌ی ترانه — آکوردهای آزادی",
    description:
      "جشنواره‌ی ترانه‌ی آکوردهای آزادی، ۲۷ فوریه ۲۰۲۷ در شانتیی، پاریس بزرگ: موزیک‌ویدیوهای بین‌المللی، بخشِ ویژه‌ی ترانه‌های فارسی به یادِ جاویدنامانِ ایران، و بخشِ ترانه‌ی بین‌المللی به هر زبان.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return pageMeta(meta[locale as Locale] ?? meta.en, locale, "/festival");
}

export default async function FestivalPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc: Locale = locale === "fa" ? "fa" : "en";
  const c = content[loc].festival;
  // The festival itself is the highlighted dated entry (one day: no end date).
  const fest = content.en.festival.dates.find((d) => d.highlight);
  const m = meta[loc];
  return (
    <>
      {fest && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Event",
            name: c.title,
            description: typeof m.description === "string" ? m.description : undefined,
            startDate: fest.date,
            endDate: fest.endDate || fest.date,
            eventStatus: "https://schema.org/EventScheduled",
            eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
            location: {
              "@type": "Place",
              name: "Chantilly · Greater Paris, France",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Chantilly",
                addressCountry: "FR",
              },
            },
            organizer: {
              "@type": "Organization",
              name: "YOUALITY International Short Film Festival",
              url: "https://www.youality.fr/en/festival",
            },
            image: [`${SITE_URL}/og-image.jpg`],
            url: `${SITE_URL}/${loc}/festival`,
          }}
        />
      )}
      <Festival />
    </>
  );
}
