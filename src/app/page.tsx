import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/home/Hero";
import ServicesGrid from "@/components/ServicesGrid";
import ReelGrid from "@/components/ReelGrid";
import MolteCoseStrane from "@/components/MolteCoseStrane";
import ContactSection from "@/components/ContactSection";
import { getPortfolio, getServices } from "@/lib/content";
import { WHATSAPP_URL } from "@/lib/whatsapp";

const TITLE = "Foto e video con l'AI per i social delle PMI | Luca Vizza";
const DESCRIPTION =
  "Trasformo le foto fatte col telefono in immagini e video che fanno vendere. Contenuti visivi AI, social media e videomaking per food, hospitality, beauty e retail in tutta Italia.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "https://lucavizza.it" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "https://lucavizza.it" },
  twitter: { title: TITLE, description: DESCRIPTION },
};

export const revalidate = 21600;

export default function HomePage() {
  const services = getServices();
  const { reel } = getPortfolio();

  const professionalServiceSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Luca Vizza",
    url: "https://lucavizza.it",
    image: "https://lucavizza.it/luca-vizza.png",
    description: DESCRIPTION,
    slogan: "Cresciamo insieme con l'AI",
    areaServed: { "@type": "Country", name: "Italia" },
    address: { "@type": "PostalAddress", addressRegion: "Emilia-Romagna", addressCountry: "IT" },
    telephone: "+393396663564",
    sameAs: [
      "https://www.instagram.com/makevizza/",
      "https://www.linkedin.com/in/luca-vizza",
      "https://www.youtube.com/@moltecosestrane",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: "+393396663564",
      url: WHATSAPP_URL,
      availableLanguage: "Italian",
    },
    knowsAbout: ["Contenuti visivi AI", "Social media marketing", "Videomaking", "Video editing"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Servizi",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.name,
          description: s.metaDescription,
          url: `https://lucavizza.it/servizi/${s.slug}`,
        },
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalServiceSchema) }}
      />
      <Hero />

      <div className="max-w-5xl mx-auto px-6">
        <section className="py-16 md:py-20">
          <h2
            className="text-4xl md:text-5xl font-bold text-primary mb-4"
            style={{ fontFamily: "Phenomena, sans-serif" }}
          >
            Cosa faccio
          </h2>
          <p className="text-primary/80 text-lg max-w-xl mb-10">
            Tre servizi. Puoi prenderne uno o metterli insieme.
          </p>
          <ServicesGrid services={services} />
        </section>

        <div id="lavori" className="scroll-mt-20">
          {reel.length > 0 && (
          <section className="py-16">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
              <div>
                <h2
                  className="text-4xl md:text-5xl font-bold text-primary mb-4"
                  style={{ fontFamily: "Phenomena, sans-serif" }}
                >
                  Lavori recenti
                </h2>
                <p className="text-primary/80 text-lg max-w-xl">
                  Reel pubblicati dai miei clienti su Instagram.
                </p>
              </div>
              <Link href="/portfolio" className="text-sm font-bold text-coral-ink underline underline-offset-2">
                Tutti i lavori →
              </Link>
            </div>
            <ReelGrid reel={reel} />
          </section>
          )}
          <MolteCoseStrane sort="popular" />
        </div>

        <section className="py-16 grid grid-cols-1 md:grid-cols-[200px_1fr] gap-8 md:gap-12 items-center">
          <div className="w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden bg-gradient-to-br from-accent-1/20 to-accent-5/15">
            <Image
              src="/luca-vizza-nobg.png"
              alt="Luca Vizza"
              width={192}
              height={192}
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div>
            <h2
              className="text-3xl md:text-4xl font-bold text-primary mb-4"
              style={{ fontFamily: "Phenomena, sans-serif" }}
            >
              Sono Luca
            </h2>
            <p className="text-lg text-primary/80 max-w-2xl leading-relaxed mb-4">
              Vivo in Romagna e lavoro online con attività di tutta Italia. Prima ho
              lavorato nel turismo, negli eventi e nella comunicazione. Oggi preparo foto e
              video per i social di chi non ha il tempo di farli da solo.
            </p>
            <Link href="/chi-sono" className="text-sm font-bold text-coral-ink underline underline-offset-2">
              Di più su di me →
            </Link>
          </div>
        </section>

        <ContactSection />
      </div>
    </>
  );
}
