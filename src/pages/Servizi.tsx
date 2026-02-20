import { Layout } from "@/components/Layout";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SITE_DATA } from "@/constants/site";
import { Link } from "react-router-dom";
import { Phone } from "lucide-react";

import srv1 from "@/assets/servizio-1-detail.jpg";
import srv2 from "@/assets/servizio-2-detail.jpg";
import srv3 from "@/assets/servizio-3-detail.jpg";
import srv4 from "@/assets/servizio-4-detail.jpg";
import srv5 from "@/assets/servizio-5-detail.jpg";

const serviceDetailImages = [srv1, srv2, srv3, srv4, srv5];

const Servizi = () => {
  return (
    <Layout>
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-20">
        <div className="container mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-accent font-medium text-sm tracking-widest uppercase mb-4">
                I nostri servizi
              </p>
              <h1 className="font-serif text-4xl lg:text-5xl font-bold text-foreground mb-6">
                Aree di intervento
              </h1>
              <p className="text-muted-foreground text-lg">
                Ogni percorso è unico e viene costruito insieme, partendo dall'ascolto delle tue
                esigenze e dei tuoi obiettivi.
              </p>
            </div>
          </ScrollReveal>

          <div className="space-y-20 lg:space-y-28">
            {SITE_DATA.services.map((service, i) => (
              <ScrollReveal key={service.id}>
                <div
                  className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center`}
                >
                  <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="image-hover-container aspect-[4/3]" tabIndex={0}>
                      <img
                        src={serviceDetailImages[i]}
                        alt={service.title}
                        loading="lazy"
                      />
                    </div>
                  </div>
                  <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                    <span className="inline-block text-xs tracking-widest uppercase text-accent font-medium mb-3 bg-secondary px-3 py-1 rounded-full">
                      {service.tag}
                    </span>
                    <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
                      {service.title}
                    </h2>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {service.longDesc}
                    </p>
                    <a
                      href={SITE_DATA.phoneHref}
                      className="link-animated text-sm font-medium text-foreground hover:text-accent"
                    >
                      Prenota una chiamata informativa →
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="mt-20 text-center">
              <p className="text-muted-foreground mb-6">
                Non sai quale percorso fa per te? Contattami per una prima chiamata informativa.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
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
            </div>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
};

export default Servizi;
