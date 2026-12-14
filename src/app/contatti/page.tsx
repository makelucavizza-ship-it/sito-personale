import type { Metadata } from "next";
import ColorBar from "@/components/ColorBar";
import { WhatsAppCTA } from "@/components/WhatsAppButton";

const DESCRIPTION =
  "Scrivi a Luca Vizza su WhatsApp al +39 339 666 3564 per contenuti visivi AI, social media e video per la tua attività.";

export const metadata: Metadata = {
  title: "Contatti",
  description: DESCRIPTION,
  alternates: { canonical: "https://lucavizza.it/contatti" },
  openGraph: { title: "Contatti | Luca Vizza", description: DESCRIPTION, url: "https://lucavizza.it/contatti" },
  twitter: { title: "Contatti | Luca Vizza", description: DESCRIPTION },
};

export default function ContattiPage() {
  return (
    <div className="pt-24">
      <div className="max-w-3xl mx-auto px-6">
        <section className="py-12 md:py-16">
          <span
            className="inline-block text-sm font-bold text-[#1d7a69] uppercase tracking-widest mb-4"
            style={{ fontFamily: "Phenomena, sans-serif" }}
          >
            Contatti
          </span>
          <h1
            className="text-5xl md:text-6xl font-bold text-primary leading-none mb-4"
            style={{ fontFamily: "Phenomena, sans-serif" }}
          >
            Scrivimi su WhatsApp
          </h1>
          <ColorBar className="w-32 mb-8" height={4} />
          <p className="text-lg text-primary/80 leading-relaxed mb-4 max-w-xl">
            Dimmi che attività hai e cosa pubblichi adesso. Se vuoi, allega qualche
            foto fatta col telefono: mi basta per capire da dove partire.
          </p>
          <p className="text-lg text-primary/80 leading-relaxed mb-10 max-w-xl">
            Ti rispondo io, di solito in giornata.
          </p>
          <WhatsAppCTA />
        </section>

        <section className="py-10 border-t border-primary/10 space-y-4">
          <p className="text-primary/80">
            Preferisci l&apos;email?{" "}
            <a href="mailto:info@lucavizza.it" className="text-primary underline underline-offset-2 hover:text-coral-ink">
              info@lucavizza.it
            </a>
          </p>
          <p className="text-primary/80">
            Mi trovi anche su{" "}
            <a
              href="https://www.instagram.com/makevizza/"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="instagram"
              className="text-primary underline underline-offset-2 hover:text-[#E1306C]"
            >
              Instagram
            </a>{" "}
            e{" "}
            <a
              href="https://www.linkedin.com/in/luca-vizza"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="linkedin"
              className="text-primary underline underline-offset-2 hover:text-[#0077B5]"
            >
              LinkedIn
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
