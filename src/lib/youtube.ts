// Ultimi video del canale Molte Cose Strane, letti dal feed RSS pubblico di YouTube.
// Niente API key. La cache di Next rinnova i dati ogni 6 ore.

export const MCS_HANDLE = "moltecosestrane";
export const MCS_CHANNEL_URL = `https://www.youtube.com/@${MCS_HANDLE}`;

// Se valorizzato evita di ricavare l'ID dall'handle a ogni rinnovo della cache.
// Si trova in YouTube Studio → Impostazioni → Canale → Impostazioni avanzate.
export const MCS_CHANNEL_ID = "";

const REVALIDATE_SECONDS = 60 * 60 * 6;

export interface YouTubeVideo {
  id: string;
  title: string;
  published: string;
  thumbnail: string;
  // Shorts verticali: il feed li linka come /shorts/ID
  isShort: boolean;
  // Visualizzazioni riportate dal feed (media:statistics), 0 se assenti
  views: number;
}

export type VideoSort = "recent" | "popular";

async function resolveChannelId(): Promise<string | null> {
  if (MCS_CHANNEL_ID) return MCS_CHANNEL_ID;
  try {
    const res = await fetch(MCS_CHANNEL_URL, {
      next: { revalidate: REVALIDATE_SECONDS },
      headers: { "Accept-Language": "it-IT,it;q=0.9" },
    });
    if (!res.ok) return null;
    const html = await res.text();
    const match =
      html.match(/<link rel="canonical" href="https:\/\/www\.youtube\.com\/channel\/(UC[\w-]{22})"/) ??
      html.match(/"externalId":"(UC[\w-]{22})"/) ??
      html.match(/"channelId":"(UC[\w-]{22})"/);
    return match ? match[1] : null;
  } catch {
    return null;
  }
}

function decodeXml(s: string): string {
  return s
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&");
}

// Tutti i video del feed, nell'ordine del feed (dal più recente).
export function parseFeed(xml: string): YouTubeVideo[] {
  const entries = xml.split("<entry>").slice(1);
  const videos: YouTubeVideo[] = [];
  for (const entry of entries) {
    const id = entry.match(/<yt:videoId>([\w-]{11})<\/yt:videoId>/)?.[1];
    const title = entry.match(/<title>([\s\S]*?)<\/title>/)?.[1];
    const published = entry.match(/<published>([^<]+)<\/published>/)?.[1] ?? "";
    const link = entry.match(/<link rel="alternate" href="([^"]+)"/)?.[1] ?? "";
    const views = Number(entry.match(/<media:statistics views="(\d+)"/)?.[1] ?? 0);
    if (!id || !title) continue;
    videos.push({
      id,
      title: decodeXml(title.trim()),
      published,
      thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
      // Il canale pubblica shorts: senza link nel feed si assume formato verticale
      isShort: link ? link.includes("/shorts/") : true,
      views,
    });
  }
  return videos;
}

// Il feed RSS contiene solo gli ultimi 15 video del canale: "popular" ordina
// per visualizzazioni quei 15, non l'intero archivio.
export async function getVideos(limit = 3, sort: VideoSort = "recent"): Promise<YouTubeVideo[]> {
  const channelId = await resolveChannelId();
  if (!channelId) return [];
  try {
    const res = await fetch(
      `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`,
      { next: { revalidate: REVALIDATE_SECONDS } }
    );
    if (!res.ok) return [];
    const videos = parseFeed(await res.text());
    if (sort === "popular") videos.sort((a, b) => b.views - a.views);
    return videos.slice(0, limit);
  } catch {
    return [];
  }
}
