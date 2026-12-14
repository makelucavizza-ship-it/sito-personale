import ColorBar from "./ColorBar";
import { WhatsAppCTA } from "./WhatsAppButton";

export default function ContactSection({
  title = "Mandami due foto su WhatsApp",
  text = "Dimmi che attività hai e mandami qualche scatto fatto col telefono. Ti rispondo io, di solito in giornata.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="py-16 md:py-20">
      <div className="rounded-3xl border-2 border-primary/10 bg-white/50 px-6 py-10 md:px-12 md:py-14">
        <ColorBar className="w-32 mb-6" height={4} />
        <h2
          className="text-3xl md:text-4xl font-bold text-primary mb-4"
          style={{ fontFamily: "Phenomena, sans-serif" }}
        >
          {title}
        </h2>
        <p className="text-lg text-primary/70 max-w-xl mb-8 leading-relaxed">{text}</p>
        <WhatsAppCTA />
      </div>
    </section>
  );
}
