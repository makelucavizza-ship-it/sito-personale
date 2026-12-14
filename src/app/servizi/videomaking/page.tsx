import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";
import { getService } from "@/lib/content";

const service = getService("videomaking");

export const metadata: Metadata = {
  title: service.metaTitle,
  description: service.metaDescription,
  alternates: { canonical: "https://lucavizza.it/servizi/videomaking" },
  openGraph: {
    title: `${service.metaTitle} | Luca Vizza`,
    description: service.metaDescription,
    url: "https://lucavizza.it/servizi/videomaking",
  },
  twitter: { title: `${service.metaTitle} | Luca Vizza`, description: service.metaDescription },
};

export default function Page() {
  return <ServicePage service={service} />;
}
