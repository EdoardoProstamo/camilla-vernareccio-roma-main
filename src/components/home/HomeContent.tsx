import { Link } from "react-router-dom";
import { SITE_DATA } from "@/constants/site";
import { ScrollReveal } from "@/components/ScrollReveal";
import metodoImg from "@/assets/metodo.jpg";
import srv1 from "@/assets/servizio-1-home.jpg";
import srv2 from "@/assets/servizio-2-home.jpg";
import srv3 from "@/assets/servizio-3-home.jpg";
import srv4 from "@/assets/servizio-4-home.jpg";
import srv5 from "@/assets/servizio-5-home.jpg";
import infoImg from "@/assets/info.jpg";

const serviceImages = [srv1, srv2, srv3, srv4, srv5];

const metodoPoints = [
  {
    title: "Ascolto attento",
    desc: "Ogni percorso parte dall'ascolto: comprendere la tua storia, il tuo vissuto e la tua domanda.",
  },
  {
    title: "Obiettivi condivisi",
    desc: "Gli obiettivi vengono definiti insieme, con rispetto dei tempi e delle priorità di ciascuno.",
  },
  {
    title: "Continuità del percorso",
    desc: "Un accompagnamento costante e coerente, orientato al cambiamento e al benessere duraturo.",
  },
];

export function HomeContent() {
  return (
    <>
      {/* Metodo */}
      <section className="py-20 lg:py-28" aria-label="Il metodo">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="section-divider">
            <span>Il metodo</span>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <ScrollReveal>
              <div>
                <h2 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mb-6">
                  Un percorso costruito insieme
                </h2>
                <p className="text-muted-foreground mb-8 leading-relaxed">
                  Il lavoro terapeutico si fonda su una relazione di fiducia e collaborazione. Non
                  esistono soluzioni preconfezionate: ogni percorso è unico e rispetta la storia, i
                  tempi e gli obiettivi della persona.
                </p>
                <div className="space-y-6">
                  {metodoPoints.map((point) => (
                    <div key={point.title} className="flex gap-4">
                      <div className="w-1 bg-accent rounded-full flex-shrink-0" />
                      <div>
                        <h3 className="font-serif text-base font-semibold text-foreground mb-1">
                          {point.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">{point.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={150}>
              <div className="image-hover-container aspect-[4/3]" tabIndex={0}>
                <img src={metodoImg} alt="Studio della Dott.ssa Vernareccio" loading="lazy" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Servizi */}
      <section className="py-20 lg:py-28 bg-secondary/30" aria-label="Servizi">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="section-divider">
            <span>Servizi</span>
          </div>

          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Aree di intervento
              </h2>
              <p className="text-muted-foreground">
                Ogni servizio è pensato per rispondere a esigenze specifiche, con un approccio
                professionale e personalizzato.
              </p>
            </div>
          </ScrollReveal>

          <div className="space-y-12">
            {SITE_DATA.services.map((service, i) => (
              <ScrollReveal key={service.id} delay={i * 80}>
                <div
                  className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                    i % 2 === 1 ? "lg:direction-rtl" : ""
                  }`}
                >
                  <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="image-hover-container aspect-[4/3]" tabIndex={0}>
                      <img
                        src={serviceImages[i]}
                        alt={service.title}
                        loading="lazy"
                      />
                    </div>
                  </div>
                  <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                    <span className="inline-block text-xs tracking-widest uppercase text-accent font-medium mb-3 bg-secondary px-3 py-1 rounded-full">
                      {service.tag}
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-foreground mb-3">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      {service.shortDesc}
                    </p>
                    <Link
                      to="/servizi"
                      className="link-animated text-sm font-medium text-foreground hover:text-accent"
                    >
                      Scopri di più →
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Punti di forza */}
      <section className="py-20 lg:py-28" aria-label="Punti di forza">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="section-divider">
            <span>Perché scegliermi</span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {SITE_DATA.strengths.map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 100}>
                <div className="bg-card rounded-xl p-6 border border-border card-hover h-full">
                  <div className="w-8 h-1 bg-accent rounded-full mb-4" />
                  <h3 className="font-serif text-base font-semibold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={200}>
            <div className="mt-16 grid lg:grid-cols-2 gap-8 items-center">
              <div className="image-hover-container aspect-[4/3]" tabIndex={0}>
                <img src={infoImg} alt="Approfondimento psicologia" loading="lazy" />
              </div>
              <div>
                <h3 className="font-serif text-2xl font-bold text-foreground mb-4">
                  Un ambiente sicuro e professionale
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Lo studio si trova in zona Furio Camillo, a Roma, in un contesto riservato e
                  facilmente raggiungibile. L'ambiente è stato pensato per garantire comfort,
                  accoglienza e riservatezza, elementi essenziali per un percorso terapeutico
                  efficace.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
