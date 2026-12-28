import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import Manifesto from "@/components/sections/Manifesto";
import Music from "@/components/sections/Music";
import Festival from "@/components/sections/Festival";
import Support from "@/components/sections/Support";
import Contact from "@/components/sections/Contact";
import type { Locale } from "@/lib/content.types";
import { pageMeta } from "@/lib/seo";
import { getContent } from "@/lib/getContent";

// The home description names the newest released song, so it stays current
// with every release without editing this file.
function latestTitle(loc: Locale): string {
  const out = getContent(loc)
    .releases.filter((r) => r.status === "out_now")
    .sort((a, b) => b.releaseDate.localeCompare(a.releaseDate));
  return out[0]?.title ?? "";
}

function meta(loc: Locale): Metadata {
  const song = latestTitle(loc);
  return loc === "fa"
    ? {
        title: "آکوردهای آزادی — لیبل و جشنواره‌ی ترانه، پاریس بزرگ",
        description: `خانه‌ای برای صداهای آزاد: لیبلی مستقل و جشنواره‌ی ترانه.${
          song ? ` تازه‌ترین ترانه: «${song}»؛ دانلودش برای مخاطبانِ داخلِ ایران رایگان است.` : ""
        } جشنواره: ۲۷ فوریه ۲۰۲۷ در شانتیی، پاریس بزرگ.`,
      }
    : {
        title: "Azadichords — Independent Label & Song Festival, Greater Paris",
        description: `A home for free voices: an independent label and a song festival.${
          song ? ` New song «${song}» out now.` : ""
        } Festival February 27, 2027 in Chantilly · Greater Paris.`,
      };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc: Locale = locale === "fa" ? "fa" : "en";
  return pageMeta(meta(loc), loc, "");
}

export default function Home() {
  return (
    <>
      <Hero />
      <Music />
      <Festival compact />
      <Manifesto />
      <Support />
      <Contact />
    </>
  );
}
