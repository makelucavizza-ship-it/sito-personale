import type { Metadata } from "next";
import AppLegalPage, { type Section } from "../AppLegalPage";

export const metadata: Metadata = {
  title: "Termini d'uso – MolteCoseStrane Publisher",
  description:
    "Termini d'uso di MolteCoseStrane Publisher, lo strumento interno di Luca Vizza per pubblicare i video del progetto MolteCoseStrane.",
  robots: { index: true, follow: true },
};

const sections: Section[] = [
  {
    heading: "Italiano",
    blocks: [
      {
        lead: "Il servizio.",
        text: "MolteCoseStrane Publisher è uno strumento interno di Luca Vizza che pubblica i video del progetto MolteCoseStrane sui suoi account YouTube, Instagram, Facebook e TikTok. Non è venduto né messo a disposizione di altre persone.",
      },
      {
        lead: "Chi può usarlo.",
        text: "Solo il titolare, e solo sugli account di cui è proprietario o amministratore.",
      },
      {
        lead: "Contenuti.",
        text: "I video pubblicati sono prodotti dal titolare, che ne è responsabile. Ogni contenuto rispetta le regole delle piattaforme su cui viene pubblicato: linee guida della community, diritti d'autore (musiche e immagini con licenza libera o d'uso, con i crediti indicati), trasparenza sui contenuti generati con l'intelligenza artificiale.",
      },
      {
        lead: "Uso delle piattaforme.",
        text: "Lo strumento usa le API ufficiali di Google/YouTube, Meta e TikTok e ne rispetta i termini, i limiti di pubblicazione e le regole sui dati. Non automatizza like, commenti, follow o altre interazioni con altri account.",
      },
      {
        lead: "Nessuna garanzia.",
        text: "Lo strumento è fornito così com'è, per uso interno. Le pubblicazioni possono non riuscire per cause legate alle piattaforme.",
      },
      {
        lead: "Modifiche e contatti.",
        text: "Questi termini possono essere aggiornati; la data in alto indica l'ultima versione. Contatti: https://www.lucavizza.it/contatti. Privacy: https://www.lucavizza.it/moltecosestrane/privacy.",
      },
    ],
  },
  {
    heading: "English",
    blocks: [
      {
        lead: "The service.",
        text: "MolteCoseStrane Publisher is an internal tool by Luca Vizza that publishes the videos of the MolteCoseStrane project on his YouTube, Instagram, Facebook and TikTok accounts. It is not sold or made available to other people.",
      },
      {
        lead: "Who can use it.",
        text: "Only the owner, and only on accounts he owns or manages.",
      },
      {
        lead: "Content.",
        text: "Published videos are produced by the owner, who is responsible for them. All content follows the rules of the platforms where it is published: community guidelines, copyright (music and images under free or usage licenses, with credits), and transparency about AI-generated content.",
      },
      {
        lead: "Use of platforms.",
        text: "The tool uses the official Google/YouTube, Meta and TikTok APIs and complies with their terms, publishing limits and data rules. It does not automate likes, comments, follows or any other interaction with other accounts.",
      },
      {
        lead: "No warranty.",
        text: "The tool is provided as is, for internal use. Publishing may fail for reasons related to the platforms.",
      },
      {
        lead: "Changes and contact.",
        text: "These terms may be updated; the date above shows the latest version. Contact: https://www.lucavizza.it/contatti. Privacy: https://www.lucavizza.it/moltecosestrane/privacy.",
      },
    ],
  },
];

export default function MolteCoseStraneTerminiPage() {
  return (
    <AppLegalPage
      title="Termini d'uso – MolteCoseStrane Publisher"
      updated="Ultimo aggiornamento: 13 dicembre 2026"
      sections={sections}
    />
  );
}
