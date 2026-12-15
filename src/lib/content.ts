import fs from "fs";
import path from "path";
import matter from "gray-matter";

const contentDir = path.join(process.cwd(), "content");

export type ServiceSlug = "contenuti-visivi-ai" | "social-media" | "videomaking";

export interface Service {
  slug: ServiceSlug;
  order: number;
  name: string;
  color: string;
  card: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  items: { title: string; text: string }[];
  note?: string;
  steps: string[];
  forWho: string;
}

export function getServices(): Service[] {
  const dir = path.join(contentDir, "servizi");
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => matter(fs.readFileSync(path.join(dir, f), "utf-8")).data as Service)
    .sort((a, b) => a.order - b.order);
}

export function getService(slug: ServiceSlug): Service {
  const file = path.join(contentDir, "servizi", `${slug}.md`);
  return matter(fs.readFileSync(file, "utf-8")).data as Service;
}

export interface Reel {
  url: string;
  client: string;
  service: ServiceSlug;
  text: string;
  pubblicato: boolean;
}

// Solo i reel con l'ok del cliente ("pubblicato": true in reel.json).
export function getPortfolio(): { reel: Reel[] } {
  const raw = fs.readFileSync(path.join(contentDir, "portfolio", "reel.json"), "utf-8");
  const data = JSON.parse(raw);
  const reel: Reel[] = (data.reel ?? []).filter((r: Reel) => r.pubblicato === true);
  return { reel };
}
