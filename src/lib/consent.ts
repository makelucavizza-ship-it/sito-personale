"use client";

import { useEffect, useState } from "react";

// Stessa chiave e stesso formato di CookieBanner.
export const CONSENT_STORAGE_KEY = "lv_cookie_consent";
export const CONSENT_EVENT = "lv-consent-change";

function readMarketingConsent(): boolean {
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return false;
    return Boolean(JSON.parse(raw).marketing);
  } catch {
    return false;
  }
}

// I contenuti di terze parti che impostano cookie (embed Instagram) seguono
// la categoria "marketing" del banner. Si aggiorna senza ricaricare la pagina.
export function useMarketingConsent(): boolean {
  const [granted, setGranted] = useState(false);

  useEffect(() => {
    const update = () => setGranted(readMarketingConsent());
    update();
    window.addEventListener(CONSENT_EVENT, update);
    window.addEventListener("storage", update);
    return () => {
      window.removeEventListener(CONSENT_EVENT, update);
      window.removeEventListener("storage", update);
    };
  }, []);

  return granted;
}
