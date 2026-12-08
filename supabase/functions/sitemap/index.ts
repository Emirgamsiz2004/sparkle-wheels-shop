import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const BASE = "https://platinautomotive.nl";

const STATIC_URLS: { loc: string; changefreq: string; priority: string }[] = [
  { loc: "/", changefreq: "weekly", priority: "1.0" },
  { loc: "/voorraad", changefreq: "daily", priority: "0.9" },
  { loc: "/consignatie", changefreq: "monthly", priority: "0.8" },
  { loc: "/diensten/in-en-verkoop", changefreq: "monthly", priority: "0.9" },
  { loc: "/diensten/onderhoud-reparatie", changefreq: "monthly", priority: "0.8" },
  { loc: "/diensten/auto-detailing", changefreq: "monthly", priority: "0.8" },
  { loc: "/diensten/auto-customizing", changefreq: "monthly", priority: "0.7" },
  { loc: "/diensten/auto-zoeken", changefreq: "monthly", priority: "0.7" },
  { loc: "/over-ons", changefreq: "monthly", priority: "0.6" },
  { loc: "/contact", changefreq: "monthly", priority: "0.7" },
  { loc: "/garantie", changefreq: "monthly", priority: "0.6" },
  { loc: "/blog", changefreq: "weekly", priority: "0.7" },
  { loc: "/privacybeleid", changefreq: "yearly", priority: "0.3" },
  { loc: "/cookiebeleid", changefreq: "yearly", priority: "0.3" },
  { loc: "/algemene-voorwaarden", changefreq: "yearly", priority: "0.3" },
  { loc: "/occasions-leiden", changefreq: "weekly", priority: "0.6" },
  { loc: "/occasions-alphen-aan-den-rijn", changefreq: "weekly", priority: "0.6" },
  { loc: "/occasions-zoetermeer", changefreq: "weekly", priority: "0.6" },
  { loc: "/occasions-den-haag", changefreq: "weekly", priority: "0.6" },
];

function xmlEscape(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    // Blog posts
    const { data: posts } = await supabase
      .from("blog_posts")
      .select("slug, created_at")
      .eq("published", true);

    // Voertuigen: primair uit de live voorraad-feed, dezelfde bron als de
    // /voorraad pagina's zelf (fetch-voorraad), zodat de sitemap altijd
    // exact de zichtbare voertuigpagina's bevat.
    let feedIds: string[] = [];
    try {
      const feedRes = await fetch(
        "https://svl.autodealers.nl/occasions.aspx?did=91347&format=xml",
        {
          headers: {
            "User-Agent":
              "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
            "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
            "Accept-Language": "nl-NL,nl;q=0.9,en;q=0.8",
          },
        }
      );
      if (feedRes.ok) {
        const feedHtml = await feedRes.text();
        feedIds = [...new Set(
          [...feedHtml.matchAll(/data-aid="([^"]+)"/g)].map((m) => m[1]).filter(Boolean)
        )];
      }
    } catch (_e) {
      // feed niet bereikbaar — val hieronder terug op de database
    }

    // Fallback: vehicles-tabel (use feed_id as URL id matches /voorraad/:id)
    const { data: vehicles } = feedIds.length
      ? { data: [] as { feed_id: string; updated_at: string | null }[] }
      : await supabase
          .from("vehicles")
          .select("feed_id, updated_at, status")
          .in("status", ["te_koop", "gereserveerd", "consignatie"])
          .not("feed_id", "is", null);

    const urls: string[] = [];

    for (const u of STATIC_URLS) {
      urls.push(
        `<url><loc>${BASE}${u.loc}</loc><changefreq>${u.changefreq}</changefreq><priority>${u.priority}</priority></url>`
      );
    }

    for (const p of posts || []) {
      const lastmod = p.created_at ? new Date(p.created_at).toISOString().split("T")[0] : "";
      urls.push(
        `<url><loc>${BASE}/blog/${xmlEscape(p.slug)}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}<changefreq>monthly</changefreq><priority>0.6</priority></url>`
      );
    }

    for (const fid of feedIds) {
      urls.push(
        `<url><loc>${BASE}/voorraad/${xmlEscape(fid)}</loc><changefreq>weekly</changefreq><priority>0.7</priority></url>`
      );
    }

    for (const v of vehicles || []) {
      if (!v.feed_id) continue;
      const lastmod = v.updated_at ? new Date(v.updated_at).toISOString().split("T")[0] : "";
      urls.push(
        `<url><loc>${BASE}/voorraad/${xmlEscape(v.feed_id)}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}<changefreq>weekly</changefreq><priority>0.7</priority></url>`
      );
    }

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>`;

    return new Response(xml, {
      headers: {
        ...corsHeaders,
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, max-age=3600",
      },
    });
  } catch (e) {
    return new Response(`Error: ${(e as Error).message}`, { status: 500, headers: corsHeaders });
  }
});
