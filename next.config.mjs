/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Thumbnail dei video YouTube (Molte Cose Strane), servite da next/image
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" }],
  },
  async redirects() {
    return [
      // Riposizionamento 2026-12: servizi e strumenti non più offerti
      { source: "/servizi/automazione-ai", destination: "/servizi/contenuti-visivi-ai", statusCode: 301 },
      { source: "/servizi/marketing-digitale", destination: "/servizi/social-media", statusCode: 301 },
      { source: "/audit", destination: "/", statusCode: 301 },
      { source: "/agenzie", destination: "/", statusCode: 301 },
      { source: "/risorse/bandi-digitalizzazione-romagna", destination: "/", statusCode: 301 },
      // Vecchi case study (solo questi slug: /portfolio/*.jpg sono immagini in /public)
      {
        source: "/portfolio/:slug(alessandra-spadaro-nutrizionista|caps-security-services|dl-solar-clean)",
        destination: "/portfolio",
        statusCode: 301,
      },
    ];
  },
  async headers() {
    const noindex = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];
    return [
      // Pagine private per i clienti: mai indicizzate
      { source: "/clienti/:path*", headers: noindex },
      { source: "/api/onboarding/:path*", headers: noindex },
    ];
  },
};

export default nextConfig;
