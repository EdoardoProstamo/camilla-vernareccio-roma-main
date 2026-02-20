import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import { SITE_DATA } from "@/constants/site";
import { ScrollReveal } from "@/components/ScrollReveal";
import ctaImg from "@/assets/cta.jpg";

export function CTASection() {
  return (
    <section className="relative py-24 lg:py-32" aria-label="Prenota">
      <div className="absolute inset-0">
        <img src={ctaImg} alt="Percorso sereno" className="w-full h-full object-cover" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, hsl(var(--primary) / 0.85), hsl(var(--primary) / 0.7))",
          }}
        />
      </div>
      <div className="relative container mx-auto px-6 lg:px-8 text-center">
        <ScrollReveal>
          <h2 className="font-serif text-3xl lg:text-4xl font-bold text-primary-foreground mb-4">
            Inizia il tuo percorso
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-8 max-w-lg mx-auto">
            Prenota una chiamata informativa senza impegno per capire insieme se questo è il
            percorso giusto per te.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={SITE_DATA.phoneHref}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary-foreground text-primary font-medium transition-opacity duration-200 hover:opacity-90"
            >
              <Phone className="w-4 h-4" />
              Chiama ora
            </a>
            <Link
              to="/contatti"
              className="inline-flex items-center px-6 py-3 rounded-lg border border-primary-foreground/30 text-primary-foreground font-medium transition-colors duration-200 hover:bg-primary-foreground/10"
            >
              Contatti
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
