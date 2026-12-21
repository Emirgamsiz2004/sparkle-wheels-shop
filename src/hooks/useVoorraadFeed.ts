import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface VoorraadVoertuig {
  id: string;
  merk: string;
  model: string;
  type: string;
  bouwjaar: string;
  brandstof: string;
  transmissie: string;
  kilometerstand: string;
  carrosserie: string;
  kleur: string;
  prijs: number;
  vermogen_pk: string;
  afbeelding: string;
  kenteken: string;
  nap: string;
  dbStatus?: "te_koop" | "verkocht" | "gereserveerd";
  verkochtOp?: string | null;
  detailAvailable?: boolean;
}

export interface VoorraadVoertuigDetail extends VoorraadVoertuig {
  fotos: string[];
  beschrijving: string;
  opties: string[];
  nap: string;
  bovag_garantie: string;
  garantie_maanden: string;
  marktplaats_url: string;
  aantal_eigenaren: string;
  btw_marge: string;
  kenteken_detail: string;
  extra: {
    topsnelheid: string;
    verbruik: string;
    co2: string;
    energielabel: string;
    bekleding: string;
    aandrijving: string;
    deuren: string;
    cilinders: string;
    gewicht: string;
    tankinhoud: string;
    apk: string;
    zitplaatsen: string;
    acceleratie: string;
  };
}

async function fetchVoorraad(): Promise<VoorraadVoertuig[]> {
  // index.html start dit verzoek al vóór de app geladen is; gebruik dat één keer.
  const w = window as Window & { __voorraad?: Promise<{ vehicles?: VoorraadVoertuig[] } | null> };
  const early = await w.__voorraad;
  delete w.__voorraad;
  if (early?.vehicles) return early.vehicles;

  const { data, error } = await supabase.functions.invoke("fetch-voorraad");
  if (error) throw new Error(error.message || "Feed niet beschikbaar");
  if (data?.error) throw new Error(data.error);
  return data?.vehicles ?? [];
}

async function fetchVoorraadDetail(id: string): Promise<VoorraadVoertuigDetail> {
  // Eén rechtstreekse call met het id als query-param. (Voorheen stond hier
  // ook nog een losse invoke die de hele lijst ophaalde en weggooide —
  // dat verdubbelde de laadtijd van elke voertuigpagina.)
  const projectId = import.meta.env.VITE_SUPABASE_PROJECT_ID;
  const anonKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
  // index.html start dit verzoek al vóór de app geladen is; gebruik dat één keer.
  const w = window as Window & { __autoDetail?: { id: string; data: Promise<{ vehicle?: VoorraadVoertuigDetail } | null> } };
  const early = w.__autoDetail?.id === id ? await w.__autoDetail.data : null;
  delete w.__autoDetail;
  if (early?.vehicle) return early.vehicle;
  const res = await fetch(
    `https://${projectId}.supabase.co/functions/v1/fetch-voorraad?id=${encodeURIComponent(id)}`,
    {
      headers: {
        apikey: anonKey,
        Authorization: `Bearer ${anonKey}`,
      },
    }
  );

  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData.error || "Voertuig niet gevonden");
  }

  const result = await res.json();
  return result.vehicle;
}

export function useVoorraadFeed() {
  return useQuery({
    queryKey: ["voorraad-feed"],
    queryFn: fetchVoorraad,
    staleTime: 5 * 60 * 1000,
    retry: 2,
  });
}

export function useVoorraadDetail(id: string | undefined) {
  const queryClient = useQueryClient();
  return useQuery({
    queryKey: ["voorraad-detail", id],
    queryFn: () => fetchVoorraadDetail(id!),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
    retry: 2,
    // Toon direct wat we al weten uit de voorraadlijst (titel, prijs,
    // hoofdfoto); de volledige details vullen daarna in. Zo voelt de
    // pagina meteen geladen in plaats van seconden op een spinner.
    placeholderData: () => {
      if (!id) return undefined;
      const list = queryClient.getQueryData<VoorraadVoertuig[]>(["voorraad-feed"]);
      const v = list?.find((x) => x.id === id);
      if (!v) return undefined;
      return {
        ...v,
        fotos: v.afbeelding ? [v.afbeelding] : [],
        beschrijving: "",
        opties: [],
        bovag_garantie: "",
        garantie_maanden: "",
        marktplaats_url: "",
        aantal_eigenaren: "",
        btw_marge: "",
        kenteken_detail: v.kenteken,
        extra: {
          topsnelheid: "", verbruik: "", co2: "", energielabel: "", bekleding: "",
          aandrijving: "", deuren: "", cilinders: "", gewicht: "", tankinhoud: "",
          apk: "", zitplaatsen: "", acceleratie: "",
        },
      } as VoorraadVoertuigDetail;
    },
  });
}
