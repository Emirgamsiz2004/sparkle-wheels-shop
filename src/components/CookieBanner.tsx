import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { getConsent, setConsent, OPEN_COOKIE_SETTINGS } from "@/lib/tracking";

const CookieBanner = () => {
  const location = useLocation();
  const [visible, setVisible] = useState(false);
  const isAdmin = location.pathname.startsWith("/admin");

  useEffect(() => {
    if (!isAdmin && !getConsent()) setVisible(true);
  }, [isAdmin]);

  useEffect(() => {
    const open = () => setVisible(true);
    window.addEventListener(OPEN_COOKIE_SETTINGS, open);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS, open);
  }, []);

  if (isAdmin || !visible) return null;

  const choose = (consent: "accepted" | "declined") => {
    setVisible(false);
    setConsent(consent);
  };

  // Beide knoppen bewust even groot en even opvallend
  const button =
    "flex-1 px-4 py-3.5 text-xs font-semibold tracking-[0.15em] uppercase bg-foreground text-background hover:bg-foreground/90 transition-all duration-300";

  return (
    <div
      role="region"
      aria-label="Cookiekeuze"
      className="fixed bottom-0 left-0 right-0 z-[9999] p-3 md:p-6"
      style={{ paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 0.75rem)" }}
    >
      <div className="mx-auto max-w-2xl bg-card border border-border p-4 md:p-5 shadow-2xl">
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          Mogen wij cookies van Google en Meta gebruiken? Daarmee zien wij welke advertenties werken.{" "}
          <Link to="/cookiebeleid" className="text-primary underline underline-offset-2">Lees meer</Link>
        </p>
        <div className="flex items-center gap-3">
          <button onClick={() => choose("declined")} className={button}>Weigeren</button>
          <button onClick={() => choose("accepted")} className={button}>Accepteren</button>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;
