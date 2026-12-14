"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { useMarketingConsent } from "@/lib/consent";

declare global {
  interface Window {
    instgrm?: { Embeds: { process: () => void } };
  }
}

const FALLBACK_AFTER_MS = 8000;

// Embed ufficiale di Instagram (blockquote + embed.js).
// embed.js imposta cookie di Meta: si carica solo con il consenso "marketing"
// del banner, oppure se l'utente lo chiede per questa pagina. Se dopo qualche
// secondo l'embed non è comparso, resta visibile il link diretto al reel.
export default function InstagramEmbed({ url, label }: { url: string; label: string }) {
  const consent = useMarketingConsent();
  const [askedHere, setAskedHere] = useState(false);
  const [failed, setFailed] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const enabled = consent || askedHere;

  useEffect(() => {
    if (!enabled) return;
    window.instgrm?.Embeds.process();
    const t = setTimeout(() => {
      if (!boxRef.current?.querySelector("iframe")) setFailed(true);
    }, FALLBACK_AFTER_MS);
    return () => clearTimeout(t);
  }, [enabled]);

  const link = (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="text-sm font-bold text-coral-ink underline underline-offset-2 hover:text-primary"
    >
      Guarda il reel su Instagram ↗
    </a>
  );

  if (!enabled) {
    return (
      <div className="w-full max-w-[400px] aspect-[4/5] rounded-2xl border-2 border-dashed border-primary/15 bg-white/50 flex flex-col items-center justify-center gap-4 p-6 text-center">
        <p className="text-sm text-primary/80 leading-relaxed">
          Il reel di {label} è ospitato su Instagram, che usa i suoi cookie.
        </p>
        <button
          type="button"
          onClick={() => setAskedHere(true)}
          className="px-5 py-2.5 rounded-full border-2 border-primary/20 text-sm font-bold text-primary hover:border-primary/50 transition-colors"
          style={{ fontFamily: "Phenomena, sans-serif" }}
        >
          Mostra il reel qui
        </button>
        {link}
      </div>
    );
  }

  return (
    <div className="w-full max-w-[400px]">
      <div ref={boxRef}>
        <blockquote
          className="instagram-media"
          data-instgrm-permalink={url}
          data-instgrm-version="14"
          style={{
            background: "#fff",
            border: 0,
            borderRadius: 12,
            margin: 0,
            minWidth: 0,
            width: "100%",
            maxWidth: 400,
          }}
        >
          <a href={url} target="_blank" rel="noopener noreferrer">
            Reel di {label} su Instagram
          </a>
        </blockquote>
      </div>
      {failed && <p className="mt-3">{link}</p>}
      <Script
        id="instagram-embed"
        src="https://www.instagram.com/embed.js"
        strategy="lazyOnload"
        onReady={() => window.instgrm?.Embeds.process()}
      />
    </div>
  );
}
