import { Layout } from "@/components/Layout";
import { SITE_DATA } from "@/constants/site";

const Privacy = () => {
  return (
    <Layout>
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="container mx-auto px-6 lg:px-8 max-w-3xl">
          <h1 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mb-8">
            Privacy Policy
          </h1>

          <div className="prose prose-sm max-w-none text-muted-foreground space-y-6">
            <p>
              La presente informativa descrive le modalità di gestione del sito web in riferimento
              al trattamento dei dati personali degli utenti che lo consultano, ai sensi del
              Regolamento (UE) 2016/679 (GDPR) e del D.Lgs. 196/2003 e successive modifiche.
            </p>

            <h2 className="font-serif text-xl font-semibold text-foreground mt-8 mb-3">
              Titolare del trattamento
            </h2>
            <p>
              {SITE_DATA.title}, con sede in {SITE_DATA.address}. Telefono: {SITE_DATA.phone}.
              P.IVA: {SITE_DATA.piva}.
            </p>

            <h2 className="font-serif text-xl font-semibold text-foreground mt-8 mb-3">
              Tipologie di dati raccolti
            </h2>
            <p>
              La navigazione sul sito può comportare il trattamento di dati quali indirizzi IP, tipo
              di browser, sistema operativo, nome di dominio e indirizzi di pagine web visitate.
              Questi dati vengono utilizzati al solo fine di ricavare informazioni statistiche
              anonime sull'uso del sito e per controllarne il corretto funzionamento.
            </p>

            <h2 className="font-serif text-xl font-semibold text-foreground mt-8 mb-3">
              Finalità del trattamento
            </h2>
            <p>
              I dati personali eventualmente forniti dagli utenti sono trattati per le seguenti
              finalità: rispondere a richieste di informazioni, gestire la prenotazione di
              appuntamenti e adempiere a obblighi di legge.
            </p>

            <h2 className="font-serif text-xl font-semibold text-foreground mt-8 mb-3">
              Base giuridica
            </h2>
            <p>
              Il trattamento dei dati si basa sul consenso dell'utente e/o sulla necessità di
              esecuzione di misure precontrattuali adottate su richiesta dello stesso.
            </p>

            <h2 className="font-serif text-xl font-semibold text-foreground mt-8 mb-3">
              Conservazione dei dati
            </h2>
            <p>
              I dati personali saranno conservati per il tempo strettamente necessario al
              raggiungimento delle finalità per cui sono stati raccolti e comunque nel rispetto dei
              termini di legge.
            </p>

            <h2 className="font-serif text-xl font-semibold text-foreground mt-8 mb-3">
              Diritti dell'interessato
            </h2>
            <p>
              L'utente ha diritto di accedere ai propri dati personali, chiederne la rettifica,
              la cancellazione, la limitazione del trattamento, nonché di opporsi al trattamento
              stesso e di esercitare il diritto alla portabilità dei dati, contattando il Titolare
              del trattamento ai recapiti sopra indicati.
            </p>

            <h2 className="font-serif text-xl font-semibold text-foreground mt-8 mb-3">
              Modifiche alla presente informativa
            </h2>
            <p>
              Il Titolare si riserva il diritto di apportare modifiche alla presente informativa in
              qualsiasi momento. Si invita l'utente a consultare periodicamente questa pagina.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Privacy;
