"use client";

import Image from "next/image";
import { useState } from "react";
import type { YouTubeVideo } from "@/lib/youtube";

// Thumbnail servita da next/image (nessuna richiesta a YouTube dal browser).
// L'iframe youtube-nocookie si carica solo al click.
// Shorts in 9:16: la thumbnail hqdefault (4:3) ha il video verticale al centro,
// object-cover lo ritaglia esattamente.
export default function YouTubeLite({ video }: { video: YouTubeVideo }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div
      className={`relative rounded-2xl overflow-hidden bg-primary ${
        video.isShort ? "aspect-[9/16]" : "aspect-video"
      }`}
    >
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 w-full h-full"
          aria-label={`Guarda il video: ${video.title}`}
        >
          <Image
            src={video.thumbnail}
            alt=""
            fill
            sizes={video.isShort ? "(max-width: 768px) 80vw, 300px" : "(max-width: 768px) 100vw, 33vw"}
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-11 rounded-xl bg-[#ff0000] flex items-center justify-center shadow-lg">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
