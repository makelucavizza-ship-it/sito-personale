import Link from "next/link";
import { Fragment } from "react";

// Pagine legali dell'app MolteCoseStrane Publisher (TikTok for Developers, Meta).
// Il testo è quello fornito da Luca e va riportato così com'è.

export type Block =
  | { lead: string; text: string }
  | { lead: string; text: string; list: string[]; after: string }
  | { text: string };

export type Section = { heading: string; blocks: Block[] };

const URL_RE = /(https:\/\/www\.lucavizza\.it\/[a-z0-9/-]*[a-z0-9])/g;

function Linkify({ text }: { text: string }) {
  const parts = text.split(URL_RE);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <a
            key={i}
            href={part.replace("https://www.lucavizza.it", "") || "/"}
            className="text-coral underline underline-offset-2 break-all"
          >
            {part}
          </a>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        )
      )}
    </>
  );
}

function BlockView({ block }: { block: Block }) {
  const lead = "lead" in block ? (
    <strong className="font-bold text-primary">{block.lead}</strong>
  ) : null;

  if ("list" in block) {
    return (
      <div>
        <p className="text-sm leading-relaxed">
          {lead} <Linkify text={block.text} />
        </p>
        <ul className="list-disc list-inside mt-2 space-y-1 text-sm text-primary/70">
          {block.list.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="text-sm leading-relaxed mt-3">{block.after}</p>
      </div>
    );
  }

  return (
    <p className="text-sm leading-relaxed">
      {lead}
      {lead ? " " : null}
      <Linkify text={block.text} />
    </p>
  );
}

export default function AppLegalPage({
  title,
  updated,
  sections,
}: {
  title: string;
  updated: string;
  sections: Section[];
}) {
  return (
    <div className="pt-24 pb-24 px-6">
      <div className="max-w-3xl mx-auto">
        <span
          className="inline-block text-sm font-bold text-primary/40 uppercase tracking-widest mb-4"
          style={{ fontFamily: "Phenomena, sans-serif" }}
        >
          Documenti legali
        </span>
        <h1
          className="text-4xl md:text-5xl font-bold text-primary mb-4 leading-none [overflow-wrap:anywhere]"
          style={{ fontFamily: "Phenomena, sans-serif" }}
        >
          {title}
        </h1>
        <p className="text-primary/50 text-sm mb-12">{updated}</p>

        <div className="space-y-14 text-primary/80 leading-relaxed">
          {sections.map((section) => (
            <section key={section.heading}>
              <h2
                className="text-2xl font-bold text-primary mb-6"
                style={{ fontFamily: "Phenomena, sans-serif" }}
              >
                {section.heading}
              </h2>
              <div className="space-y-5">
                {section.blocks.map((block, i) => (
                  <BlockView key={i} block={block} />
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-primary/10">
          <Link href="/" className="text-sm text-primary/50 hover:text-primary transition-colors">
            ← Torna alla home
          </Link>
        </div>
      </div>
    </div>
  );
}
