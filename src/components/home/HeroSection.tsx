import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import { SITE_DATA } from "@/constants/site";
import { ScrollReveal } from "@/components/ScrollReveal";
import heroImg from "@/assets/hero.jpg";

const miniBoxes = [
  { label: "Riservatezza", desc: "Ogni colloquio è protetto dal segreto professionale" },
  { label: "Percorsi personalizzati", desc: "Un approccio costruito su misura per te" },
  { label: "Zona Furio Camillo", desc: "Facilmente raggiungibile con metro e bus" },
];

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center" aria-label="Introduzione">
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Studio di psicoterapia accogliente con luce naturale"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, hsl(var(--background) / 0.92), hsl(var(--background) / 0.7), hsl(var(--background) / 0.4))",
          }}
        />
      </div>

      <div className="relative container mx-auto px-6 lg:px-8 py-32">
        <div className="max-w-2xl">
          <ScrollReveal>
            <p className="text-accent font-medium text-sm tracking-widest uppercase mb-4">
              {SITE_DATA.subtitle}
            </p>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <h1 className="font-serif text-4xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              Spazio di ascolto
              <br />e cambiamento
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <p className="text-muted-foreground text-lg mb-8 max-w-lg">
              Un percorso professionale e riservato per ritrovare il benessere psicologico, in un
              ambiente accogliente e sicuro.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <div className="flex flex-wrap gap-4">
              <a
                href={SITE_DATA.phoneHref}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg cta-gradient text-primary-foreground font-medium transition-opacity duration-200 hover:opacity-90"
              >
                <Phone className="w-4 h-4" />
                Chiama ora
              </a>
              <Link
                to="/contatti"
                className="inline-flex items-center px-6 py-3 rounded-lg border border-border text-foreground font-medium transition-colors duration-200 hover:bg-secondary"
              >
                Contatti
              </Link>
            </div>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-16 max-w-3xl">
          {miniBoxes.map((box, i) => (
            <ScrollReveal key={box.label} delay={400 + i * 100}>
              <div className="bg-card/80 backdrop-blur-sm rounded-xl p-5 border border-border card-hover">
                <h3 className="font-serif text-sm font-semibold text-foreground mb-1">
                  {box.label}
                </h3>
                <p className="text-xs text-muted-foreground">{box.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
