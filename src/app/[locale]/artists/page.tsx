import type { Metadata } from "next";
import Artists from "@/components/sections/Artists";
import type { Locale } from "@/lib/content.types";
import JsonLd from "@/components/JsonLd";
import { pageMeta, PERSON_ID } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

const meta: Record<Locale, Metadata> = {
  en: {
    title: "Kamran Rasoolzadeh — Azadichords",
    description:
      "Iranian poet, composer, and singer-songwriter. Composer and producer of CHESHMAT (2014) and Azadichords' first artist.",
  },
  fa: {
    title: "کامران رسول‌زاده — آکوردهای آزادی",
    description:
      "شاعر، آهنگساز و خواننده-ترانه‌سرای ایرانی. سازنده و تهیه‌کننده‌ی «چشمات» (۲۰۱۴) و اولین هنرمند آکوردهای آزادی.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return pageMeta(meta[locale as Locale] ?? meta.en, locale, "/artists");
}

export default async function ArtistsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale === "fa" ? "fa" : "en";
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          url: `${SITE_URL}/${loc}/artists`,
          inLanguage: loc,
          mainEntity: { "@id": PERSON_ID },
        }}
      />
      <Artists />
    </>
  );
}
