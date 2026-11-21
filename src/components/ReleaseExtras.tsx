"use client";

import type { Release } from "@/lib/content.types";
import { useLocale } from "@/lib/locale";

// Dedication, pre-save button and the lyrics (Persian + English), for the
// release page and the download page. Renders nothing a release lacks.
export function Dedication({ release }: { release: Release }) {
  if (!release.dedication) return null;
  return (
    <p className="m-0 border-s-2 border-gold/60 ps-4 font-serif text-lg leading-[1.8] text-paper/80 italic">
      {release.dedication}
    </p>
  );
}

export function PresaveButton({ release }: { release: Release }) {
  const locale = useLocale();
  if (!release.presaveUrl) return null;
  // Release day in Paris time: from then on HyperFollow lists the stores.
  const live =
    !!release.presaveUntil &&
    Date.now() >= new Date(`${release.presaveUntil}T00:00:00+01:00`).getTime();
  const label = live
    ? locale === "fa"
      ? "شنیدن در اسپاتیفای، اپل‌موزیک و…"
      : "Listen on Spotify, Apple Music & more"
    : locale === "fa"
      ? "Pre-Save در اسپاتیفای و اپل‌موزیک"
      : "Pre-Save on Spotify & Apple Music";
  return (
    <a
      href={release.presaveUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2.5 rounded-full bg-gold px-8 py-4 text-sm font-semibold tracking-[0.06em] text-ink transition-opacity duration-200 hover:opacity-85"
    >
      <span suppressHydrationWarning>{label}</span>
    </a>
  );
}

export function Lyrics({ release }: { release: Release }) {
  const locale = useLocale();
  if (!release.lyricsFa && !release.lyricsEn) return null;
  const blocks = [
    release.lyricsFa && { lang: "fa", dir: "rtl" as const, text: release.lyricsFa, label: locale === "fa" ? "شعر" : "Lyrics (Persian)" },
    release.lyricsEn && { lang: "en", dir: "ltr" as const, text: release.lyricsEn, label: locale === "fa" ? "ترجمه‌ی انگلیسی" : "English translation" },
  ].filter(Boolean) as { lang: string; dir: "rtl" | "ltr"; text: string; label: string }[];
  return (
    <div className="grid gap-10 md:grid-cols-2">
      {blocks.map((b) => (
        <div key={b.lang} lang={b.lang} dir={b.dir}>
          <div className="mb-4 text-[13px] tracking-[0.15em] text-paper/40 uppercase">{b.label}</div>
          <p className={`m-0 whitespace-pre-line text-[16px] leading-[2] text-paper/75 ${b.dir === "ltr" ? "text-left" : "text-right"}`}>
            {b.text}
          </p>
        </div>
      ))}
    </div>
  );
}
