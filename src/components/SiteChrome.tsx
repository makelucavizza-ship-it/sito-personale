"use client";

import { usePathname } from "next/navigation";
import Navigation from "./Navigation";
import Footer from "./Footer";
import CookieBanner from "./CookieBanner";
import { WhatsAppFloating } from "./WhatsAppButton";

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // /open-day è una vista a schermo intero per la regia e per il voto da smartphone:
  // niente nav, footer o banner cookie del sito sopra.
  // /clienti/* sono pagine private per i clienti, con il loro header minimale.
  if (pathname?.startsWith("/open-day") || pathname?.startsWith("/clienti/")) {
    return <>{children}</>;
  }

  return (
    <>
      <Navigation />
      <main>{children}</main>
      <Footer />
      <WhatsAppFloating />
      <CookieBanner />
    </>
  );
}
