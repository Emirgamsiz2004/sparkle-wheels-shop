/**
 * Statistiek en advertentiemeting (Google Analytics, Google Ads, Meta Pixel).
 *
 * Er wordt niets geladen en geen cookie geplaatst voordat de bezoeker
 * akkoord geeft. Stuur nooit persoonsgegevens (naam, telefoon, kenteken) mee.
 */
const GA4_ID = "G-SWYXLD9ET5";
const GOOGLE_ADS_ID = "AW-18095600065";
const META_PIXEL_ID = "3114008422320838";

/** v2: de oude melding noemde Google en Meta niet, dus die keuze telt niet meer. */
const CONSENT_KEY = "cookie_consent_v2";
export const OPEN_COOKIE_SETTINGS = "open-cookie-settings";

type Consent = "accepted" | "declined";
type AnyFn = (...args: unknown[]) => void;
type TrackingWindow = Window & {
  dataLayer?: unknown[];
  gtag?: AnyFn;
  fbq?: AnyFn & { queue?: unknown[]; loaded?: boolean; version?: string; push?: AnyFn; callMethod?: AnyFn };
  _fbq?: unknown;
};

const w = window as TrackingWindow;
let loaded = false;

export const getConsent = (): Consent | null => {
  try {
    const value = localStorage.getItem(CONSENT_KEY);
    return value === "accepted" || value === "declined" ? value : null;
  } catch {
    return null;
  }
};

const addScript = (src: string) => {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
};

const load = () => {
  if (loaded) return;
  loaded = true;

  // Google (één script voor Analytics én Ads)
  w.dataLayer = w.dataLayer || [];
  w.gtag = function gtag() {
    // gtag verwacht het echte arguments-object, geen array
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments);
  };
  w.gtag("js", new Date());
  w.gtag("config", GA4_ID);
  w.gtag("config", GOOGLE_ADS_ID);
  addScript(`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`);

  // Meta Pixel
  if (!w.fbq) {
    const fbq = function (...args: unknown[]) {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue!.push(args);
    } as NonNullable<TrackingWindow["fbq"]>;
    fbq.queue = [];
    fbq.loaded = true;
    fbq.version = "2.0";
    fbq.push = fbq;
    w.fbq = fbq;
    w._fbq = fbq;
    addScript("https://connect.facebook.net/en_US/fbevents.js");
  }
  w.fbq!("init", META_PIXEL_ID);
  w.fbq!("track", "PageView");
};

const removeTrackingCookies = () => {
  const host = location.hostname.replace(/^www\./, "");
  document.cookie.split(";").forEach((c) => {
    const name = c.split("=")[0].trim();
    if (!/^(_ga|_gcl|_gid|_fbp|_fbc)/.test(name)) return;
    ["", `; domain=${host}`, `; domain=.${host}`].forEach((d) => {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d}`;
    });
  });
};

export const setConsent = (consent: Consent) => {
  try {
    localStorage.setItem(CONSENT_KEY, consent);
  } catch {
    // opslag geblokkeerd: de keuze geldt dan alleen voor dit bezoek
  }
  if (consent === "accepted") {
    load();
    return;
  }
  removeTrackingCookies();
  // Al geladen scripts zijn alleen met een verse pagina echt weg
  if (loaded) location.reload();
};

/** Aanvraag via een formulier (contact, afspraak, offerte, consignatie). */
export const trackLead = (subject: string) => {
  if (!loaded) return;
  w.gtag?.("event", "generate_lead", { lead_type: subject });
  w.fbq?.("track", "Lead", { content_name: subject });
};

const trackContact = (method: "telefoon" | "whatsapp" | "email") => {
  if (!loaded) return;
  w.gtag?.("event", `klik_${method}`, { page_path: location.pathname });
  w.fbq?.("track", "Contact", { content_name: method });
};

export const initTracking = () => {
  if (getConsent() === "accepted") load();
  else removeTrackingCookies(); // ruimt cookies van vóór deze aanpassing op

  // Eén luisteraar voor alle bel-, WhatsApp- en maillinks op de site
  document.addEventListener(
    "click",
    (e) => {
      const href = (e.target as Element | null)?.closest?.("a[href]")?.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) trackContact("telefoon");
      else if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) trackContact("whatsapp");
      else if (href.startsWith("mailto:")) trackContact("email");
    },
    { capture: true },
  );
};
