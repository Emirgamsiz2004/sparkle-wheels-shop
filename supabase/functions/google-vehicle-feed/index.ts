const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
};

const SITE = "https://platinautomotive.nl";
const BASE = "https://svl.autodealers.nl";
// Winkelcode uit het Google Bedrijfsprofiel (hoofdlettergevoelig). Zonder deze code
// keurt Google de auto's niet goed. Instellen als secret GOOGLE_STORE_CODE.
const STORE_CODE = (Deno.env.get("GOOGLE_STORE_CODE") || "").trim();
const LIST_URL = `${BASE}/occasions.aspx?did=91347&format=xml`;

function xmlEscape(s: string | number | null | undefined): string {
  if (s === null || s === undefined || s === "") return "";
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function attr(block: string, name: string): string {
  const m = block.match(new RegExp(`data-${name}="([^"]*)"`));
  return m ? m[1] : "";
}

function kentekenUpper(k: string): string {
  return (k || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
}
function capitalize(s: string): string {
  if (!s) return "";
  return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
}

// Toegestane waarden: https://support.google.com/merchants/answer/11192663
const engineMap: Record<string, string> = {
  benzine: "petrol",
  diesel: "diesel",
  elektrisch: "electric",
  electric: "electric",
  hybride: "hybrid",
  "plug-in hybride": "plug-in_hybrid",
  "plug-in": "plug-in_hybrid",
  lpg: "lpg",
};

const bodyMap: Record<string, string> = {
  sedan: "sedan",
  hatchback: "hatchback",
  stationwagon: "station_wagon",
  station: "station_wagon",
  suv: "suv",
  cabrio: "convertible",
  cabriolet: "convertible",
  "coupé": "coupe",
  coupe: "coupe",
  mpv: "minivan",
};

// Google staat motoren en bedrijfswagens niet toe in vehicle ads.
const EXCLUDED_MAKES = ["harley", "ducati", "kawasaki", "yamaha", "ktm", "triumph", "vespa", "piaggio"];
const EXCLUDED_BODIES = ["bestelwagen", "bestel", "bestelauto", "motor", "chopper", "scooter"];

function isAllowedVehicle(v: any): boolean {
  const merk = (v.merk || "").toLowerCase();
  const soort = [v.carrosserie, v.model].map((x) => (x || "").toLowerCase());
  return !EXCLUDED_MAKES.some((m) => merk.startsWith(m)) && !EXCLUDED_BODIES.some((b) => soort.includes(b));
}

function extractFeedStatus(block: string): string {
  const lower = block.toLowerCase();
  if (lower.includes("occ_verkocht.png") || lower.includes(">verkocht<")) return "verkocht";
  if (lower.includes("occ_gereserveerd.png") || lower.includes(">gereserveerd<")) return "gereserveerd";
  return "te_koop";
}

async function fetchList() {
  const res = await fetch(LIST_URL);
  if (!res.ok) throw new Error(`Feed returned ${res.status}`);
  const html = await res.text();
  const blocks = html.split(/(?=<div[^>]+class="advertisement)/);
  const vehicles: any[] = [];

  for (const block of blocks) {
    const merk = attr(block, "merk");
    if (!merk) continue;

    const photoMatch = block.match(/data-lazyloader-src="([^"]+)"/);
    const photo = photoMatch ? photoMatch[1] : "";

    const detailMatch = block.match(/href="(\/[^"]*details\.aspx[^"]*)"/);
    const detailPath = detailMatch ? detailMatch[1] : "";

    vehicles.push({
      id: attr(block, "aid"),
      merk,
      model: attr(block, "model"),
      type: attr(block, "type"),
      bouwjaar: attr(block, "bouwjaar"),
      brandstof: attr(block, "brandstof"),
      transmissie: attr(block, "transmissie"),
      kilometerstand: attr(block, "kilometerstand"),
      carrosserie: attr(block, "carrosserie"),
      kleur: attr(block, "kleur"),
      prijs: parseInt(attr(block, "prijs") || "0", 10),
      vermogen_pk: attr(block, "vermogen-pk"),
      afbeelding: photo,
      detailPath,
      kenteken: attr(block, "kenteken"),
      feedStatus: extractFeedStatus(block),
    });
  }

  return vehicles;
}

async function fetchDetailPhotos(detailPath: string): Promise<string[]> {
  try {
    const res = await fetch(`${BASE}${detailPath}`);
    if (!res.ok) return [];
    const html = await res.text();
    const all = html.match(/https:\/\/media-cdn\.vwe\.nl\/Images\/\d+/g) || [];
    const unique = [...new Set(all)];
    return unique.map((p) => `${p}?templateid=&overlay=&bgc=f5f5f5&w=1280`);
  } catch {
    return [];
  }
}

async function mapWithConcurrency<T, R>(
  items: T[],
  concurrency: number,
  fn: (item: T, i: number) => Promise<R>
): Promise<R[]> {
  const results: R[] = new Array(items.length);
  let idx = 0;
  const workers = new Array(Math.min(concurrency, items.length || 1))
    .fill(0)
    .map(async () => {
      while (true) {
        const i = idx++;
        if (i >= items.length) return;
        results[i] = await fn(items[i], i);
      }
    });
  await Promise.all(workers);
  return results;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const feedUrl = `${supabaseUrl}/functions/v1/google-vehicle-feed`;
    console.log(`[google-vehicle-feed] Public feed URL: ${feedUrl}`);

    const vehicles = await fetchList();
    const now = new Date().toISOString();

    const items: string[] = [];

    const eligible = vehicles.filter(
      (v: any) =>
        v.feedStatus === "te_koop" &&
        v.id &&
        v.prijs > 0 &&
        kentekenUpper(v.kenteken) &&
        v.detailPath &&
        isAllowedVehicle(v)
    );

    const photoLists = await mapWithConcurrency(eligible, 8, (v: any) =>
      fetchDetailPhotos(v.detailPath)
    );
    const photosByAid = new Map<string, string[]>();
    eligible.forEach((v: any, i: number) => photosByAid.set(v.id, photoLists[i] || []));

    for (const v of eligible) {
      const fotos = photosByAid.get(v.id) || [];
      const hoofdfoto = fotos[0] || v.afbeelding || "";
      if (!hoofdfoto) continue; // zonder foto keurt Google de auto af

      // Het id moet ook op de autopagina staan: daar staat het kenteken met streepjes.
      const kenteken = String(v.kenteken).trim().toUpperCase();
      const link = `${SITE}/voorraad/${v.id}`;

      const km = v.kilometerstand ? new Intl.NumberFormat("nl-NL").format(Number(v.kilometerstand)) : "";
      const description = [
        v.bouwjaar || "",
        km ? `${km} km` : "",
        v.brandstof ? capitalize(v.brandstof) : "",
        v.transmissie || "",
        v.carrosserie && v.carrosserie.toLowerCase() !== "overig" ? capitalize(v.carrosserie) : "",
        v.kleur ? capitalize(v.kleur) : "",
        v.vermogen_pk ? `${v.vermogen_pk} pk` : "",
      ].filter(Boolean).join(" · ");

      const fields: string[] = [];
      const add = (tag: string, value: string | number | null | undefined) => {
        if (value !== null && value !== undefined && value !== "") {
          fields.push(`    <${tag}>${xmlEscape(value)}</${tag}>`);
        }
      };

      add("g:id", kenteken);
      add("title", [v.merk, v.model, v.bouwjaar].filter(Boolean).join(" "));
      add("description", description);
      add("link", link);
      add("g:link_template", `${link}?store={store_code}`);
      add("g:image_link", hoofdfoto);
      for (const foto of fotos.slice(1, 11)) add("g:additional_image_link", foto);
      add("g:google_product_category", 916);
      add("g:price", `${Math.round(Number(v.prijs))}.00 EUR`);
      add("g:condition", "Used");
      add("g:brand", v.merk);
      add("g:model", v.model);
      add("g:trim", (v.type || "").split("|")[0].trim());
      add("g:year", v.bouwjaar);
      add("g:mileage", v.kilometerstand ? `${v.kilometerstand} KM` : "");
      add("g:color", v.kleur ? capitalize(v.kleur) : "");
      add("g:body_style", bodyMap[(v.carrosserie || "").toLowerCase()]);
      add("g:engine", engineMap[(v.brandstof || "").toLowerCase()]);
      fields.push("    <g:vehicle_fulfillment>");
      fields.push("      <g:option>in_store</g:option>");
      if (STORE_CODE) fields.push(`      <g:store_code>${xmlEscape(STORE_CODE)}</g:store_code>`);
      fields.push("    </g:vehicle_fulfillment>");

      items.push(`  <entry>\n${fields.join("\n")}\n  </entry>`);
    }

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xmlns:g="http://base.google.com/ns/1.0">
  <title>Platin Automotive - Voertuigen</title>
  <link rel="self" href="${xmlEscape(feedUrl)}"/>
  <updated>${now}</updated>
${items.join("\n")}
</feed>`;

    return new Response(xml, {
      headers: {
        ...corsHeaders,
        "Content-Type": "application/xml; charset=UTF-8",
        "Cache-Control": "max-age=3600",
      },
    });
  } catch (e) {
    console.error("google-vehicle-feed error:", e);
    return new Response(
      `<?xml version="1.0" encoding="UTF-8"?>\n<error>${xmlEscape((e as Error).message)}</error>`,
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/xml; charset=UTF-8" },
      }
    );
  }
});
