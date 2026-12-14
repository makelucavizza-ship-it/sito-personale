import Link from "next/link";
import Image from "next/image";
import { WHATSAPP_URL, WHATSAPP_DISPLAY } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppButton";
import { MCS_CHANNEL_URL } from "@/lib/youtube";

export default function Footer() {
  return (
    <footer className="bg-primary text-bg mt-20">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="mb-6">
              <Image
                src="/logo-full.png"
                alt="Luca Vizza"
                width={260}
                height={55}
                className="brightness-0 invert"
              />
            </div>
            <p className="text-bg/70 text-sm leading-relaxed">
              Contenuti con l&apos;AI e video per i social
              <br />
              di piccole attività in tutta Italia.
            </p>
          </div>

          {/* Links */}
          <div>
            <p
              className="text-bg/75 text-xs uppercase tracking-widest mb-4"
              style={{ fontFamily: "Phenomena, sans-serif" }}
            >
              Pagine
            </p>
            <ul className="space-y-2">
              {[
                { href: "/servizi/contenuti-visivi-ai", label: "Contenuti visivi AI" },
                { href: "/servizi/social-media", label: "Social media" },
                { href: "/servizi/videomaking", label: "Videomaking e video editing" },
                { href: "/portfolio", label: "Lavori" },
                { href: "/chi-sono", label: "Chi sono" },
                { href: "/contatti", label: "Contatti" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-bg/70 hover:text-bg transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <p
              className="text-bg/75 text-xs uppercase tracking-widest mb-4"
              style={{ fontFamily: "Phenomena, sans-serif" }}
            >
              Contatti e social
            </p>
            <div className="flex flex-col gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-bg/80 hover:text-bg transition-colors group"
              >
                <span className="w-8 h-8 rounded-full border border-bg/20 flex items-center justify-center group-hover:border-[#25D366] group-hover:bg-[#25D366]/10 transition-all">
                  <WhatsAppIcon size={14} />
                </span>
                <span className="tabular-nums">{WHATSAPP_DISPLAY}</span>
              </a>
              <a
                href={MCS_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-bg/70 hover:text-bg transition-colors group"
              >
                <span className="w-8 h-8 rounded-full border border-bg/20 flex items-center justify-center group-hover:border-[#ff0000] group-hover:bg-[#ff0000]/10 transition-all">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 00.5 6.2 31 31 0 000 12a31 31 0 00.5 5.8 3 3 0 002.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 002.1-2.1A31 31 0 0024 12a31 31 0 00-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
                  </svg>
                </span>
                YouTube · Molte Cose Strane
              </a>
              <a
                href="https://www.linkedin.com/in/luca-vizza"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="linkedin"
                className="flex items-center gap-3 text-sm text-bg/70 hover:text-bg transition-colors group"
              >
                <span className="w-8 h-8 rounded-full border border-bg/20 flex items-center justify-center group-hover:border-[#0077B5] group-hover:bg-[#0077B5]/10 transition-all">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z" />
                  </svg>
                </span>
                LinkedIn
              </a>
              <a
                href="https://www.instagram.com/makevizza/"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="instagram"
                className="flex items-center gap-3 text-sm text-bg/70 hover:text-bg transition-colors group"
              >
                <span className="w-8 h-8 rounded-full border border-bg/20 flex items-center justify-center group-hover:border-[#E1306C] group-hover:bg-[#E1306C]/10 transition-all">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </span>
                Instagram
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-bg/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative">
          <Link href="/pesce" className="absolute right-0 bottom-0 opacity-30 hover:opacity-60 transition-opacity duration-300" title="🐠">
            <Image src="/pesce-mandarino-2-nobg.png" alt="" width={110} height={57} className="brightness-0 invert drop-shadow-sm" />
          </Link>
          <p className="text-bg/70 text-xs">
            © {new Date().getFullYear()} Luca Vizza · P.IVA 04880630407
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 md:pr-32">
            <Link
              href="/privacy"
              className="text-xs text-bg/80 hover:text-bg transition-colors underline underline-offset-2"
            >
              Informativa Privacy
            </Link>
            <Link
              href="/moltecosestrane/privacy"
              className="text-xs text-bg/70 hover:text-bg/70 transition-colors"
            >
              MolteCoseStrane – Privacy app
            </Link>
            <Link
              href="/moltecosestrane/termini"
              className="text-xs text-bg/70 hover:text-bg/70 transition-colors"
            >
              Termini app
            </Link>
            <Link
              href="/contatti"
              className="text-xs text-bg/70 hover:text-bg/70 transition-colors"
            >
              contatti →
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
