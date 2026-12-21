import { Helmet } from "react-helmet-async";
import { MessageCircle, Phone } from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceForm from "@/components/ServiceForm";
import ServiceSEOContent from "@/components/ServiceSEOContent";
import ReviewsSection from "@/components/ReviewsSection";
import WerkplaatsPrijzen from "@/components/WerkplaatsPrijzen";

const WHATSAPP = "https://wa.me/31717812525?text=Hallo%2C%20ik%20wil%20graag%20een%20afspraak%20voor%20onderhoud.%20Mijn%20kenteken%20is%3A%20";

const stappen = [
  { titel: "Stuur uw kenteken", tekst: "Via WhatsApp, telefoon of het formulier. Vertel erbij wat er moet gebeuren." },
  { titel: "U krijgt eerst een prijs", tekst: "Voor úw auto. Vinden wij tijdens het werk iets extra's, dan bellen wij u eerst." },
  { titel: "Breng de auto langs", tekst: "Cilinderweg 99 in Roelofarendsveen, een paar minuten van de A4." },
];

const OnderhoudReparatie = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Auto Onderhoud &amp; Reparatie Roelofarendsveen | Platin Automotive</title>
        <meta name="description" content="Auto onderhoud in Roelofarendsveen, vlak bij de A4. Kleine beurt vanaf €149, remmen, accu en storingen. Vooraf een prijs op uw kenteken. App of bel ons." />
        <link rel="canonical" href="https://platinautomotive.nl/diensten/onderhoud-reparatie" />
        <meta property="og:title" content="Auto Onderhoud &amp; Reparatie Roelofarendsveen | Platin Automotive" />
        <meta property="og:description" content="Auto onderhoud in Roelofarendsveen, vlak bij de A4. Kleine beurt vanaf €149, remmen, accu en storingen. Vooraf een prijs op uw kenteken. App of bel ons." />
        <meta property="og:url" content="https://platinautomotive.nl/diensten/onderhoud-reparatie" />
        <meta property="og:type" content="website" />
        <meta name="twitter:title" content="Auto Onderhoud &amp; Reparatie Roelofarendsveen | Platin Automotive" />
        <meta name="twitter:description" content="Auto onderhoud in Roelofarendsveen, vlak bij de A4. Kleine beurt vanaf €149, remmen, accu en storingen. Vooraf een prijs op uw kenteken. App of bel ons." />
      </Helmet>
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-[560px] md:min-h-[620px] flex items-end overflow-hidden">
        <picture>
        <source media="(max-width: 767px)" srcSet="/hero/garage-mobiel.webp" />
        <img
          src="/hero/garage.webp"
          fetchPriority="high"
          alt="De garage van Platin Automotive in Roelofarendsveen"
          width={1600}
          height={1066}
          className="absolute inset-0 w-full h-full object-cover"
        />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/75 to-background/30" />
        <div className="relative z-10 container mx-auto px-6 lg:px-16 pt-32 pb-12 md:pb-16">
          <h1 className="max-w-3xl text-3xl md:text-5xl font-display font-bold text-foreground tracking-tight leading-tight">
            Auto onderhoud en reparatie in Roelofarendsveen
          </h1>
          <p className="mt-4 max-w-xl text-base md:text-lg font-body text-foreground/80 leading-relaxed">
            Stuur uw kenteken en u weet vooraf wat het kost. Voor bijna alle merken, vlak bij de A4.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row gap-3">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-foreground text-background px-7 py-3.5 text-xs font-semibold tracking-[0.15em] uppercase hover:bg-foreground/90 transition-all duration-300"
            >
              <MessageCircle className="w-4 h-4" />
              App uw kenteken
            </a>
            <a
              href="tel:+31717812525"
              className="inline-flex items-center justify-center gap-3 border border-foreground/40 text-foreground px-7 py-3.5 text-xs font-semibold tracking-[0.15em] uppercase hover:border-foreground transition-all duration-300"
            >
              <Phone className="w-4 h-4" />
              Bel 071-781 25 25
            </a>
          </div>
        </div>
      </section>

      <WerkplaatsPrijzen />

      {/* Zo werkt het */}
      <section className="py-14 md:py-24 bg-card border-y border-border">
        <div className="container mx-auto px-6 lg:px-16">
          <h2 className="text-2xl md:text-4xl font-display font-bold text-foreground tracking-tight mb-8 md:mb-12">Zo werkt het</h2>
          <ol className="grid md:grid-cols-3 gap-8 md:gap-12">
            {stappen.map((s, i) => (
              <li key={s.titel} className="border-t border-foreground/30 pt-5">
                <h3 className="text-lg font-display font-semibold text-foreground">{i + 1}. {s.titel}</h3>
                <p className="mt-2 text-sm md:text-base font-body text-muted-foreground leading-relaxed">{s.tekst}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ReviewsSection />

      <ServiceSEOContent
        sections={[
          {
            heading: "Wat zit er in een kleine en een grote beurt?",
            paragraphs: [
              "Bij een kleine beurt krijgt uw auto nieuwe olie en een nieuw oliefilter. Ook kijken wij naar de remmen, banden, verlichting en vloeistoffen.",
              "Bij een grote beurt vervangen wij daarnaast het luchtfilter en interieurfilter, en bij benzineauto's vaak de bougies. Wat er precies nodig is hangt af van uw auto en de kilometerstand.",
            ],
          },
          {
            heading: "Waarom is het bij mijn auto duurder dan de vanafprijs?",
            paragraphs: [
              "De ene motor heeft 3 liter olie nodig, de andere 9. Ook onderdelen verschillen flink in prijs. Daarom geldt de laagste prijs voor kleine auto's en krijgt u altijd vooraf een prijs op uw kenteken.",
            ],
          },
          {
            heading: "Remmen: wanneer moeten ze vervangen worden?",
            paragraphs: [
              "Hoort u piepen of schuren, trilt het stuur bij het remmen of brandt er een remlampje? Laat het dan snel nakijken. Wij meten de remblokken en remschijven en laten u zien wat er versleten is.",
            ],
          },
          {
            heading: "Houd ik mijn fabrieksgarantie?",
            paragraphs: [
              "Ja. U mag uw auto bij een onafhankelijke garage laten onderhouden, zolang het werk volgens de voorschriften van de fabrikant gebeurt. Bewaar de factuur goed.",
            ],
          },
          {
            heading: "Aan welke merken werken jullie?",
            paragraphs: [
              "Aan bijna alle merken, zoals Volkswagen, Audi, BMW, Mercedes-Benz, Opel, Ford, Toyota, Peugeot, Skoda en Seat. Kunnen wij iets niet zelf, dan zeggen wij dat eerlijk.",
            ],
          },
          {
            heading: "Waar zitten jullie?",
            paragraphs: [
              "Aan de Cilinderweg 99 in Roelofarendsveen, een paar minuten van de A4. Klanten komen ook uit Alphen aan den Rijn, Leiden, Leiderdorp, Nieuwkoop, Lisse, Sassenheim en Hoofddorp.",
            ],
          },
        ]}
      />

      {/* Afspraak + Quick contact */}
      <section id="afspraak" className="py-16 md:py-28 bg-card">
        <div className="container mx-auto px-6 lg:px-16">
          <div className="grid lg:grid-cols-2 gap-px bg-border">
            {/* Afspraak formulier */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-background p-6 md:p-10"
            >
              <p className="text-[10px] tracking-[0.3em] uppercase font-body font-medium text-muted-foreground mb-2">
                Direct inplannen
              </p>
              <h3 className="text-xl md:text-2xl font-display font-bold text-foreground mb-2">
                Maak een afspraak
              </h3>
              <p className="text-xs font-body font-light text-muted-foreground leading-relaxed mb-8">
                Kies een datum en tijd die u uitkomt. Wij bevestigen uw afspraak zo snel mogelijk. Vrijblijvend en zonder verplichtingen.
              </p>
              <ServiceForm dienst="onderhoud" />
            </motion.div>

            {/* Snel contact */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-background p-6 md:p-10 flex flex-col"
            >
              <p className="text-[10px] tracking-[0.3em] uppercase font-body font-medium text-muted-foreground mb-2">
                Snel contact
              </p>
              <h3 className="text-xl md:text-2xl font-display font-bold text-foreground mb-2">
                Liever direct contact?
              </h3>
              <p className="text-xs font-body font-light text-muted-foreground leading-relaxed mb-8">
                Bel ons of stuur een WhatsApp berichtje. Wij reageren snel en kunnen u direct een inschatting geven.
              </p>

              <div className="space-y-4 mb-8">
                <a
                  href="tel:+31717812525"
                  className="group flex items-center gap-4 p-4 border border-border hover:border-foreground/30 transition-all duration-300"
                >
                  <Phone className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
                  <div>
                    <p className="text-sm font-display font-semibold text-foreground">Bel werkplaats</p>
                    <p className="text-xs font-body text-muted-foreground">071-781 25 25</p>
                  </div>
                </a>
                <a
                  href="https://wa.me/31717812525?text=Hallo%2C%20ik%20wil%20graag%20een%20afspraak%20voor%20onderhoud."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 p-4 border border-border hover:border-foreground/30 transition-all duration-300"
                >
                  <MessageCircle className="w-5 h-5 text-green-500" />
                  <div>
                    <p className="text-sm font-display font-semibold text-foreground">WhatsApp</p>
                    <p className="text-xs font-body text-muted-foreground">Stuur een berichtje</p>
                  </div>
                </a>
              </div>

              <div className="mt-auto pt-8 border-t border-border">
                <p className="text-[10px] tracking-[0.2em] uppercase font-body font-medium text-muted-foreground mb-4">
                  Openingstijden
                </p>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm font-body">
                    <span className="text-muted-foreground">Maandag</span>
                    <span className="text-foreground">09:00 - 17:00</span>
                  </div>
                  <div className="flex justify-between text-sm font-body">
                    <span className="text-muted-foreground">Di t/m Vr</span>
                    <span className="text-foreground">09:00 - 17:00</span>
                  </div>
                  <div className="flex justify-between text-sm font-body">
                    <span className="text-muted-foreground">Zaterdag</span>
                    <span className="text-foreground">10:00 - 17:00</span>
                  </div>
                  <div className="flex justify-between text-sm font-body">
                    <span className="text-muted-foreground">Zondag</span>
                    <span className="text-foreground">Uitsluitend op afspraak</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default OnderhoudReparatie;
