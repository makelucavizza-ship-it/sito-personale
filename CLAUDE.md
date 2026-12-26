# CLAUDE.md — Sito Personale Luca Vizza

## Progetto
Sito personale professionale di Luca Vizza, freelance in Romagna che lavora online in tutta Italia.
Offre contenuti visivi AI, social e video a PMI italiane che pubblicano tanto ma con foto e video amatoriali.
Target: food, hospitality, beauty, retail.
Messaggio principale: trasformo le foto fatte col telefono in immagini e video che fanno vendere.

## Servizi (solo questi tre)
1. Contenuti visivi AI → `/servizi/contenuti-visivi-ai`: foto prodotto e video/spot generati con AI partendo dalle foto del cliente
2. Social media → `/servizi/social-media`: strategia social, piano editoriale, gestione
3. Videomaking e video editing → `/servizi/videomaking`: riprese con attrezzatura e montaggio per i social

Non offerti più (non reinserire): agente vocale AI, WhatsApp marketing, CRM, automazioni, email marketing, Meta & Google Ads, SEO & contenuti, audit/calcolatore, collaborazioni con agenzie, bandi.

## Stack tecnico
- Framework: Next.js 14 App Router
- Hosting: Vercel (piano gratuito)
- Dominio: lucavizza.it (IONOS)
- Email: nessun invio dal sito. Il pacchetto `resend` è installato ma non più usato (da decidere con Luca se rimuoverlo)
- Contenuti: file markdown e JSON nella cartella /content
- Stile: Tailwind CSS
- Animazioni: Framer Motion
- Font: Syne (titoli, variabile --font-phenomena) e DM Serif Display (body, variabile --font-sailors) da next/font, al posto di Phenomena e Sailors

## Identità visiva
- Payoff: "Cresciamo insieme con l'AI"
- Logo: LV con linea di colori multipli
- Background: #f5f0eb (warm off-white, dal brand)

### Palette colori
```
--color-primary:   #474747   /* grigio scuro — testo principale */
--color-accent-1:  #3ad3ef   /* azzurro */
--color-accent-2:  #ffbd59   /* giallo */
--color-accent-3:  #5bc783   /* verde */
--color-accent-4:  #544fb3   /* viola */
--color-accent-5:  #5ed5bf   /* turchese */
--color-coral:     #ee826d   /* corallo — accento principale */
--color-bg:        #f5f0eb   /* sfondo warm off-white */
```

### Stile
Minimale, moderno, professionale. Aria bianca tra le sezioni. Tipografia forte.
Le card e le sezioni usano colori accent come bordi o highlights, mai come sfondi pieni (eccetto hero/banner).

## Contatto
L'unico CTA del sito è WhatsApp: https://wa.me/393396663564 con messaggio precompilato
"Ciao Luca, ho visto il tuo sito e vorrei info sui contenuti per i social".
Numero mostrato in chiaro: +39 339 666 3564. Configurazione unica in `src/lib/whatsapp.ts`.
Pulsante WhatsApp fisso su tutte le pagine pubbliche + CTA nelle sezioni. Nessun form di contatto.

## Cursore personalizzato
Componente React globale (`CustomCursor`) che traccia il mouse.
- Default: cerchio vuoto 20px, bordo 1.5px `#474747`
- Hover su link/bottoni: scala a 2.5x, riempito `#ee826d` opacità 0.15
- Hover su zona social LinkedIn: bordo `#0077B5`
- Hover su zona social Instagram: bordo `#E1306C`
- Mobile (< 768px): disabilitato completamente

## Struttura pagine
```
/                                → Home
/servizi/contenuti-visivi-ai     → Contenuti visivi AI
/servizi/social-media            → Social media
/servizi/videomaking             → Videomaking e video editing
/portfolio                       → Reel dei clienti + canale Molte Cose Strane
/chi-sono                        → About
/contatti                        → Contatti (WhatsApp)
/privacy                         → Informativa privacy
/moltecosestrane/privacy|termini → Pagine legali dell'app MolteCoseStrane (NON eliminare, servono all'app)
/open-day, /open-day/vota        → Open Day ITS (non indicizzate, non linkate)
/clienti/*                       → Riservato a eventuali pagine private clienti (noindex, oggi nessuna)
```
Redirect 301 delle URL eliminate in `next.config.mjs`.

## Home — struttura sezioni
1. Navigation top (sticky) + pulsante WhatsApp
2. Hero: contenuti AI in primo piano, foto da telefono → immagini e video che vendono
3. I 3 servizi
4. Portfolio in evidenza (reel Instagram)
5. I 3 video più visti di Molte Cose Strane (calcolati sugli ultimi 15 del feed RSS, il massimo che il feed espone)
6. Chi sono in breve
7. Contatto WhatsApp
8. Footer

## Portfolio
- Reel in `content/portfolio/reel.json` (URL Instagram senza parametri di tracking). Un reel compare solo con `"pubblicato": true`: va messo solo dopo l'ok del cliente
- Nessun reel di clienti va inserito (né nominato nel repo, che è pubblico) prima dell'ok del cliente
- Nel video editing si usano strumenti AI per velocizzare e rendere il risultato più professionale: non sono "contenuti AI"
- Embed ufficiale Instagram (blockquote + embed.js con next/script lazyOnload), caricato solo con consenso "marketing" del banner cookie, altrimenti card con link
- Molte Cose Strane (https://www.youtube.com/@moltecosestrane): in home i 3 più visti, nel portfolio i 3 più recenti, dal feed RSS letto lato server, revalidate 6 ore, senza API key. Thumbnail con click-to-play su youtube-nocookie. Channel ID in `src/lib/youtube.ts`
- Molte Cose Strane è l'esempio dei contenuti visivi AI (video creati con l'AI e montati da Luca). Sta in fondo al portfolio
- Il componente `MolteCoseStrane` è lo stesso in home e in portfolio

