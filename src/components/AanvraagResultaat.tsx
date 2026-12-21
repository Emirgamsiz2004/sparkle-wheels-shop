import { Check, MessageCircle } from "lucide-react";

interface Props {
  /** false = de aanvraag is niet aangekomen; de klant kan hem dan via WhatsApp sturen */
  gelukt: boolean;
  tekst: string;
  whatsappUrl: string;
  opnieuwLabel: string;
  onOpnieuw: () => void;
}

/** Scherm na het versturen van een aanvraag. WhatsApp is een keuze, geen vereiste. */
const AanvraagResultaat = ({ gelukt, tekst, whatsappUrl, opnieuwLabel, onOpnieuw }: Props) => (
  <div role="status" className="flex flex-col items-center justify-center py-10 text-center">
    <div className="w-12 h-12 border-2 border-foreground flex items-center justify-center mb-4">
      {gelukt ? <Check className="w-5 h-5 text-foreground" /> : <MessageCircle className="w-5 h-5 text-foreground" />}
    </div>
    <p className="text-foreground font-display font-semibold mb-2">
      {gelukt ? "Wij hebben uw aanvraag ontvangen" : "Versturen is niet gelukt"}
    </p>
    <p className="text-muted-foreground font-body text-sm font-light max-w-sm">
      {gelukt ? tekst : "Stuur uw aanvraag via WhatsApp, of bel 071-781 25 25. Uw gegevens staan al in het bericht."}
    </p>
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-6 inline-flex items-center justify-center gap-3 bg-foreground text-background px-7 py-3.5 text-xs font-semibold tracking-[0.15em] uppercase hover:bg-foreground/90 transition-all duration-300"
    >
      <MessageCircle className="w-3.5 h-3.5" />
      {gelukt ? "Ook via WhatsApp sturen" : "Stuur via WhatsApp"}
    </a>
    <button
      type="button"
      onClick={onOpnieuw}
      className="mt-6 text-[10px] tracking-[0.2em] uppercase font-body font-medium text-muted-foreground hover:text-foreground transition-colors"
    >
      {gelukt ? opnieuwLabel : "Terug naar het formulier"}
    </button>
  </div>
);

export default AanvraagResultaat;
