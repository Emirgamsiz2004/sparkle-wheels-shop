import { useState } from "react";
import { CalendarDays, ExternalLink, MessageCircle, Phone, RefreshCw, ShieldCheck, BadgeCheck } from "lucide-react";
import TradeInRequestModal from "@/components/TradeInRequestModal";
import VehicleBookingCard from "@/components/VehicleBookingCard";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface Props {
  vehicleId?: string;
  merk: string;
  model: string;
  bouwjaar?: string | number | null;
  kenteken: string;
  marktplaatsUrl?: string | null;
}

export default function VehicleDetailActions({ vehicleId, merk, model, bouwjaar, kenteken, marktplaatsUrl }: Props) {
  const [appointmentOpen, setAppointmentOpen] = useState(false);
  const [tradeInOpen, setTradeInOpen] = useState(false);
  const vehicleName = `${merk} ${model}${bouwjaar ? ` (${bouwjaar})` : ""}`;

  return (
    <>
      <div className="space-y-3">
        <Button variant="primary" size="lg" className="h-auto min-h-12 w-full rounded-none border px-4 py-3.5 font-display text-xs font-semibold uppercase whitespace-normal transition-colors duration-500 ease-out hover:bg-primary hover:text-primary-foreground hover:border-primary" onClick={() => setAppointmentOpen(true)}>
          <CalendarDays /> Afspraak plannen
        </Button>
        <Button size="lg" className="h-auto min-h-12 w-full rounded-none border px-4 py-3.5 font-display text-xs font-semibold uppercase whitespace-normal transition-colors duration-500 ease-out hover:bg-foreground hover:text-background hover:border-foreground" onClick={() => setTradeInOpen(true)}>
          <RefreshCw /> Inruilvoorstel aanvragen
        </Button>
        <div className="flex items-center justify-center gap-5 pt-1 text-xs text-muted-foreground">
          <a href="tel:+31717812525" className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"><Phone className="h-3.5 w-3.5" /> Bellen</a>
          <span className="h-3 w-px bg-border" />
          <a href={`https://wa.me/31717812525?text=${encodeURIComponent(`Hallo, ik heb interesse in de ${vehicleName}.`)}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"><MessageCircle className="h-3.5 w-3.5" /> WhatsApp</a>
          {marktplaatsUrl && (
            <>
              <span className="h-3 w-px bg-border" />
              <a href={marktplaatsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground">Marktplaats <ExternalLink className="h-3 w-3" /></a>
            </>
          )}
        </div>

        {/* Vertrouwen op het beslismoment — één rustige regel */}
        <div className="flex items-center justify-center gap-5 border-t border-border/50 pt-3 text-[10px] font-body tracking-wide text-muted-foreground">
          <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-muted-foreground/70" /> RDW-erkend</span>
          <span className="inline-flex items-center gap-1.5"><BadgeCheck className="h-3.5 w-3.5 text-muted-foreground/70" /> NAP-gecontroleerd</span>
        </div>
      </div>

      <Dialog open={appointmentOpen} onOpenChange={setAppointmentOpen}>
        <DialogContent className="border-border bg-background font-body sm:max-w-md" style={{ borderRadius: 0 }}>
          <DialogHeader><DialogTitle className="sr-only">Afspraak plannen</DialogTitle></DialogHeader>
          <VehicleBookingCard feedId={vehicleId || ""} merk={merk} model={model} kenteken={kenteken} />
        </DialogContent>
      </Dialog>
      <TradeInRequestModal open={tradeInOpen} onOpenChange={setTradeInOpen} interestedVehicleId={vehicleId} interestedVehicle={vehicleName} />
    </>
  );
}