## Testi
Frasi brevi e concrete, un'idea per sezione, niente gergo.
Niente aggettivi gonfiati, niente "non solo X ma anche Y", niente elenchi sempre da tre, niente em dash, niente chiusure tipo "in sintesi".
Usare la skill humanizer-it sui testi nuovi.

## Contenuti
- Gestiti tramite file markdown/JSON in `/content/`
- Struttura: `/content/portfolio/`, `/content/servizi/`
- Niente CMS esterno, aggiornati direttamente con Claude Code
- Frontmatter YAML per metadati

## Note importanti
- P.IVA 04880630407, mostrata nel footer
- Prezzi: NON visibili sul sito
- Pesce mandarino: non inserire nuovi elementi
- Il payoff ufficiale è "Cresciamo insieme con l'AI"
- Ogni modifica ai contenuti avviene sui file markdown/JSON, non sul codice

## Variabili d'ambiente richieste
```
ANTHROPIC_API_KEY=       # Solo per /open-day (messaggio AI)
OPEN_DAY_KEY=            # Solo per /open-day
UPSTASH_REDIS_REST_URL=  # Solo per /open-day
UPSTASH_REDIS_REST_TOKEN=
```

## Decisioni tecniche (aggiornare ad ogni step)
- 2026-12-26: In home Molte Cose Strane mostra i 3 video più visti (views da media:statistics del feed RSS, sugli ultimi 15 video). Il portfolio resta sui più recenti.
- 2026-12-15: Eliminato l'onboarding privato del cliente (pagina sotto /clienti/ e relativa API in /api/onboarding/). Nessuna pagina usa più Resend; privacy aggiornata.
- 2026-12-14: Riposizionamento su contenuti visivi AI, social e videomaking. Eliminate /servizi/automazione-ai, /servizi/marketing-digitale, /audit (+ /api/audit), /agenzie, /risorse/bandi-digitalizzazione-romagna, /api/contact e il form contatti, i case study dei siti web. Redirect 301 in next.config.mjs. Unico CTA WhatsApp. Portfolio rifatto con reel Instagram e feed YouTube di Molte Cose Strane. Gli embed di terze parti seguono la categoria "marketing" del banner cookie (evento `lv-consent-change`).
- 2026-12-14: Portfolio senza reel di clienti finché non arrivano gli ok. Tolto CAPS. Molte Cose Strane presentato come contenuti AI, video verticali (shorts).
- 2026-12-13: Aggiunte /moltecosestrane/privacy e /moltecosestrane/termini (IT+EN, testo fornito da Luca, da non riscrivere) per la registrazione dell'app MolteCoseStrane Publisher su TikTok for Developers e Meta. Pubbliche e indicizzabili, in sitemap, link discreti nel footer accanto a Informativa Privacy. Componente condiviso AppLegalPage con lo stile di /privacy.
- 2026-11-02: Aggiunto un form di onboarding privato per un cliente sotto /clienti/ (slug casuale, noindex + X-Robots-Tag da next.config, fuori da sitemap e robots.txt, senza nav/footer via SiteChrome). Invio con Resend in testo semplice a info@lucavizza.it da /api/onboarding/, con honeypot, limite 5 invii/ora per IP (Redis se configurato, altrimenti in memoria) e nessun log del contenuto. Le password non vengono mai salvate nella bozza in localStorage.
- 2026-09-24: Riscritti i contenuti di /open-day con il nuovo speech "1h15" concordato col tutor ITS: 6 domande (3 conoscitive consecutive senza slide, poi 3 domanda+blocco slide su bisogni/mestieri/project work), via i vecchi 7 blocchi tematici. Nuovo modello dati a layout (keyword/quote/split/icon-row/role-list) per le slide al posto del set fisso precedente.
- 2026-09-22: Aggiunte /open-day e /open-day/vota (non indicizzate, non linkate) per sondaggi live e slide durante l'Open Day ITS Cesena. Stato condiviso su Redis (Upstash, non Supabase — non collegato al progetto) con polling ogni 1.5s invece di WebSocket, per reggere il wifi scolastico. Nuovo componente SiteChrome per escludere Navigation/Footer/CookieBanner su queste route a schermo intero.
- 2026-07-06: Rimossa la sezione "Guide" (/guide e tutte le pagine correlate) e i link ad essa da Navigation, sitemap e pagine servizi.
- 2026-07-06: Rimossa la sezione "collab gratuita con 5 aziende" (PilotBanner in home, FAQ dedicata, riferimenti in portfolio) e tutti i riferimenti nel resto del sito.
- 2026-04-20: Inizializzato progetto. Scelto Next.js 14 App Router per SSR/SSG e routing nativo.
- 2026-04-20: Tailwind CSS v3 per utility-first styling coerente con design system.
- 2026-04-20: Framer Motion per animazioni (typewriter, accordion FAQ, carosello).
- 2026-04-20: Font self-hosted in /public/fonts (Phenomena + Sailors non su Google Fonts).
- 2026-04-20: Gray-based palette con accents multipli — usati come highlights, non sfondi pieni.
