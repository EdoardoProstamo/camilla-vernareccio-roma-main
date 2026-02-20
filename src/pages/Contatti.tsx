import { Layout } from "@/components/Layout";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SITE_DATA } from "@/constants/site";
import { Phone, MapPin, Clock, ExternalLink } from "lucide-react";

const Contatti = () => {
  return (
    <Layout>
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="container mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-accent font-medium text-sm tracking-widest uppercase mb-4">
                Contatti
              </p>
              <h1 className="font-serif text-4xl lg:text-5xl font-bold text-foreground mb-6">
                Prenota una chiamata informativa
              </h1>
              <p className="text-muted-foreground text-lg">
                Per informazioni o per prenotare un primo colloquio, contattami telefonicamente.
                Sarò felice di rispondere alle tue domande.
              </p>
            </div>
          </ScrollReveal>

          <div className="max-w-xl mx-auto">
            <ScrollReveal>
              <div className="bg-card rounded-2xl border border-border p-8 lg:p-10 space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                    <Phone className="w-4 h-4 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-serif text-base font-semibold text-foreground mb-1">
                      Telefono
                    </h3>
                    <a
                      href={SITE_DATA.phoneHref}
                      className="text-muted-foreground hover:text-foreground transition-colors duration-200 link-animated"
                    >
                      {SITE_DATA.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-4 h-4 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-serif text-base font-semibold text-foreground mb-1">
                      Indirizzo
                    </h3>
                    <p className="text-muted-foreground mb-2">{SITE_DATA.address}</p>
                    <a
                      href={SITE_DATA.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-accent transition-colors duration-200"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Apri su Google Maps
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                    <Clock className="w-4 h-4 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-serif text-base font-semibold text-foreground mb-1">
                      Orari
                    </h3>
                    <p className="text-muted-foreground">{SITE_DATA.orari}</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={150}>
              <div className="mt-10 text-center">
                <a
                  href={SITE_DATA.phoneHref}
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg cta-gradient text-primary-foreground font-medium transition-opacity duration-200 hover:opacity-90 text-base"
                >
                  <Phone className="w-4 h-4" />
                  Chiama ora
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contatti;
