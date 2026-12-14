import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import ColorBar from "@/components/ColorBar";
import ContactSection from "@/components/ContactSection";
import { getServices } from "@/lib/content";
import { MCS_CHANNEL_URL } from "@/lib/youtube";

const TITLE = "Chi sono | Luca Vizza, contenuti AI, social e video";
const DESCRIPTION =
  "Sono Luca Vizza, vivo in Romagna e lavoro online in tutta Italia. Faccio contenuti visivi con l'AI, social media e video per piccole attività.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "https://lucavizza.it/chi-sono" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "https://lucavizza.it/chi-sono" },
  twitter: { title: TITLE, description: DESCRIPTION },
};

const COME_LAVORO = [
  { title: "Rispondo io", text: "Su WhatsApp trovi me, non un assistente." },
  { title: "Approvi tu", text: "Ogni foto, video o post lo vedi prima che esca." },
  {
    title: "A distanza, quando si può",
    text: "Per i contenuti AI, i social e il montaggio non serve vederci. Per le riprese ci accordiamo.",
  },
];

export default function ChiSonoPage() {
  const services = getServices();

  return (
    <div className="pt-24">
      <div className="max-w-5xl mx-auto px-6">
        <section className="py-12 md:py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <div>
            <span
              className="inline-block text-sm font-bold text-accent-3 uppercase tracking-widest mb-4"
              style={{ fontFamily: "Phenomena, sans-serif" }}
            >
              Chi sono
            </span>
            <h1
              className="text-5xl md:text-6xl font-bold text-primary leading-none mb-4"
              style={{ fontFamily: "Phenomena, sans-serif" }}
            >
              Luca Vizza
            </h1>
            <ColorBar className="w-32 mb-8" height={4} />
            <p className="text-lg text-primary/80 leading-relaxed mb-5">
              Ho 36 anni e vivo in Romagna. Ho lavorato nella scuola, nel turismo,
              negli eventi e nella comunicazione.
            </p>
            <p className="text-lg text-primary/70 leading-relaxed mb-5">
              All&apos;ITS Academy Turismo Emilia-Romagna ho capito come ragionano le
              piccole imprese: cosa le fa funzionare e cosa le frena. Una delle cose che
              le frena è il tempo. Pubblicano tanto, ma con foto e video fatti di corsa.
            </p>
            <p className="text-lg text-primary/70 leading-relaxed mb-5">
              Il mio lavoro parte da lì. Uso l&apos;AI per migliorare e animare le foto
              che hai già, la videocamera quando serve girare dal vivo. E se non hai tempo
              per i social, me ne occupo io.
            </p>
            <p className="text-base text-primary/60 italic border-l-2 border-accent-1 pl-4">
              &ldquo;Cresciamo insieme con l&apos;AI&rdquo;
            </p>
          </div>

          <div className="relative">
            <div className="w-full aspect-square rounded-3xl overflow-hidden border-2 border-accent-1/20 bg-gradient-to-br from-accent-1/10 to-accent-5/10">
              <Image
                src="/luca-vizza-nobg.png"
                alt="Luca Vizza"
                width={600}
                height={600}
                className="w-full h-full object-cover object-top"
                priority
              />
            </div>
            <div className="absolute -bottom-4 -right-2 md:-right-4 bg-primary rounded-2xl px-5 py-3">
              <span
                className="text-white font-bold text-sm block"
                style={{ fontFamily: "Phenomena, sans-serif" }}
              >
                Romagna, online in tutta Italia
              </span>
            </div>
          </div>
        </section>

        <section className="py-12 border-t border-primary/10">
          <h2
            className="text-3xl md:text-4xl font-bold text-primary mb-8"
            style={{ fontFamily: "Phenomena, sans-serif" }}
          >
            Cosa faccio
          </h2>
          <ul className="space-y-5">
            {services.map((s) => (
              <li key={s.slug} className="border-l-4 pl-5" style={{ borderColor: s.color }}>
                <Link
                  href={`/servizi/${s.slug}`}
                  className="text-xl font-bold text-primary hover:text-coral transition-colors"
                  style={{ fontFamily: "Phenomena, sans-serif" }}
                >
                  {s.name} →
                </Link>
                <p className="text-primary/70 leading-relaxed mt-1">{s.card}</p>
              </li>
            ))}
          </ul>
          <p className="text-lg text-primary/70 leading-relaxed mt-10 max-w-2xl">
            Ho anche un canale YouTube,{" "}
            <a
              href={MCS_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-coral underline underline-offset-2"
            >
              Molte Cose Strane
            </a>
            . Giro e monto ogni video da solo, quindi è il posto giusto per vedere come
            lavoro con la videocamera.
          </p>
        </section>

        <section className="py-12 border-t border-primary/10">
          <h2
            className="text-3xl md:text-4xl font-bold text-primary mb-8"
            style={{ fontFamily: "Phenomena, sans-serif" }}
          >
            Come lavoro
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {COME_LAVORO.map((v) => (
              <li key={v.title}>
                <h3
                  className="text-xl font-bold text-primary mb-2"
                  style={{ fontFamily: "Phenomena, sans-serif" }}
                >
                  {v.title}
                </h3>
                <p className="text-primary/70 leading-relaxed">{v.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <ContactSection title="Parliamo della tua attività" />
      </div>
    </div>
  );
}
