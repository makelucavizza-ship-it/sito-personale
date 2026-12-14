/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Thumbnail dei video YouTube (Molte Cose Strane), servite da next/image
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" }],
  },
  async redirects() {
    return [
      // Riposizionamento 2026-12: servizi e strumenti non più offerti
      { source: "/servizi/automazione-ai", destination: "/servizi/contenuti-visivi-ai", permanent: true },
      { source: "/servizi/marketing-digitale", destination: "/servizi/social-media", permanent: true },
      { source: "/audit", destination: "/", permanent: true },
      { source: "/agenzie", destination: "/", permanent: true },
      { source: "/risorse/bandi-digitalizzazione-romagna", destination: "/", permanent: true },
      { source: "/portfolio/:slug", destination: "/portfolio", permanent: true },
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
