import InstagramEmbed from "./InstagramEmbed";
import type { Reel } from "@/lib/content";

export default function ReelGrid({ reel }: { reel: Reel[] }) {
  return (
    <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center md:justify-items-start">
      {reel.map((r) => (
        <li key={r.url} className="w-full max-w-[400px]">
          <InstagramEmbed url={r.url} label={r.client} />
          <p
            className="mt-4 font-bold text-primary"
            style={{ fontFamily: "Phenomena, sans-serif" }}
          >
            {r.client}
          </p>
          <p className="text-sm text-primary/60 leading-relaxed">{r.text}</p>
        </li>
      ))}
    </ul>
  );
}
