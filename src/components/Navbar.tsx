import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import logo from "@/assets/logo.png";

const dienstenServices = [
  { label: "In- & Verkoop", href: "/diensten/in-en-verkoop" },
  { label: "Onderhoud & Reparatie", href: "/diensten/onderhoud-reparatie" },
  { label: "Customizing", href: "/diensten/auto-customizing" },
  { label: "Auto op Aanvraag", href: "/diensten/auto-zoeken" },
  { label: "Consignatie", href: "/consignatie" },
];

const overOnsItems = [
  { label: "Over Ons", href: "/over-ons" },
  { label: "Garantie", href: "/garantie" },
  { label: "Contact", href: "/contact" },
];

const topLevelLinks = [
  { label: "Home", href: "/" },
  { label: "Voorraad", href: "/voorraad" },
  { label: "Detailing", href: "/diensten/auto-detailing" },
  { label: "Financiering", href: "/financiering" },
  { label: "Diensten", href: "/diensten", hasDropdown: true, items: dienstenServices },
  { label: "Over ons", href: "/over-ons", hasDropdown: true, items: overOnsItems },
];

// Pagina's uit het menu alvast ophalen zodra het menu opengaat, zodat ze na een tik meteen klaarstaan.
const laadMenuPaginas = () => {
  void Promise.allSettled([
    import("@/pages/Index"),
    import("@/pages/Voorraad"),
    import("@/pages/AutoDetailing"),
    import("@/pages/Financiering"),
    import("@/pages/InEnVerkoop"),
    import("@/pages/OnderhoudReparatie"),
    import("@/pages/AutoCustomizing"),
    import("@/pages/AutoZoeken"),
    import("@/pages/Consignatie"),
    import("@/pages/OverOns"),
    import("@/pages/Garantie"),
    import("@/pages/Contact"),
  ]);
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (href: string) => {
    if (href === location.pathname) sluitMenu();
    navigate(href);
  };

  const sluitMenu = () => {
    setMobileOpen(false);
    setOpenDropdown(null);
  };

  // Het menu blijft open tot de nieuwe pagina er staat; zo is er geen leeg scherm tussendoor.
  useEffect(() => {
    sluitMenu();
  }, [location.pathname]);

  // Pagina erachter niet laten meescrollen zolang het menu open is.
  useEffect(() => {
    if (!mobileOpen) return;
    laadMenuPaginas();
    const vorige = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = vorige;
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        className={`absolute left-0 right-0 top-[40px] z-[60] transition-colors duration-500 ${
          scrolled && !mobileOpen ? "bg-background/70 backdrop-blur-xl border-b border-border" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex items-center justify-between py-7 px-5 md:px-[90px] max-w-[1920px]">
          <Link to="/" className="flex items-center gap-3 relative z-[60]">
            <img src={logo} alt="Platin Automotive" className="h-8 md:h-9 w-auto" style={{ imageRendering: 'auto' }} />
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8 lg:gap-10">
            {topLevelLinks.map((link) =>
              link.hasDropdown ? (
                <div key={link.label} className="relative group/dropdown">
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="relative flex items-center gap-1 text-[10px] font-body font-medium tracking-[0.25em] uppercase text-muted-foreground hover:text-foreground transition-all duration-500 after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[1px] after:bg-foreground after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-500 after:ease-out"
                  >
                    {link.label}
                    <ChevronDown className="w-3 h-3 transition-transform duration-300 group-hover/dropdown:rotate-180" />
                  </button>
                  <div className="absolute top-full left-0 pt-2 opacity-0 invisible translate-y-1 group-hover/dropdown:opacity-100 group-hover/dropdown:visible group-hover/dropdown:translate-y-0 transition-all duration-200 ease-out">
                    <div className="bg-card border border-border min-w-[190px] py-1.5 shadow-lg shadow-background/50">
                      {link.items?.map((item) => (
                        <Link
                          key={item.label}
                          to={item.href}
                          className="block px-4 py-2.5 text-[10px] font-body font-medium tracking-[0.15em] uppercase text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-colors duration-150"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link.href)}
                  className="relative text-[10px] font-body font-medium tracking-[0.25em] uppercase text-muted-foreground hover:text-foreground transition-all duration-500 after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[1px] after:bg-foreground after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-500 after:ease-out"
                >
                  {link.label}
                </button>
              )
            )}
            <a
              href="tel:+31717812525"
              className="group/call relative flex items-center gap-2 bg-muted border border-border text-foreground px-5 py-2.5 text-[10px] font-semibold tracking-[0.2em] uppercase overflow-hidden h-[38px] transition-all duration-500 hover:border-accent hover:text-accent"
            >
              <span className="absolute inset-0 bg-accent/10 origin-left scale-x-0 group-hover/call:scale-x-100 transition-transform duration-500 ease-out" />
              <Phone className="w-3 h-3 relative z-10" />
              <span className="relative z-10 overflow-hidden h-[14px]">
                <span className="flex flex-col transition-transform duration-500 ease-out group-hover/call:-translate-y-[14px]">
                  <span className="h-[14px] flex items-center whitespace-nowrap">Neem Contact Op</span>
                  <span className="h-[14px] flex items-center whitespace-nowrap">071-781 25 25</span>
                </span>
              </span>
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-foreground relative w-5 h-5 z-[60]"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Menu sluiten" : "Menu openen"}
            aria-expanded={mobileOpen}
          >
            <AnimatePresence initial={false}>
            <motion.span
              key={mobileOpen ? "close" : "open"}
              initial={{ opacity: 0, rotate: mobileOpen ? -90 : 90, scale: 0.5 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: mobileOpen ? 90 : -90, scale: 0.5 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="absolute inset-0 flex items-center justify-center"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </nav>

      {/* Mobile fullscreen overlay menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden fixed inset-0 z-[55] bg-background/70 backdrop-blur-xl overflow-y-auto overscroll-contain flex flex-col items-center justify-start pt-[168px] pb-10 gap-6 [&>*]:shrink-0"
          >
            {topLevelLinks.map((link, i) => (
              <motion.div
                key={link.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="flex flex-col items-center"
              >
                {link.hasDropdown ? (
                  <>
                    <button
                      onClick={() => setOpenDropdown(openDropdown === link.label ? null : link.label)}
                      className="flex items-center gap-2 text-sm font-body font-medium tracking-[0.25em] uppercase text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${openDropdown === link.label ? 'rotate-180' : ''}`} />
                    </button>
                    <AnimatePresence>
                      {openDropdown === link.label && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden flex flex-col items-center gap-3 mt-3"
                        >
                          {link.items?.map((item) => (
                            <Link
                              key={item.label}
                              to={item.href}
                              onClick={() => { if (item.href === location.pathname) sluitMenu(); }}
                              className="text-xs font-body font-light tracking-[0.2em] uppercase text-muted-foreground/70 hover:text-foreground transition-colors"
                            >
                              {item.label}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-sm font-body font-medium tracking-[0.25em] uppercase text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </button>
                )}
              </motion.div>
            ))}
            <motion.a
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.3, delay: topLevelLinks.length * 0.05 }}
              href="tel:+31717812525"
              className="group/call relative flex items-center gap-2 bg-muted border border-border text-foreground px-6 py-3 text-[10px] font-semibold tracking-[0.2em] uppercase overflow-hidden h-[42px] mt-4 transition-all duration-500 hover:border-accent hover:text-accent"
            >
              <span className="absolute inset-0 bg-accent/10 origin-left scale-x-0 group-hover/call:scale-x-100 transition-transform duration-500 ease-out" />
              <Phone className="w-3 h-3 relative z-10" />
              <span className="relative z-10 overflow-hidden h-[14px]">
                <span className="flex flex-col transition-transform duration-500 ease-out group-hover/call:-translate-y-[14px]">
                  <span className="h-[14px] flex items-center whitespace-nowrap">Neem Contact Op</span>
                  <span className="h-[14px] flex items-center whitespace-nowrap">071-781 25 25</span>
                </span>
              </span>
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
