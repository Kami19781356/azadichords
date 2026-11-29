import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { getContent } from "@/lib/getContent";
import DownloadStart from "@/components/sections/DownloadStart";

// Free downloads exist on the Persian site only. Any other locale is
// sent to the music page instead.

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const release = getContent("fa").releases.find((r) => r.slug === slug);
  const title = release
    ? `دانلودِ «${release.title}» — آکوردهای آزادی`
    : "دانلود — آکوردهای آزادی";
  if (!release) return { title, robots: { index: false, follow: true } };
  // This is the link shared in bios and video descriptions, so its preview
  // carries the song's own text and cover. Search engines index the song
  // page instead (canonical), not this auto-download page.
  const description = release.description.replace(/<[^>]+>/g, "").trim();
  const image = release.coverImage
    ? { url: release.coverImage, width: 1080, height: 1080, alt: release.title }
    : undefined;
  return {
    title,
    description,
    robots: { index: false, follow: true },
    alternates: { canonical: `/fa/music/${release.slug}` },
    openGraph: {
      type: "music.song",
      siteName: "Azadichords",
      locale: "fa_IR",
      url: `/fa/download/${release.slug}`,
      title,
      description,
      ...(image ? { images: [image] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(image ? { images: [image.url] } : {}),
    },
  };
}

export default async function DownloadPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (locale !== "fa") redirect("/en/music");
  const release = getContent("fa").releases.find((r) => r.slug === slug);
  if (!release) notFound();
  return <DownloadStart slug={release.slug} />;
}
