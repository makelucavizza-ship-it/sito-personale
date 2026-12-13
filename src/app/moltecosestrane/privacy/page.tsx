import type { Metadata } from "next";
import AppLegalPage, { type Section } from "../AppLegalPage";

export const metadata: Metadata = {
  title: "Privacy policy – MolteCoseStrane Publisher",
  description:
    "Privacy policy di MolteCoseStrane Publisher, lo strumento interno di Luca Vizza per pubblicare i video del progetto MolteCoseStrane.",
  robots: { index: true, follow: true },
};

const sections: Section[] = [
  {
    heading: "Italiano",
    blocks: [
      {
        lead: "Chi siamo.",
        text: "MolteCoseStrane Publisher è uno strumento interno usato da Luca Vizza (titolare del trattamento) per pubblicare i video del progetto MolteCoseStrane sui propri account social: YouTube, Instagram, Facebook e TikTok. Non è un servizio offerto al pubblico: l'unico utente è il titolare, che lo usa solo sui propri account.",
      },
      {
        lead: "Quali dati usa.",
        text: "Quando il titolare collega un proprio account, lo strumento riceve dalla piattaforma:",
        list: [
          "un token di accesso, cioè il permesso di pubblicare per conto di quell'account;",
          "le informazioni di base dell'account (identificativo, nome visualizzato o nome utente), usate solo per verificare che il collegamento funzioni;",
          "le risposte delle piattaforme dopo una pubblicazione (identificativo e link del video).",
        ],
        after:
          "Lo strumento non raccoglie dati di altre persone: non legge messaggi, follower, commenti di terzi o dati degli spettatori.",
      },
      {
        lead: "Perché.",
        text: "Solo per caricare e pubblicare i video del progetto MolteCoseStrane, con i relativi titoli, descrizioni e un eventuale primo commento, e per tenere un registro delle pubblicazioni.",
      },
      {
        lead: "Dove sono conservati.",
        text: "I token e il registro delle pubblicazioni restano sul computer del titolare, in file non condivisi. Non vengono venduti, ceduti o trasmessi a terzi, salvo alle piattaforme stesse (Google/YouTube, Meta, TikTok) nel momento in cui lo strumento comunica con loro.",
      },
      {
        lead: "Per quanto tempo.",
        text: "I token restano finché il titolare non scollega l'account. Il registro delle pubblicazioni resta finché serve al progetto.",
      },
      {
        lead: "Come revocare l'accesso.",
        text: "In ogni momento, dalle impostazioni di sicurezza di ciascuna piattaforma (Google: \"App di terze parti con accesso all'account\"; Meta: \"Integrazioni aziendali\"; TikTok: \"Sicurezza\" → \"App con autorizzazioni\"). Dopo la revoca, i token locali vengono cancellati.",
      },
      {
        lead: "Diritti e contatti.",
        text: "Per qualsiasi richiesta sul trattamento dei dati (accesso, cancellazione, rettifica) puoi scrivere tramite la pagina https://www.lucavizza.it/contatti. Per il resto vale l'informativa generale del sito: https://www.lucavizza.it/privacy.",
      },
    ],
  },
  {
    heading: "English",
    blocks: [
      {
        lead: "Who we are.",
        text: "MolteCoseStrane Publisher is an internal tool used by Luca Vizza (data controller) to publish the videos of the MolteCoseStrane project on his own social media accounts: YouTube, Instagram, Facebook and TikTok. It is not a public service: its only user is the controller, who uses it on his own accounts only.",
      },
      {
        lead: "Data used.",
        text: "When the controller connects one of his accounts, the tool receives from the platform:",
        list: [
          "an access token, i.e. permission to publish on behalf of that account;",
          "basic account information (ID, display name or username), used only to check that the connection works;",
          "the platforms' responses after publishing (video ID and link).",
        ],
        after:
          "The tool does not collect data about other people: it does not read messages, followers, third-party comments or viewer data.",
      },
      {
        lead: "Purpose.",
        text: "Only to upload and publish the videos of the MolteCoseStrane project, with their titles, descriptions and an optional first comment, and to keep a log of publications.",
      },
      {
        lead: "Storage.",
        text: "Tokens and the publication log are stored on the controller's own computer, in files that are not shared. They are not sold, transferred or disclosed to third parties, except to the platforms themselves (Google/YouTube, Meta, TikTok) when the tool communicates with them.",
      },
      {
        lead: "Retention.",
        text: "Tokens are kept until the controller disconnects the account. The publication log is kept as long as the project needs it.",
      },
      {
        lead: "Revoking access.",
        text: "At any time, from each platform's security settings (Google: \"Third-party apps with account access\"; Meta: \"Business integrations\"; TikTok: \"Security\" → \"Apps with permissions\"). After revocation, local tokens are deleted.",
      },
      {
        lead: "Rights and contact.",
        text: "For any request about data processing (access, deletion, correction), please use https://www.lucavizza.it/contatti. The general privacy policy of the website also applies: https://www.lucavizza.it/privacy.",
      },
    ],
  },
];

export default function MolteCoseStranePrivacyPage() {
  return (
    <AppLegalPage
      title="Privacy policy – MolteCoseStrane Publisher"
      updated="Ultimo aggiornamento: 13 dicembre 2026"
      sections={sections}
    />
  );
}
