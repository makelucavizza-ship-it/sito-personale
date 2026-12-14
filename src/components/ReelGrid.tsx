import InstagramEmbed from "./InstagramEmbed";
import type { Reel } from "@/lib/content";

export default function ReelGrid({ reel }: { reel: Reel[] }) {
  return (
    <ul
      className={`flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-pl-6 -mx-6 px-6 pb-4 md:scroll-pl-0 md:mx-0 md:px-0 md:pb-0 md:overflow-visible md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-8 ${
        reel.length === 1 ? "md:grid-cols-1" : ""
      }`}
    >
      {reel.map((r) => (
        <li
          key={r.url}
          className={`snap-start flex-shrink-0 md:w-full max-w-[400px] ${reel.length > 1 ? "w-[82%]" : "w-full"}`}
        >
          <InstagramEmbed url={r.url} label={r.client} />
          <p
            className="mt-4 font-bold text-primary"
            style={{ fontFamily: "Phenomena, sans-serif" }}
          >
            {r.client}
          </p>
          <p className="text-sm text-primary/80 leading-relaxed">{r.text}</p>
        </li>
      ))}
    </ul>
  );
}
