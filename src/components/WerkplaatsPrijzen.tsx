import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { formatKenteken } from "@/lib/kenteken";

/** Richtprijzen werkplaats, inclusief btw. Hier aanpassen = overal op de pagina aangepast. */
export const WERKPLAATS_PRIJZEN = [
  { naam: "Olie en oliefilter", vanaf: 99, uitleg: "Vanafprijs voor compacte stadsauto's. De prijs voor uw auto hangt af van het type en de hoeveelheid olie." },
  { naam: "Kleine beurt", vanaf: 149, uitleg: "Nieuwe motorolie en oliefilter, plus controle van remmen, banden, verlichting en vloeistoffen." },
  { naam: "Grote beurt", vanaf: 349, uitleg: "Kleine beurt, aangevuld met luchtfilter, interieurfilter en bij benzineauto's zo nodig de bougies." },
  { naam: "Remblokken vervangen", vanaf: 149, uitleg: "Prijs per as, inclusief onderdelen en montage." },
  { naam: "Remschijven en remblokken vervangen", vanaf: 279, uitleg: "Prijs per as, inclusief onderdelen en montage." },
  { naam: "Accu vervangen", vanaf: 149, uitleg: "Inclusief nieuwe accu en montage. Voor auto's met start-stopsysteem geldt een hogere prijs." },
  { naam: "Storing uitlezen", vanaf: 35, uitleg: "Wij lezen de foutcodes uit en bespreken de uitkomst. Is verder onderzoek nodig, dan overleggen wij eerst de kosten." },
] as const;

const WerkplaatsPrijzen = () => {
  const [kenteken, setKenteken] = useState("");
  const [klus, setKlus] = useState<string>(WERKPLAATS_PRIJZEN[1].naam);

  const plaat = formatKenteken(kenteken);
  const bericht = `Hallo, wat kost dit voor mijn auto?\n\nKlus: ${klus}\nKenteken: ${plaat || "(vul ik hier in)"}`;
  const veld =
    "w-full h-12 bg-background border border-border px-4 text-base font-body text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-foreground/40 transition-colors";

  return (
    <section id="prijzen" className="py-14 md:py-24 bg-background scroll-mt-20">
      <div className="container mx-auto px-6 lg:px-16">
        <div className="grid lg:grid-cols-[1fr_380px] gap-10 lg:gap-16 items-start">
          <div>
            <h2 className="text-2xl md:text-4xl font-display font-bold text-foreground tracking-tight">Prijzen onderhoud en reparatie</h2>
            <p className="mt-3 text-sm md:text-base font-body text-muted-foreground leading-relaxed max-w-xl">
              Onze vanafprijzen zijn inclusief btw. De exacte prijs hangt af van uw auto. Op basis van uw kenteken ontvangt
              u vooraf een prijsopgave. Wij starten pas na uw akkoord.
            </p>
            <ul className="mt-8 border-t border-border">
              {WERKPLAATS_PRIJZEN.map((p) => (
                <li key={p.naam} className="flex items-start justify-between gap-6 py-4 border-b border-border">
                  <div>
                    <h3 className="text-base font-display font-semibold text-foreground">{p.naam}</h3>
                    <p className="mt-1 text-sm font-body text-muted-foreground leading-relaxed">{p.uitleg}</p>
                  </div>
                  <p className="shrink-0 text-right font-body text-foreground tabular-nums">
                    <span className="text-xs text-muted-foreground">vanaf </span>
                    <span className="text-lg font-display font-bold">€{p.vanaf}</span>
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm font-body text-muted-foreground">
              Ook voor banden, bougies, een distributieriem en andere reparaties ontvangt u een prijsopgave op kenteken.
            </p>
          </div>

          <div className="bg-card border border-border p-6 md:p-7 lg:sticky lg:top-28">
            <h3 className="text-xl font-display font-bold text-foreground">Prijs voor uw auto</h3>
            <p className="mt-2 mb-5 text-sm font-body text-muted-foreground">Vul uw kenteken in en stuur het via WhatsApp.</p>
            <label htmlFor="prijs-kenteken" className="block text-[10px] tracking-[0.2em] uppercase font-body font-medium text-muted-foreground mb-2">Kenteken</label>
            <input
              id="prijs-kenteken"
              value={kenteken}
              onChange={(e) => setKenteken(e.target.value.toUpperCase())}
              onBlur={() => setKenteken(plaat)}
              placeholder="AB-123-C"
              maxLength={10}
              autoCapitalize="characters"
              autoComplete="off"
              className={veld}
            />
            <label htmlFor="prijs-klus" className="block text-[10px] tracking-[0.2em] uppercase font-body font-medium text-muted-foreground mt-5 mb-2">Wat moet er gebeuren?</label>
            <select id="prijs-klus" value={klus} onChange={(e) => setKlus(e.target.value)} className={veld}>
              {WERKPLAATS_PRIJZEN.map((p) => (
                <option key={p.naam}>{p.naam}</option>
              ))}
              <option>Iets anders</option>
            </select>
            <a
              href={`https://wa.me/31717812525?text=${encodeURIComponent(bericht)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex w-full items-center justify-center gap-3 bg-foreground text-background px-7 py-3.5 text-xs font-semibold tracking-[0.15em] uppercase hover:bg-foreground/90 transition-all duration-300"
            >
              <MessageCircle className="w-4 h-4" />
              Prijs aanvragen
            </a>
            <a href="tel:+31717812525" className="mt-4 block text-center text-sm font-body text-muted-foreground hover:text-foreground transition-colors">
              Of bel 071-781 25 25
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WerkplaatsPrijzen;
