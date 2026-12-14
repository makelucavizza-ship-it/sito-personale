import Link from "next/link";
import type { Service } from "@/lib/content";
import { getPortfolio } from "@/lib/content";
import ContactSection from "./ContactSection";
import ReelGrid from "./ReelGrid";
import { WhatsAppCTA } from "./WhatsAppButton";

export default function ServicePage({ service }: { service: Service }) {
  const reel = getPortfolio().reel.filter((r) => r.service === service.slug);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.metaDescription,
    url: `https://lucavizza.it/servizi/${service.slug}`,
    areaServed: { "@type": "Country", name: "Italia" },
    provider: { "@type": "ProfessionalService", name: "Luca Vizza", url: "https://lucavizza.it" },
  };

  return (
    <div className="pt-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <div className="max-w-5xl mx-auto px-6">
        <section className="py-12 md:py-16">
          <span
            className="inline-flex items-center gap-3 text-sm font-bold uppercase tracking-widest mb-4 text-primary/80"
            style={{ fontFamily: "Phenomena, sans-serif" }}
          >
            <span className="w-8 h-1.5 rounded-full" style={{ backgroundColor: service.color }} />
            Servizio
          </span>
          <h1
            className="text-4xl md:text-6xl font-bold text-primary leading-[1.05] mb-6 text-balance"
            style={{ fontFamily: "Phenomena, sans-serif" }}
          >
            {service.h1}
          </h1>
          <p className="text-xl text-primary/80 max-w-2xl leading-relaxed mb-8">{service.intro}</p>
          <WhatsAppCTA />
        </section>

        <section className="py-12 border-t border-primary/10">
          <h2
            className="text-3xl font-bold text-primary mb-8"
            style={{ fontFamily: "Phenomena, sans-serif" }}
          >
            Cosa ricevi
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
            {service.items.map((it) => (
              <li key={it.title} className="border-l-4 pl-5" style={{ borderColor: service.color }}>
                <h3
                  className="text-xl font-bold text-primary mb-2"
                  style={{ fontFamily: "Phenomena, sans-serif" }}
                >
                  {it.title}
                </h3>
                <p className="text-primary/80 leading-relaxed">{it.text}</p>
              </li>
            ))}
          </ul>
          {service.note && (
            <p className="mt-10 text-lg text-primary max-w-2xl leading-relaxed">{service.note}</p>
          )}
        </section>

        <section className="py-12 border-t border-primary/10 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2
              className="text-3xl font-bold text-primary mb-6"
              style={{ fontFamily: "Phenomena, sans-serif" }}
            >
              Come si parte
            </h2>
            <ol className="space-y-4">
              {service.steps.map((step, i) => (
                <li key={step} className="flex gap-4">
                  <span
                    className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-primary"
                    style={{ backgroundColor: service.color + "33", fontFamily: "Phenomena, sans-serif" }}
                  >
                    {i + 1}
                  </span>
                  <p className="text-primary/80 leading-relaxed pt-1">{step}</p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2
              className="text-3xl font-bold text-primary mb-6"
              style={{ fontFamily: "Phenomena, sans-serif" }}
            >
              Per chi è
            </h2>
            <p className="text-primary/80 text-lg leading-relaxed">{service.forWho}</p>
          </div>
        </section>

        {reel.length > 0 && (
          <section className="py-12 border-t border-primary/10">
            <div className="flex items-end justify-between gap-4 mb-8">
              <h2
                className="text-3xl font-bold text-primary"
                style={{ fontFamily: "Phenomena, sans-serif" }}
              >
                Un esempio
              </h2>
              <Link href="/portfolio" className="text-sm font-bold text-coral-ink underline underline-offset-2">
                Tutti i lavori →
              </Link>
            </div>
            <ReelGrid reel={reel} />
          </section>
        )}

        <ContactSection />
      </div>
    </div>
  );
}
