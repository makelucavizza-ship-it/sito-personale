import type { Metadata } from "next";
import { Syne, DM_Serif_Display } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import SiteChrome from "@/components/SiteChrome";

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-phenomena",
  display: "swap",
});

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-sailors",
  display: "swap",
});

const DEFAULT_TITLE = "Luca Vizza | Contenuti AI e video per i social";
const DEFAULT_DESCRIPTION =
  "Trasformo le foto fatte col telefono in immagini e video che fanno vendere. Contenuti visivi AI, social media e videomaking per PMI italiane.";

export const metadata: Metadata = {
  metadataBase: new URL("https://lucavizza.it"),
  title: {
    default: DEFAULT_TITLE,
    template: "%s | Luca Vizza",
  },
  description: DEFAULT_DESCRIPTION,
  authors: [{ name: "Luca Vizza" }],
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: "https://lucavizza.it",
    siteName: "Luca Vizza",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="it" className={`${syne.variable} ${dmSerif.variable}`}>
      <body>
        <SiteChrome>{children}</SiteChrome>
        <Analytics />
        {/* Consent Mode v2 — imposta default PRIMA che GA4 carichi */}
        <Script id="ga4-consent" strategy="beforeInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          var EU = ['AT','BE','BG','CY','CZ','DE','DK','EE','ES','FI','FR','GB',
                    'GR','HR','HU','IE','IS','IT','LI','LT','LU','LV','MT','NL',
                    'NO','PL','PT','RO','SE','SI','SK','CH'];
          try {
            var c = JSON.parse(localStorage.getItem('lv_cookie_consent') || 'null');
            // Regioni EU/SEE: segui il consenso dell'utente
            gtag('consent', 'default', {
              analytics_storage: c && c.analytics ? 'granted' : 'denied',
              ad_storage: c && c.marketing ? 'granted' : 'denied',
              ad_user_data: c && c.marketing ? 'granted' : 'denied',
              ad_personalization: c && c.marketing ? 'granted' : 'denied',
              wait_for_update: 500,
              region: EU,
            });
          } catch(e) {
            gtag('consent', 'default', {
              analytics_storage: 'denied',
              ad_storage: 'denied',
              ad_user_data: 'denied',
              ad_personalization: 'denied',
              wait_for_update: 500,
              region: EU,
            });
          }
          // Fuori EU: granted di default (nessun banner richiesto)
          gtag('consent', 'default', {
            analytics_storage: 'granted',
            ad_storage: 'granted',
            ad_user_data: 'granted',
            ad_personalization: 'granted',
          });
        `}</Script>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-7PTK1QG0CG" strategy="afterInteractive" />
        <Script id="ga4" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-7PTK1QG0CG');
        `}</Script>
      </body>
    </html>
  );
}
