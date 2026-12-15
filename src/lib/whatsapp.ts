// Unico punto di configurazione del contatto WhatsApp, l'unico CTA del sito.
export const WHATSAPP_NUMBER = "393396663564";
export const WHATSAPP_DISPLAY = "+39 339 666 3564";
export const WHATSAPP_MESSAGE =
  "Ciao Luca, ho visto il tuo sito e vorrei info sui contenuti per i social";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;
