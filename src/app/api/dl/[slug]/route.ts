import { appendFile, mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { NextRequest } from "next/server";
import { content } from "@/lib/content";

// Download counter. The download page sends the browser here; we add
// one line — time and release only, never an IP address or user agent —
// to data/downloads.jsonl, then redirect to the file. Counting is
// aggregate by design: the site promises no tracking.
export const dynamic = "force-dynamic";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const release = content.fa.releases.find((r) => r.slug === slug);
  if (!release?.downloadUrl) {
    return new Response("Not found", { status: 404 });
  }

  try {
    const dir = process.env.SUBMISSIONS_DIR || path.join(process.cwd(), "data");
    await mkdir(dir, { recursive: true });
    const line = JSON.stringify({ t: new Date().toISOString(), slug }) + "\n";
    await appendFile(path.join(dir, "downloads.jsonl"), line, "utf8");
  } catch (err) {
    // A counting problem must never block the download.
    console.error("Download count failed:", err);
  }

  // A file of our own with a chosen download name is served from here, so
  // the browser saves it under that name (the server copy keeps a clean
  // slug). Anything else is a plain redirect to the file.
  if (release.downloadFilename && release.downloadUrl.startsWith("/downloads/")) {
    const file = path.join(process.cwd(), "public", path.normalize(release.downloadUrl));
    if (file.startsWith(path.join(process.cwd(), "public", "downloads"))) {
      try {
        const body = await readFile(file);
        const name = release.downloadFilename;
        const ascii = name.replace(/[^\x20-\x7E]/g, "").replace(/["\\]/g, "") || `${slug}.mp3`;
        return new Response(new Uint8Array(body), {
          status: 200,
          headers: {
            "Content-Type": "audio/mpeg",
            "Content-Length": String(body.length),
            "Content-Disposition": `attachment; filename="${ascii}"; filename*=UTF-8''${encodeURIComponent(name)}`,
            "Cache-Control": "no-store",
          },
        });
      } catch (err) {
        console.error("Download file read failed:", err);
      }
    }
  }

  return new Response(null, {
    status: 307,
    headers: { Location: release.downloadUrl, "Cache-Control": "no-store" },
  });
}
