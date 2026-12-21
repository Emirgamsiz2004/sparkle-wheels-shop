import { supabase } from "@/integrations/supabase/client";
import { trackLead } from "@/lib/tracking";

export interface AutoRmLead {
  /** Volledige naam van de klant */
  name: string;
  email?: string | null;
  phone?: string | null;
  /** Soort aanvraag, bijv. "Consignatie", "Detailing", "Financiering" */
  subject: string;
  /** Voertuig of zoekopdracht, optioneel */
  vehicle?: string | null;
  /** Vrije tekst met alle details */
  message?: string | null;
}

/**
 * Stuurt een aanmelding door naar het AutoRM leadsysteem.
 * Geeft terug of de aanvraag is aangekomen en gooit nooit een fout.
 *
 * Wacht altijd op het antwoord vóórdat je de pagina verlaat of WhatsApp opent:
 * op een telefoon breekt dat het verzoek af en is de aanvraag weg.
 */
export async function sendLeadToAutoRM(lead: AutoRmLead): Promise<boolean> {
  try {
    const name = (lead.name || "").trim();
    if (!name) return false;
    const { error } = await supabase.functions.invoke("forward-lead", {
      body: {
        name,
        email: lead.email?.trim() || "",
        phone: lead.phone?.trim() || "",
        subject: (lead.subject || "Website").trim(),
        vehicle: lead.vehicle?.trim() || "",
        message: lead.message?.trim() || "",
      },
    });
    if (error) return false;
    trackLead(lead.subject);
    return true;
  } catch {
    return false;
  }
}
