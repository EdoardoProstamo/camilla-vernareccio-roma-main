import { Layout } from "@/components/Layout";
import { SITE_DATA } from "@/constants/site";

const Cookie = () => {
  return (
    <Layout>
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="container mx-auto px-6 lg:px-8 max-w-3xl">
          <h1 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mb-8">
            Cookie Policy
          </h1>

          <div className="prose prose-sm max-w-none text-muted-foreground space-y-6">
            <p>
              La presente Cookie Policy descrive le tipologie di cookie utilizzati dal sito web
              della {SITE_DATA.title} e le modalità con cui l'utente può gestirli, ai sensi del
              Regolamento (UE) 2016/679 (GDPR) e della Direttiva 2002/58/CE (ePrivacy).
            </p>

            <h2 className="font-serif text-xl font-semibold text-foreground mt-8 mb-3">
              Cosa sono i cookie
            </h2>
            <p>
              I cookie sono piccoli file di testo che i siti visitati inviano al browser
              dell'utente, dove vengono memorizzati per essere poi ritrasmessi agli stessi siti alla
              visita successiva. I cookie sono utilizzati per diverse finalità, hanno
              caratteristiche diverse e possono essere utilizzati sia dal titolare del sito che da
              terze parti.
            </p>

            <h2 className="font-serif text-xl font-semibold text-foreground mt-8 mb-3">
              Tipologie di cookie utilizzati
            </h2>

            <h3 className="font-serif text-lg font-semibold text-foreground mt-6 mb-2">
              Cookie tecnici
            </h3>
            <p>
              Sono cookie necessari al funzionamento del sito e alla fornitura del servizio. Non
              richiedono il consenso dell'utente. Comprendono cookie di navigazione, cookie
              funzionali e cookie analitici anonimi.
            </p>

            <h3 className="font-serif text-lg font-semibold text-foreground mt-6 mb-2">
              Cookie di profilazione
            </h3>
            <p>
              Questo sito non utilizza cookie di profilazione propri. Eventuali cookie di terze
              parti (ad esempio, derivanti da servizi esterni integrati nel sito) potrebbero essere
              installati previo consenso dell'utente.
            </p>

            <h2 className="font-serif text-xl font-semibold text-foreground mt-8 mb-3">
              Gestione dei cookie
            </h2>
            <p>
              L'utente può gestire le proprie preferenze relative ai cookie direttamente
              all'interno del proprio browser. Ogni browser offre metodi diversi per gestire le
              impostazioni. Di seguito i link alle istruzioni dei principali browser:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Google Chrome</li>
              <li>Mozilla Firefox</li>
              <li>Apple Safari</li>
              <li>Microsoft Edge</li>
            </ul>

            <h2 className="font-serif text-xl font-semibold text-foreground mt-8 mb-3">
              Aggiornamenti
            </h2>
            <p>
              La presente Cookie Policy può essere soggetta a modifiche. Si consiglia di
              consultare periodicamente questa pagina per restare aggiornati.
            </p>

            <h2 className="font-serif text-xl font-semibold text-foreground mt-8 mb-3">
              Contatti
            </h2>
            <p>
              Per qualsiasi informazione relativa alla presente Cookie Policy, è possibile
              contattare il Titolare del trattamento al numero {SITE_DATA.phone}.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Cookie;
