import { getLatestVideos, MCS_CHANNEL_URL } from "@/lib/youtube";
import Link from "next/link";
import YouTubeLite from "./YouTubeLite";

// Ultimi 3 video del canale. Usato in home e in /portfolio.
export default async function MolteCoseStrane({ headingLevel = "h2" }: { headingLevel?: "h2" | "h3" }) {
  const videos = await getLatestVideos(3);
  const Heading = headingLevel;

  return (
    <section className="py-16">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
        <div>
          <Heading
            className="text-3xl md:text-4xl font-bold text-primary mb-3"
            style={{ fontFamily: "Phenomena, sans-serif" }}
          >
            Molte Cose Strane
          </Heading>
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
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {videos.map((v) => (
            <li key={v.id}>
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
