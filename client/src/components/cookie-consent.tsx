import { useEffect, useState } from "react";

// v2: consent now also covers Microsoft Clarity, so earlier GA-only
// choices are re-asked once instead of silently extended.
const KEY = "ayush404-consent-v2";
const GA_ID = "G-X4N7T1QCHE";
const CLARITY_ID = "100ydfzf81c";

function loadClarity() {
  const w = window as unknown as {
    clarity?: ((...args: unknown[]) => void) & { q?: unknown[] };
    __clarityLoaded?: boolean;
  };
  if (w.__clarityLoaded || document.querySelector('script[src*="clarity.ms/tag/"]')) return;
  w.__clarityLoaded = true;
  // Microsoft Clarity tag, loaded only after consent (see loadAnalytics).
  w.clarity = w.clarity || ((...args: unknown[]) => { (w.clarity!.q = w.clarity!.q || []).push(args); });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.clarity.ms/tag/${CLARITY_ID}?ref=bwt`;
  document.head.appendChild(script);
}

function stopClarity() {
  const w = window as unknown as { clarity?: (...args: unknown[]) => void };
  try { w.clarity?.("consent", false); } catch { /* ignore */ }
  for (const name of ["_clck", "_clsk"]) {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax`;
  }
}

function loadAnalytics() {
  loadClarity();
  const w = window as unknown as { dataLayer?: unknown[]; __gaLoaded?: boolean };
  if (w.__gaLoaded) return;
  w.__gaLoaded = true;
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
  w.dataLayer = w.dataLayer || [];
  const gtag = (...args: unknown[]) => { w.dataLayer!.push(args); };
  gtag("js", new Date());
  gtag("config", GA_ID, { anonymize_ip: true });
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const isDe = typeof window !== "undefined" && window.location.pathname.startsWith("/de");

  useEffect(() => {
    let choice: string | null = null;
    try { choice = localStorage.getItem(KEY); } catch { /* ignore */ }
    if (choice === "accepted") loadAnalytics();
    else if (choice !== "rejected") setVisible(true);
    const reopen = () => setVisible(true);
    window.addEventListener("ayush404:cookie-settings", reopen);
    return () => window.removeEventListener("ayush404:cookie-settings", reopen);
  }, []);

  if (!visible) return null;
  const choose = (value: "accepted" | "rejected") => {
    try { localStorage.setItem(KEY, value); } catch { /* ignore */ }
    setVisible(false);
    if (value === "accepted") loadAnalytics();
    else stopClarity();
  };
  return (
    <div className="cookie-consent" role="dialog" aria-live="polite" aria-label={isDe ? "Cookie-Einwilligung" : "Cookie consent"}>
      <p>
        {isDe
          ? "Diese Website nutzt Google Analytics und Microsoft Clarity (Heatmaps, Sitzungsaufzeichnungen) nur mit Ihrer Einwilligung, um Besuche zu messen und die Nutzung zu verstehen. Notwendige Speicherung (Theme, diese Auswahl) funktioniert ohne Einwilligung. "
          : "This site uses Google Analytics and Microsoft Clarity (heatmaps, session replay) only with your consent, to measure visits and understand usage. Essential storage (theme, this choice) works without consent. "}
        <a href={isDe ? "/de/datenschutz/" : "/privacy/"}>{isDe ? "Datenschutzerklärung" : "Privacy policy"}</a>
      </p>
      <div className="cookie-consent-actions">
        <button type="button" className="button secondary" onClick={() => choose("rejected")}>
          {isDe ? "Ablehnen" : "Reject"}
        </button>
        <button type="button" className="button primary" onClick={() => choose("accepted")}>
          {isDe ? "Akzeptieren" : "Accept"}
        </button>
      </div>
    </div>
  );
}
