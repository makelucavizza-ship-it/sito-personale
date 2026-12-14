import { WHATSAPP_URL, WHATSAPP_DISPLAY } from "@/lib/whatsapp";

export function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.5h-.01a9.43 9.43 0 01-4.8-1.32l-.35-.2-3.57.93.95-3.48-.22-.36a9.4 9.4 0 01-1.45-5.03c0-5.2 4.24-9.44 9.45-9.44 2.52 0 4.89.99 6.67 2.77a9.37 9.37 0 012.76 6.68c0 5.21-4.24 9.45-9.43 9.45zm8.04-17.49A11.3 11.3 0 0012.05.67C5.78.67.68 5.77.68 12.04c0 2 .52 3.96 1.52 5.68L.58 23.6l6.03-1.58a11.34 11.34 0 005.43 1.38h.01c6.27 0 11.37-5.1 11.37-11.37 0-3.04-1.18-5.9-3.33-8.04z" />
    </svg>
  );
}

const BASE =
  "inline-flex items-center gap-2 rounded-full bg-[#127a43] text-white font-bold hover:bg-[#0e6537] transition-colors";

// CTA nelle sezioni: pulsante + numero in chiaro.
export function WhatsAppCTA({
  label = "Scrivimi su WhatsApp",
  showNumber = true,
  className = "",
}: {
  label?: string;
  showNumber?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex flex-col sm:flex-row sm:items-center gap-3 ${className}`}>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`${BASE} px-7 py-3.5 text-base self-start`}
        style={{ fontFamily: "Phenomena, sans-serif" }}
      >
        <WhatsAppIcon />
        {label}
      </a>
      {showNumber && (
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary/70 hover:text-primary text-base tabular-nums underline-offset-4 hover:underline"
        >
          {WHATSAPP_DISPLAY}
        </a>
      )}
    </div>
  );
}

// Pulsante fisso presente su tutte le pagine pubbliche.
export function WhatsAppFloating() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Scrivimi su WhatsApp al ${WHATSAPP_DISPLAY}`}
      className={`${BASE} fixed z-40 bottom-5 right-5 md:bottom-6 md:right-6 h-14 w-14 md:w-auto md:h-auto md:px-5 md:py-3.5 justify-center shadow-lg shadow-black/15`}
      style={{ fontFamily: "Phenomena, sans-serif" }}
    >
      <WhatsAppIcon size={26} />
      <span className="hidden md:inline text-sm">Scrivimi su WhatsApp</span>
    </a>
  );
}
