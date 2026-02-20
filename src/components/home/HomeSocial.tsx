import { useState } from "react";
import { Star, ChevronDown } from "lucide-react";
import { SITE_DATA } from "@/constants/site";
import { ScrollReveal } from "@/components/ScrollReveal";

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-border rounded-lg overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-secondary/30 transition-colors duration-200"
        aria-expanded={open}
      >
        <span className="font-serif text-base font-semibold text-foreground pr-4">{question}</span>
        <ChevronDown
          className={`w-4 h-4 text-muted-foreground flex-shrink-0 transition-transform duration-200 ease-out ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      <div
        className="overflow-hidden transition-all duration-300 ease-out"
        style={{
          maxHeight: open ? "200px" : "0",
          opacity: open ? 1 : 0,
        }}
      >
        <p className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">{answer}</p>
      </div>
    </div>
  );
}

export function HomeSocial() {
  return (
    <>
      {/* Recensioni */}
      <section className="py-20 lg:py-28 bg-secondary/30" aria-label="Valutazioni dei pazienti">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="section-divider">
            <span>Valutazioni</span>
          </div>

          <ScrollReveal>
            <div className="max-w-xl mx-auto text-center">
              <p className="text-muted-foreground mb-6">{SITE_DATA.reviews.overText}</p>

              <div className="flex justify-center gap-1 mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-6 h-6"
                    fill="hsl(var(--accent))"
                    stroke="hsl(var(--accent))"
                  />
                ))}
              </div>

              <p className="font-serif text-2xl font-bold text-foreground mb-2">
                Valutazione media: {SITE_DATA.reviews.average} su 5
              </p>

              <p className="text-sm text-muted-foreground mb-6">{SITE_DATA.reviews.underText}</p>

              <a
                href={SITE_DATA.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-5 py-2.5 rounded-lg border border-border text-sm font-medium text-foreground hover:bg-secondary transition-colors duration-200"
              >
                Consulta le recensioni su Google
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 lg:py-28" aria-label="Domande frequenti">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="section-divider">
            <span>FAQ</span>
          </div>

          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Domande frequenti
              </h2>
              <p className="text-muted-foreground">
                Le risposte alle domande più comuni per orientarsi prima del primo contatto.
              </p>
            </div>
          </ScrollReveal>

          <div className="max-w-2xl mx-auto space-y-3">
            {SITE_DATA.faq.map((item, i) => (
              <ScrollReveal key={i} delay={i * 60}>
                <FAQItem question={item.q} answer={item.a} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
