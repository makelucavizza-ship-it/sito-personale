import type { Metadata } from "next";
import Link from "next/link";
import ReelGrid from "@/components/ReelGrid";
import MolteCoseStrane from "@/components/MolteCoseStrane";
import ContactSection from "@/components/ContactSection";
import { getPortfolio, getServices } from "@/lib/content";

const DESCRIPTION =
  "Video girati e montati per i miei clienti e i contenuti AI del mio canale YouTube, Molte Cose Strane.";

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
  const { reel } = getPortfolio();

  return (
    <div className="pt-24">
      <div className="max-w-5xl mx-auto px-6">
        <section className="py-12 md:py-16">
          <span
            className="inline-block text-sm font-bold text-coral-ink uppercase tracking-widest mb-4"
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
          <p className="text-xl text-primary/80 max-w-2xl leading-relaxed">
            {reel.length > 0
              ? "I video dei clienti sono come li trovi sui loro profili. In fondo c'è il mio canale YouTube, con i contenuti che creo con l'AI."
              : "Qui sotto trovi il mio canale YouTube, Molte Cose Strane: video creati con l'AI e montati da me."}
          </p>
        </section>

        {services.map((s) => {
          const items = reel.filter((r) => r.service === s.slug);
          if (items.length === 0) return null;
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
                  className="text-sm font-bold text-coral-ink underline underline-offset-2"
                >
                  Il servizio →
                </Link>
              </div>
              {s.slug === "videomaking" && (
                <p className="text-primary/80 max-w-2xl leading-relaxed mb-8">
                  Nel montaggio uso anche strumenti AI: accorciano i passaggi ripetitivi e
                  rendono il risultato più professionale. Le riprese restano vere.
                </p>
              )}
              <ReelGrid reel={items} />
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
