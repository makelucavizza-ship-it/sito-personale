import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ReelGrid from "@/components/ReelGrid";
import MolteCoseStrane from "@/components/MolteCoseStrane";
import ContactSection from "@/components/ContactSection";
import { getPortfolio, getServices } from "@/lib/content";

const DESCRIPTION =
  "Reel e contenuti realizzati per i miei clienti: video generati con l'AI, riprese e montaggio, gestione social. Più i video del mio canale Molte Cose Strane.";

export const metadata: Metadata = {
  title: "Lavori",
  description: DESCRIPTION,
  alternates: { canonical: "https://lucavizza.it/portfolio" },
  openGraph: { title: "Lavori | Luca Vizza", description: DESCRIPTION, url: "https://lucavizza.it/portfolio" },
  twitter: { title: "Lavori | Luca Vizza", description: DESCRIPTION },
};

export const revalidate = 21600;

export default function PortfolioPage() {
  const services = getServices();
  const { reel, profili } = getPortfolio();

  return (
    <div className="pt-24">
      <div className="max-w-5xl mx-auto px-6">
        <section className="py-12 md:py-16">
          <span
            className="inline-block text-sm font-bold text-coral uppercase tracking-widest mb-4"
            style={{ fontFamily: "Phenomena, sans-serif" }}
          >
            Lavori
          </span>
          <h1
            className="text-4xl md:text-6xl font-bold text-primary leading-[1.05] mb-6"
            style={{ fontFamily: "Phenomena, sans-serif" }}
          >
            Quello che ho fatto finora
          </h1>
          <p className="text-xl text-primary/70 max-w-2xl leading-relaxed">
            Qui trovi i contenuti così come sono usciti sui profili dei clienti.
          </p>
        </section>

        {services.map((s) => {
          const items = reel.filter((r) => r.service === s.slug);
          const profiles = profili.filter((p) => p.service === s.slug);
          if (items.length === 0 && profiles.length === 0) return null;
          return (
            <section key={s.slug} className="py-12 border-t border-primary/10">
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 mb-8">
                <h2
                  className="text-3xl md:text-4xl font-bold text-primary"
                  style={{ fontFamily: "Phenomena, sans-serif" }}
                >
                  <span className="inline-block w-8 h-1.5 rounded-full align-middle mr-3" style={{ backgroundColor: s.color }} />
                  {s.name}
                </h2>
                <Link
                  href={`/servizi/${s.slug}`}
                  className="text-sm font-bold text-coral underline underline-offset-2"
                >
                  Il servizio →
                </Link>
              </div>
              {items.length > 0 && <ReelGrid reel={items} />}
              {profiles.length > 0 && (
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {profiles.map((p) => (
                    <li key={p.url}>
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex gap-5 items-center rounded-2xl border-2 border-primary/10 bg-white/50 p-4 hover:border-primary/30 transition-colors"
                      >
                        {p.image && (
                          <Image
                            src={p.image}
                            alt=""
                            width={96}
                            height={96}
                            className="w-24 h-24 rounded-xl object-cover flex-shrink-0"
                          />
                        )}
                        <span>
                          <span
                            className="block font-bold text-primary"
                            style={{ fontFamily: "Phenomena, sans-serif" }}
                          >
                            {p.client}
                          </span>
                          <span className="block text-sm text-primary/60 leading-relaxed mb-2">{p.text}</span>
                          <span className="text-sm font-bold text-coral group-hover:underline">
                            Vedi il profilo Instagram ↗
                          </span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}

        <div className="border-t border-primary/10">
          <MolteCoseStrane />
        </div>

        <ContactSection title="Vuoi qualcosa di simile per la tua attività?" />
      </div>
    </div>
  );
}
