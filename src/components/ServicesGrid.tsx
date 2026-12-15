import Link from "next/link";
import type { Service } from "@/lib/content";

export default function ServicesGrid({ services }: { services: Service[] }) {
  return (
    <ul className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {services.map((s) => (
        <li key={s.slug}>
          <Link
            href={`/servizi/${s.slug}`}
            className="group flex flex-col h-full rounded-2xl border-2 bg-white/40 p-6 md:p-7 hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
            style={{ borderColor: s.color + "55" }}
          >
            <span className="block w-10 h-1.5 rounded-full mb-5" style={{ backgroundColor: s.color }} />
            <h3
              className="text-2xl font-bold text-primary mb-3 leading-tight"
              style={{ fontFamily: "Phenomena, sans-serif" }}
            >
              {s.name}
            </h3>
            <p className="text-primary/80 leading-relaxed mb-6">{s.card}</p>
            <span className="mt-auto text-sm font-bold text-primary/80 group-hover:text-coral-ink transition-colors">
              Come funziona →
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
