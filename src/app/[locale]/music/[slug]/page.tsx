import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ReleasePage from "@/components/sections/ReleasePage";
import JsonLd from "@/components/JsonLd";
import type { Locale } from "@/lib/content.types";
import { content } from "@/lib/content";
import { pageMeta, ORG_ID, PERSON_ID, isoDateTime } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

const ARTIST = { fa: "کامران رسول‌زاده", en: "Kamran Rasoolzadeh" } as const;

function find(locale: string, slug: string) {
  const loc: Locale = locale === "fa" ? "fa" : "en";
  return content[loc].releases.find((r) => r.slug === slug) ?? null;
}

function youtubeId(src: string | undefined): string | null {
  if (!src) return null;
  try {
    const u = new URL(src);
    const h = u.hostname.replace(/^www\./, "");
    if (h === "youtu.be") return u.pathname.slice(1) || null;
    if (h.endsWith("youtube.com") || h === "youtube-nocookie.com") {
      return u.pathname.startsWith("/embed/")
        ? u.pathname.split("/embed/")[1] || null
        : u.searchParams.get("v");
    }
  } catch {}
  return null;
}

function plain(html: string) {
  return html.replace(/<[^>]+>/g, "").trim();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const release = find(locale, slug);
  if (!release) return {};
  const fa = locale === "fa";
  const base: Metadata = {
    title: release.pageTitle
      ? release.pageTitle
      : fa
      ? `«${release.title}» — ${ARTIST.fa} | آکوردهای آزادی`
      : `${release.title} — ${ARTIST.en} | Azadichords`,
    description: plain(release.description),
  };
  const meta = pageMeta(base, locale, `/music/${slug}`);
  if (release.coverImage && meta.openGraph) {
    meta.openGraph = {
      ...meta.openGraph,
      images: [
        {
          url: release.coverImage,
          width: 1200,
          height: 1200,
          alt: release.coverImageCaption || release.title,
        },
      ],
    };
  }
  return meta;
}

export default async function ReleaseRoute({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const release = find(locale, slug);
  if (!release) notFound();
  const loc: Locale = locale === "fa" ? "fa" : "en";
  const url = `${SITE_URL}/${loc}/music/${slug}`;
  const videoId = youtubeId(release.videoUrl);
  const other = content[loc === "fa" ? "en" : "fa"].releases.find(
    (r) => r.slug === slug,
  );
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "MusicRecording",
          name: release.title,
          alternateName: other && other.title !== release.title ? other.title : undefined,
          description: plain(release.description),
          datePublished: release.releaseDate,
          inLanguage: "fa",
          byArtist: { "@id": PERSON_ID },
          composer: { "@id": PERSON_ID },
          lyricist: { "@id": PERSON_ID },
          producer: { "@id": PERSON_ID },
          publisher: { "@id": ORG_ID },
          image: release.coverImage ? `${SITE_URL}${release.coverImage}` : undefined,
          url,
          sameAs: release.streamingLinks.map((l) => l.url),
        }}
      />
      {videoId && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "VideoObject",
            name: release.videoCaption || `${release.title} — ${ARTIST[loc]}`,
            description: plain(release.description),
            thumbnailUrl: release.coverImage
              ? [`${SITE_URL}${release.coverImage}`]
              : [`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`],
            uploadDate: isoDateTime(release.releaseDate),
            embedUrl: `https://www.youtube.com/embed/${videoId}`,
            inLanguage: "fa",
            creator: { "@id": PERSON_ID },
            publisher: { "@id": ORG_ID },
          }}
        />
      )}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: loc === "fa" ? "موسیقی" : "Music", item: `${SITE_URL}/${loc}/music` },
            { "@type": "ListItem", position: 2, name: release.title, item: url },
          ],
        }}
      />
      <ReleasePage slug={slug} />
    </>
  );
}
