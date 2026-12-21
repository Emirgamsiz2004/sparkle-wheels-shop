import logo from "@/assets/logo.png";
import marktplaatsLogo from "@/assets/marktplaats-logo.png";
import { Link } from "react-router-dom";
import { OPEN_COOKIE_SETTINGS } from "@/lib/tracking";
import { APPOINTMENT_ONLY, isAppointmentOnlyActive } from "@/config/appointmentOnly";


const InstagramIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
);

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="mx-auto px-6 md:px-16 max-w-[1920px] py-12 md:py-16">
        {/* Main grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Col 1 — Logo */}
          <div className="col-span-2 md:col-span-1 flex flex-col gap-4">
            <Link to="/">
              <img src={logo} alt="Platin Automotive" className="h-8 w-auto opacity-60 hover:opacity-100 transition-opacity" />
            </Link>
            <p className="text-[11px] text-muted-foreground/60 font-body leading-relaxed max-w-[220px]">
              Erkend familiebedrijf in Roelofarendsveen. Occasions met garantie, persoonlijk advies.
            </p>
          </div>

          {/* Col 2 — Navigatie */}
          <div className="flex flex-col gap-3">
            <p className="text-[10px] tracking-[0.3em] uppercase font-body font-semibold text-muted-foreground mb-1">Navigatie</p>
            {[
              { label: "Home", href: "/" },
              { label: "Voorraad", href: "/voorraad" },
              { label: "Consignatie", href: "/consignatie" },
              { label: "Garantie", href: "/garantie" },
              { label: "Financiering", href: "/financiering" },
              { label: "Over Ons", href: "/over-ons" },
              { label: "Blog", href: "/blog" },
              { label: "Contact", href: "/contact" },
            ].map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className="text-[11px] font-body text-muted-foreground/70 hover:text-foreground transition-colors w-fit"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Col 3 — Contact */}
          <div className="flex flex-col gap-3">
            <p className="text-[10px] tracking-[0.3em] uppercase font-body font-semibold text-muted-foreground mb-1">Contact</p>
            <p className="text-[11px] font-body text-muted-foreground/70">Cilinderweg 99</p>
            <p className="text-[11px] font-body text-muted-foreground/70">2371 DZ Roelofarendsveen</p>
            <p className="text-[11px] font-body text-muted-foreground/70">KvK: 99146193</p>
            <p className="text-[11px] font-body text-muted-foreground/70">BTW: NL868825463B01</p>
            <a href="tel:+31717812525" className="text-[11px] font-body text-muted-foreground/70 hover:text-foreground transition-colors w-fit">
              071-781 25 25
            </a>
            <a href="mailto:info@platinautomotive.nl" className="text-[11px] font-body text-muted-foreground/70 hover:text-foreground transition-colors w-fit">info@platinautomotive.nl</a>
          </div>

          {/* Col 4 — Openingstijden + Social */}
          <div className="flex flex-col gap-3">
            <p className="text-[10px] tracking-[0.3em] uppercase font-body font-semibold text-muted-foreground mb-1">Openingstijden</p>
            <p className="text-[11px] font-body text-muted-foreground/70">Maandag: 09:00 – 17:00</p>
            <p className="text-[11px] font-body text-muted-foreground/70">Di – Vr: 09:00 – 17:00</p>
            <p className="text-[11px] font-body text-muted-foreground/70">Zaterdag: 10:00 – 17:00</p>
            <p className="text-[11px] font-body text-muted-foreground/70">Zondag: uitsluitend op afspraak</p>
            {isAppointmentOnlyActive() && (
              <p className="text-[11px] font-body text-foreground/80 mt-1">
                {APPOINTMENT_ONLY.periodLabel}: alleen op afspraak
              </p>
            )}


            <div className="flex items-center gap-2.5 mt-3">
              <a href="https://www.instagram.com/platin_automotive/" target="_blank" rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-muted-foreground/50 hover:text-foreground hover:border-foreground/30 transition-all" aria-label="Instagram">
                <InstagramIcon className="w-3.5 h-3.5" />
              </a>
              <a href="https://wa.me/31717812525" target="_blank" rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-muted-foreground/50 hover:text-foreground hover:border-foreground/30 transition-all" aria-label="WhatsApp">
                <WhatsAppIcon className="w-3.5 h-3.5" />
              </a>
              <a href="https://www.facebook.com/profile.php?id=61583040400722" target="_blank" rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-muted-foreground/50 hover:text-foreground hover:border-foreground/30 transition-all" aria-label="Facebook">
                <FacebookIcon className="w-3.5 h-3.5" />
              </a>
              <a href="https://www.marktplaats.nl/u/platin-automotive/1474896/" target="_blank" rel="noopener noreferrer"
                className="group w-8 h-8 rounded-full border border-border flex items-center justify-center text-muted-foreground/50 hover:text-foreground hover:border-foreground/30 transition-all overflow-hidden" aria-label="Marktplaats">
                <img src={marktplaatsLogo} alt="" className="w-5 h-5 brightness-0 invert opacity-50 group-hover:opacity-80 transition-opacity" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[10px] text-muted-foreground/50 font-body tracking-wider">
            © {new Date().getFullYear()} Platin Automotive · KVK 99146193
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
            <Link to="/privacybeleid" className="text-[9px] tracking-wider uppercase text-muted-foreground/40 hover:text-muted-foreground transition-colors">Privacy</Link>
            <Link to="/cookiebeleid" className="text-[9px] tracking-wider uppercase text-muted-foreground/40 hover:text-muted-foreground transition-colors">Cookies</Link>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS))}
              className="text-[9px] tracking-wider uppercase text-muted-foreground/40 hover:text-muted-foreground transition-colors"
            >
              Cookie-instellingen
            </button>
            <Link to="/algemene-voorwaarden" className="text-[9px] tracking-wider uppercase text-muted-foreground/40 hover:text-muted-foreground transition-colors">Voorwaarden</Link>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <span className="text-[9px] tracking-wider uppercase text-muted-foreground/40">Wij bedienen ook</span>
            <Link to="/occasions-alphen-aan-den-rijn" className="text-[9px] tracking-wider text-muted-foreground/40 hover:text-muted-foreground transition-colors">Alphen a/d Rijn</Link>
            <Link to="/occasions-leiden" className="text-[9px] tracking-wider text-muted-foreground/40 hover:text-muted-foreground transition-colors">Leiden</Link>
            <Link to="/occasions-zoetermeer" className="text-[9px] tracking-wider text-muted-foreground/40 hover:text-muted-foreground transition-colors">Zoetermeer</Link>
            <Link to="/occasions-den-haag" className="text-[9px] tracking-wider text-muted-foreground/40 hover:text-muted-foreground transition-colors">Den Haag</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
