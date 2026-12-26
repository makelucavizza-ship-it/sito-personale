import { getVideos, MCS_CHANNEL_URL, type VideoSort, type YouTubeVideo } from "@/lib/youtube";
import Link from "next/link";
import YouTubeLite from "./YouTubeLite";

// Ultimi 3 video del canale. Usato in home e in /portfolio.
// Home: i 3 più visti. Portfolio: i 3 più recenti.
export default async function MolteCoseStrane({ sort = "recent" }: { sort?: VideoSort }) {
  const videos = await getVideos(3, sort);
  return <MolteCoseStraneView videos={videos} />;
}

export function MolteCoseStraneView({ videos }: { videos: YouTubeVideo[] }) {

  return (
    <section className="py-16">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
        <div>
          <h2
            className="text-3xl md:text-4xl font-bold text-primary mb-3"
            style={{ fontFamily: "Phenomena, sans-serif" }}
          >
            Molte Cose Strane
          </h2>
          <p className="text-primary/80 max-w-xl leading-relaxed">
            È il mio canale YouTube. I video li creo con l&apos;AI e li monto io, quindi
            è il modo più diretto per vedere che contenuti posso fare per te.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <Link
            href="/servizi/contenuti-visivi-ai"
            className="text-sm font-bold text-coral-ink underline underline-offset-2 hover:text-primary whitespace-nowrap"
          >
            Contenuti visivi AI →
          </Link>
          <a
            href={MCS_CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-bold text-coral-ink underline underline-offset-2 hover:text-primary whitespace-nowrap"
          >
            Vai al canale ↗
          </a>
        </div>
      </div>

      {videos.length > 0 ? (
        <ul className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-pl-6 -mx-6 px-6 pb-4 md:mx-0 md:px-0 md:pb-0 md:scroll-pl-0 md:overflow-visible md:grid md:grid-cols-3 md:gap-8">
          {videos.map((v) => (
            <li
              key={v.id}
              className={`snap-start flex-shrink-0 md:w-full ${v.isShort ? "w-[72%] max-w-[300px] md:max-w-[300px]" : "w-[85%]"}`}
            >
              <YouTubeLite video={v} />
              <p className="mt-3 text-sm text-primary/80 leading-snug">{v.title}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-primary/80">
          I video sono su{" "}
          <a
            href={MCS_CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-coral-ink underline underline-offset-2"
          >
            youtube.com/@moltecosestrane
          </a>
          .
        </p>
      )}
    </section>
  );
}
