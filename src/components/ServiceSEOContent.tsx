import { motion } from "framer-motion";
import { CheckCircle, Plus } from "lucide-react";

export type SEOSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

interface ServiceSEOContentProps {
  /** Eyebrow label above the block (e.g. "Meer over deze dienst") */
  eyebrow?: string;
  /** Optional intro paragraph shown above the section list */
  intro?: string;
  sections: SEOSection[];
}

/**
 * Long-form content block for service pages.
 *
 * Elke sectie is een inklapbare rij (native <details>): de volledige tekst
 * blijft in de pagina staan, maar bezoekers zien een rustige, scanbare
 * lijst in plaats van een muur van tekst.
 */
const ServiceSEOContent = ({ eyebrow, intro, sections }: ServiceSEOContentProps) => {
  return (
    <section className="py-16 md:py-24 bg-background border-t border-border">
      <div className="container mx-auto px-6 lg:px-16 max-w-4xl">
        <motion.header
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 md:mb-14"
        >
          <p className="text-[10px] tracking-[0.5em] uppercase font-body font-medium text-muted-foreground mb-3">
            {eyebrow || "Goed om te weten"}
          </p>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground tracking-tight">
            Meer over deze dienst
          </h2>
          {intro && (
            <p className="mt-4 text-base md:text-lg text-muted-foreground font-body font-light leading-relaxed max-w-2xl">
              {intro}
            </p>
          )}
        </motion.header>

        <div className="border-t border-border">
          {sections.map((section, idx) => (
            <details key={section.heading} className="group border-b border-border">
              <summary className="flex items-center justify-between gap-6 py-5 md:py-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden select-none">
                <span className="flex items-baseline gap-4 min-w-0">
                  <span className="text-[10px] tracking-[0.3em] uppercase font-body font-medium text-muted-foreground tabular-nums shrink-0">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="text-base md:text-lg font-display font-semibold text-foreground tracking-tight leading-snug">
                    {section.heading}
                  </span>
                </span>
                <Plus className="w-4 h-4 text-muted-foreground shrink-0 transition-transform duration-300 group-open:rotate-45" />
              </summary>
              <div className="pb-6 md:pb-8 md:pl-10">
                {section.paragraphs?.map((p, i) => (
                  <p
                    key={i}
                    className="text-muted-foreground font-body font-light leading-relaxed text-sm md:text-base mb-4 last:mb-0"
                  >
                    {p}
                  </p>
                ))}

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="space-y-2.5 mt-5">
                    {section.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-3 text-muted-foreground font-body font-light text-sm md:text-base"
                      >
                        <CheckCircle className="w-4 h-4 text-foreground/60 mt-1 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceSEOContent;
