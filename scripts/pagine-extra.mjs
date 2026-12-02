import pg from "pg";
const { Pool } = pg;

const IMG = {
  casa: "https://images.pexels.com/photos/12243093/pexels-photo-12243093.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  tetto: "https://images.pexels.com/photos/16427010/pexels-photo-16427010.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  borgo: "https://images.pexels.com/photos/18745912/pexels-photo-18745912.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  colline: "https://images.pexels.com/photos/36713237/pexels-photo-36713237.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  pannelli: "https://images.pexels.com/photos/8457868/pexels-photo-8457868.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  villaggio: "/images/copertina-cer.png",
};

const EXTRA = [
  {
    title: "«Con il sole di casa pago meno bollette»: la storia di Anna",
    subtitle:
      "Una socia di Capezzano racconta il primo anno con l'impianto sul tetto e la scelta di condividere le eccedenze.",
    category: "La CER",
    author: "Sara Puccinelli",
    imageUrl: IMG.casa,
    pageNumber: 9,
    content: `Anna ha settantadue anni, un tetto esposto a sud e una pensione che non basta più. Un anno fa ha installato tre chilowatt di pannelli e, qualche mese dopo, è entrata nella comunità energetica.

«Non capivo niente di chilowattora», racconta. «Sono andata allo sportello con la bolletta e mi hanno spiegato tutto con calma. In un'ora sapevo cosa fare».

Il primo anno si è chiuso con un autoconsumo di poco superiore al quaranta per cento e un beneficio in bolletta che Anna definisce «piccolo ma vero». La parte che le interessa di più, però, è un'altra: «Quando lavo la biancheria a mezzogiorno penso che il sole sta lavorando per la comunità».

La sua eccedenza estiva viene condivisa con le utenze del centro. «Mi sembra giusto: io d'estate produco tanto, chi ha il negozio consuma tanto nello stesso momento. Se ci mettiamo insieme, ci guadagniamo tutti».

Anna ha portato due vicine allo sportello. «Le cose si spiegano meglio con un esempio che con un volantino», dice.`,
  },
  {
    title: "Giovani soci: chi entra nella CER sotto i quarant'anni",
    subtitle:
      "Il 32 per cento delle adesioni arriva da under 40. Tecnologia, affitti e voglia di contare qualcosa.",
    category: "La CER",
    author: "Marta Lenzi",
    imageUrl: IMG.villaggio,
    pageNumber: 9,
    content: `Una parte crescente dei nostri soci ha meno di quarant'anni. Non sono proprietari di ville con grandi tetti: sono affittuari, professionisti con partita IVA, famiglie appena formate.

Il loro interesse si concentra su due aspetti: il conto in bolletta e la possibilità di contare qualcosa nella gestione dell'energia. «Non ho un tetto mio, ma ho una bolletta», dice uno di loro. «Per la prima volta posso scegliere come viene prodotta».

Per gli affittuari il percorso è semplice: serve il consenso del proprietario solo per l'installazione, non per l'adesione come consumatori. Lo spieghiamo spesso allo sportello, perché è il malinteso più comune.

Il prossimo incontro dedicato agli under 40 è in agenda: un aperitivo con i tecnici dell'associazione, senza formalità e senza slide.`,
  },
  {
    title: "Energia condivisa: i numeri del trimestre, voce per voce",
    subtitle:
      "Produzione, autoconsumo, eccedenze e ripartizione degli incentivi. Il rendiconto che pubblichiamo ogni tre mesi.",
    category: "Ambiente",
    author: "Andrea Tomei",
    imageUrl: IMG.pannelli,
    pageNumber: 10,
    content: `Il rendiconto trimestrale è il momento in cui la comunità si guarda allo specchio. Ecco le voci che pubblichiamo, senza arrotondamenti generosi.

Produzione: la somma dell'energia generata dagli impianti ammessi, letta dai contatori di produzione.

Autoconsumo: la parte di energia consumata direttamente nei locali collegati all'impianto. È la voce che rende di più, perché evita sia il prelievo sia la perdita in rete.

Energia condivisa: la quantità immessa e prelevata contemporaneamente sulla rete locale. Su questa voce si calcola la tariffa incentivante riconosciuta dal GSE.

Emissioni evitate: calcolate con il fattore di emissione del mix elettrico nazionale, aggiornato periodicamente.

Ripartizione: una quota alla gestione, una ai soci produttori, una ai soci consumatori e una ai progetti sociali previsti dall'accordo con il Comune.

Ogni voce è verificabile: il foglio di calcolo è depositato allo sportello e chi vuole può rifare i conti. Non è un dettaglio formale, è la ragione per cui una comunità energetica è diversa da una tariffa.`,
  },
  {
    title: "Meno incentivi promessi, più trasparenza: come leggere i numeri",
    subtitle:
      "Tre domande da fare a chiunque vi proponga una comunità energetica. Le nostre risposte, senza giri di parole.",
    category: "Domande",
    author: "Paolo Bertacca",
    imageUrl: IMG.tetto,
    pageNumber: 10,
    content: `«Quanto guadagno?» è la prima domanda, e la più difficile. La risposta onesta è: dipende. Da cosa, lo spieghiamo qui.

Primo: quanta energia della tua utenza è davvero contemporanea alla produzione? Se consumi solo la sera, la condivisione sarà bassa. Spostare i consumi flessibili cambia il risultato.

Secondo: quali costi di gestione ci sono? Una comunità seria li dichiara prima, e non solo dopo.

Terzo: come si decidono le quote? Se il regolamento non è pubblico e modificabile in assemblea, è un campanello d'allarme.

Noi aggiungiamo una quarta domanda: cosa succede se gli incentivi cambiano? La risposta è che il progetto deve restare in piedi anche senza di essi, perché la parte più importante — l'energia che resta sul territorio — vale comunque.

Chi promette cifre precise a dieci anni non sta facendo informazione: sta facendo pubblicità.`,
  },
  {
    title: "Il calendario del mese: assemblea, sportello e serata a Montemagno",
    subtitle:
      "Tutti gli appuntamenti della comunità, con orari e luoghi. Ingresso libero, soci e non soci.",
    category: "Vita locale",
    author: "Redazione Versilia Watt",
    imageUrl: IMG.borgo,
    pageNumber: 11,
    content: `Ecco gli appuntamenti del mese. Segnateveli, perché il passaparola funziona meglio degli avvisi.

Assemblea ordinaria dei soci: ultimo giovedì del mese, ore 18:30, sala consiliare del Municipio. All'ordine del giorno lo stato degli impianti pubblici, la ripartizione degli incentivi e le proposte dei soci. Il verbale sarà pubblicato entro tre giorni.

Consiglio direttivo: primo martedì del mese, ore 18. Seduta aperta ai soci come osservatori.

Sportello energia: ogni martedì e giovedì dalle 15 alle 18, cortile interno del Municipio. Sabato mattina gazebo in piazza, dalle 9 alle 12.

Serata informativa a Montemagno: venerdì, ore 21, sala della Pro Loco. Intervengono un tecnico del GSE e un socio produttore della frazione. Si parla di tetti, costi e tempi reali.

Scuole: secondo incontro del laboratorio sui consumi con le classi terze. Le famiglie ricevono la scheda da compilare a casa.

Per segnalare un appuntamento scrivete a redazione@versiliawatt.it. Il calendario si aggiorna anche sul gazzettino.`,
  },
  {
    title: "Montemagno, il sole arriva in collina: il progetto pilota",
    subtitle:
      "Dieci tetti, una scuola e la Pro Loco: la frazione che sperimenta la condivisione su scala di quartiere.",
    category: "Territorio",
    author: "Chiara Del Freo",
    imageUrl: IMG.colline,
    pageNumber: 11,
    content: `A Montemagno il progetto entra nella fase operativa. Dieci tetti privati hanno dato la disponibilità, la Pro Loco mette a disposizione la sala e la scuola partecipa con due classi.

L'obiettivo è sperimentare la condivisione su scala di quartiere: poche utenze, tetti ampi, esposizione ottima. «Se funziona qui, possiamo replicarlo in tutte le frazioni collinari», spiega il referente del progetto.

I primi numeri sono incoraggianti: la contemporaneità tra produzione e consumi è più alta della media, perché molte famiglie consumano a casa durante il giorno. Lo sportello ha già raccolto quaranta richieste di informazioni.

Il progetto prevede anche una parte didattica: i ragazzi delle classi coinvolte misureranno i consumi della scuola e proporranno interventi. Le loro conclusioni saranno pubblicate sul gazzettino.

L'assemblea di frazione è aperta a tutti: chi ha un tetto e vuole capire se è adatto può portare le foto e parlarne con i tecnici.`,
  },
];

async function insertExtraPages(pool) {
  for (const a of EXTRA) {
    const existing = await pool.query(
      "SELECT id FROM articles WHERE title = $1 LIMIT 1",
      [a.title]
    );
    if (existing.rowCount > 0) continue;
    await pool.query(
      `INSERT INTO articles (title, subtitle, content, category, author, image_url, page_number, is_featured, status, views)
       VALUES ($1,$2,$3,$4,$5,$6,$7,false,'published',$8)`,
      [
        a.title,
        a.subtitle,
        a.content,
        a.category,
        a.author,
        a.imageUrl,
        a.pageNumber,
        Math.floor(Math.random() * 400) + 60,
      ]
    );
  }
}

export { insertExtraPages };

if (process.argv[1] && process.argv[1].endsWith("pagine-extra.mjs")) {
  const pool = new Pool({
    connectionString:
      process.env.DATABASE_URL || "postgresql://postgres:postgres@127.0.0.1:5432/app_db",
  });
  await insertExtraPages(pool);
  console.log("Pagine extra inserite");
  await pool.end();
}
