// app/api/vimeo/thumbnail/route.ts
import { NextResponse } from "next/server";

/**
 * oEmbed returns a tiny 295x166 thumbnail, e.g.
 *   https://i.vimeocdn.com/video/123-abc-d_295x166?region=us
 * The CDN serves any size from the same URL, so ask for a sharp one.
 */
function upscaleThumb(url: string, width = 1280) {
  const height = Math.round((width * 9) / 16);
  return url.replace(/_\d+(x\d+)?(?=(\.\w+)?(\?|$))/, `_${width}x${height}`);
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "missing id" }, { status: 400 });

  const oembedURL = `https://vimeo.com/api/oembed.json?url=https://vimeo.com/${id}`;
  // Thumbnails rarely change: cache for a day instead of hitting Vimeo on every visit.
  const res = await fetch(oembedURL, { next: { revalidate: 86400 } });
  if (!res.ok) {
    return NextResponse.json({ error: "oembed failed" }, { status: 500 });
  }

  const data = await res.json();
  const thumb = typeof data.thumbnail_url === "string" ? upscaleThumb(data.thumbnail_url) : null;
  return NextResponse.json(
    { thumbnail: thumb },
    { headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800" } },
  );
}
