import pg from "pg";
import { insertExtraPages } from "./pagine-extra.mjs";

const { Pool } = pg;
const pool = new Pool({
  connectionString:
    process.env.DATABASE_URL ||
    "postgresql://postgres:postgres@127.0.0.1:5432/app_db",
});

const S1 = "https://images.pexels.com/photos/12243093/pexels-photo-12243093.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";
const S2 = "https://images.pexels.com/photos/17762230/pexels-photo-17762230.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";
const S3 = "https://images.pexels.com/photos/16427010/pexels-photo-16427010.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";
const S4 = "https://images.pexels.com/photos/8457868/pexels-photo-8457868.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";
const S5 = "https://images.pexels.com/photos/38041368/pexels-photo-38041368.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";
const S6 = "https://images.pexels.com/photos/27863809/pexels-photo-27863809.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";
const T1 = "https://images.pexels.com/photos/18745912/pexels-photo-18745912.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";
const T2 = "https://images.pexels.com/photos/5850778/pexels-photo-5850778.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";
const T3 = "https://images.pexels.com/photos/36713237/pexels-photo-36713237.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";
const T4 = "https://images.pexels.com/photos/35681768/pexels-photo-35681768.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";
const ILL = "/images/copertina-cer.png";

const articles = [
  {
    title: "CER Camaiore, l'energia che si condivide",
    subtitle:
      "Siamo la Comunità Ecologica di Camaiore: un gruppo di persone con la voglia di produrre e condividere la propria energia rinnovabile.",
    category: "La CER",
    author: "Redazione Versilia Watt",
    imageUrl: ILL,
    pageNumber: 1,
    isFeatured: true,
    content: `Siamo la Comunità Ecologica di Camaiore, ovvero un gruppo di persone con la voglia di produrre e condividere la propria energia rinnovabile.

Siamo un'associazione e ci rivolgiamo principalmente a due categorie di cittadini: chi produce energia rinnovabile sul territorio e chi la consuma. Non abbiamo scopo di lucro, ma la voglia di risparmiare e di sfruttare al meglio le nostre risorse.

Negli ultimi anni si sente parlare sempre più spesso di transizione ecologica e di risparmio in bolletta. Ma c'è uno strumento concreto che permette a cittadini, imprese ed enti locali di diventare protagonisti attivi del cambiamento: la comunità energetica rinnovabile. Non serve stravolgere le proprie abitudini né cambiare fornitore di energia elettrica: si continua a pagare la propria bolletta come sempre, ma si entra in un circuito virtuoso che premia l'energia condivisa a livello locale.

L'idea è semplice e potente allo stesso tempo. Chi ha un tetto e un impianto fotovoltaico mette in rete l'energia che non consuma; chi non ha un impianto la consuma nei momenti in cui viene prodotta. La differenza tra le due cose è ciò che chiamiamo energia condivisa, ed è quella che genera valore per tutti: un beneficio economico in bolletta, una riduzione delle emissioni e una comunità più coesa.

Entrare nella CER di Camaiore significa far parte di un progetto che parte dal basso, fatto di famiglie, botteghe, scuole e associazioni. Non è una tariffa, non è un contratto capestro, non è una promessa elettorale: è un'associazione di persone che mette insieme i propri tetti e i propri consumi per stare meglio.

Prudici, condividi, risparmia: sono le tre parole che ci guidano. Prudenti perché non promettiamo miracoli, ma numeri verificabili. Condividi perché nessuno si salva da solo. Risparmia perché ogni chilowattora condiviso è un chilowattora che non paghiamo.

Se hai un impianto fotovoltaico, entra con noi. Se non ce l'hai, entra comunque: la tua bolletta può sostenere la produzione locale e tu puoi ricevere gli incentivi dell'energia condivisa. Lo sportello energia è aperto il martedì e il giovedì, e il sabato mattina ci trovi in piazza a Camaiore.`,
  },
  {
    title: "Prudici, condividi, risparmia: il manifesto in tre parole",
    subtitle:
      "Il nome della nostra associazione è anche un programma. Ecco cosa significa, concretamente, ciascuna delle tre parole.",
    category: "La CER",
    author: "Marta Lenzi",
    imageUrl: T1,
    pageNumber: 1,
    isFeatured: false,
    content: `Tre parole, in maiuscolo, su ogni nostro foglio. Non è uno slogan pubblicitario: è il modo in cui abbiamo deciso di raccontare la transizione energetica a Camaiore.

Prudici. Non diciamo che la bolletta diventerà zero e non promettiamo guadagni facili. Una comunità energetica è un'infrastruttura civile: si costruisce con progetti, misure e rendiconti. La prudenza è la prima forma di rispetto verso chi ci dà fiducia.

Condividi. Il cuore della CER è la condivisione dell'energia prodotta localmente. Un impianto sul tetto di una casa a Capezzano produce anche per chi vive al Lido, nel momento stesso in cui la produce. Quella energia viaggia su una rete che è già di tutti, ma il valore economico e ambientale resta sul territorio.

Risparmia. Il risparmio arriva da tre parti: l'autoconsumo di chi ha l'impianto, la riduzione dei prelievi in rete e gli incentivi riconosciuti all'energia condivisa. Sono soldi che restano nelle tasche delle famiglie e nel circuito dell'economia locale.

A queste tre parole ne aggiungiamo una quarta, che non mettiamo in copertina perché è un impegno e non un vanto: misurare. Ogni mese pubblichiamo i dati della comunità, impianto per impianto, con le nostre verifiche indipendenti.`,
  },
  {
    title: "Hai un impianto fotovoltaico? Le eccedenze diventano energia per tutti",
    subtitle:
      "Se produci più di quanto consumi, quell'energia può diventare un beneficio concreto per la comunità.",
    category: "Fotovoltaico",
    author: "Paolo Bertacca",
    imageUrl: S1,
    pageNumber: 1,
    isFeatured: false,
    content: `Hai un impianto fotovoltaico a casa e una produzione in eccesso da poter ridistribuire? Entra con noi: è la domanda che ci sentiamo rivolgere più spesso, e la risposta è sì, si può fare.

Quando il tuo impianto produce più energia di quella che consumi, quella parte non va persa: viene immessa in rete. Nella maggior parte dei casi viene valorizzata con il ritiro dedicato o lo scambio sul posto. In una comunità energetica, invece, quella stessa energia può essere condivisa con i soci che la consumano nello stesso momento.

Il meccanismo è regolato dal GSE, il Gestore dei Servizi Energetici. La comunità indica al GSE gli impianti che ne fanno parte e le utenze che vi aderiscono; ogni mese il GSE calcola l'energia condivisa e riconosce l'incentivo alla comunità, che lo distribuisce secondo il proprio regolamento.

Ci sono due condizioni semplici: l'impianto deve essere di potenza contenuta e deve essere entrato in esercizio con le modalità previste, e deve essere collegato alla cabina di trasformazione primaria di riferimento. Noi ti aiutiamo a verificare tutto prima di firmare qualsiasi cosa.

Non serve cambiare fornitore, non serve installare contatori nuovi: serve solo la volontà di condividere. Se hai un impianto che sta già producendo e non hai mai pensato di condividerlo, questo è il momento giusto per parlarne.`,
  },
  {
    title: "Che cos'è una comunità energetica rinnovabile",
    subtitle:
      "Una definizione semplice, senza gergo, e un esempio concreto con i numeri di un condominio di Camaiore.",
    category: "La CER",
    author: "Chiara Del Freo",
    imageUrl: S3,
    pageNumber: 2,
    isFeatured: false,
    content: `Una comunità energetica rinnovabile è un'associazione tra cittadini, imprese ed enti locali che producono, consumano e condividono energia rinnovabile prodotta sul proprio territorio.

Il punto di partenza è sempre un impianto. Può essere sul tetto di una casa, di una bottega, di una scuola o di un capannone. Il punto di arrivo è un gruppo di utenze che consumano quella produzione nel momento stesso in cui viene generata.

L'esempio che usiamo spesso è quello di un condominio di sei unità immobiliari a Capezzano Pianore. Sul tetto c'è un impianto da 12 chilowatt di picco. Di giorno gli abitanti sono al lavoro e consumano poco: l'energia prodotta finisce in rete. A mezzogiorno, però, la lavanderia e la bottega al piano terra consumano molto. Quell'energia non deve percorrere chilometri: viene condivisa localmente e il GSE riconosce alla comunità un incentivo su ogni chilowattora condiviso.

I numeri, per un impianto di questo tipo in una zona come la nostra, sono nell'ordine di qualche centinaio di euro all'anno per l'intera comunità, oltre al risparmio di chi autoconsuma. Non è la soluzione a tutti i problemi del mondo, ma è una soluzione reale, misurabile e già in funzione in centinaia di comuni italiani.

La parte più interessante non è però il conto economico: è che i soci cominciano a guardare i propri consumi in modo diverso. Si scopre che spostare l'uso della lavatrice a mezzogiorno cambia il risultato della comunità. È così che nasce una consapevolezza energetica collettiva.`,
  },
  {
    title: "Perché entrare a far parte della nostra associazione",
    subtitle:
      "Non serve stravolgere le proprie abitudini né cambiare fornitore: si entra in un circuito virtuoso che premia l'energia condivisa.",
    category: "La CER",
    author: "Redazione Versilia Watt",
    imageUrl: S4,
    pageNumber: 2,
    isFeatured: false,
    content: `Le ragioni per entrare in una comunità energetica sono diverse e non tutte economiche. Proviamo a metterle in ordine.

La prima è il risparmio. Chi produce energia e la condivide partecipa agli incentivi; chi consuma energia condivisa vede una parte del valore tornare in bolletta attraverso le modalità che il regolamento prevede.

La seconda è la stabilità. Le comunità energetiche lavorano su un orizzonte lungo: gli incentivi sono riconosciuti per vent'anni sugli impianti ammessi. In un mercato dell'energia che cambia continuamente, avere una componente locale e prevedibile è un piccolo ma concreto vantaggio.

La terza è il territorio. Ogni chilowattora condiviso è un chilowattora prodotto a Camaiore, con i tetti di Camaiore e le persone di Camaiore. Il valore non se ne va altrove: resta qui.

La quarta è la trasparenza. Come associazione siamo obbligati a rendicontare. Pubblichiamo il bilancio, i dati di produzione e la ripartizione degli incentivi. Chi entra può controllare tutto.

La quinta, la più semplice, è che nessuno parte da solo. Lo sportello energia, le serate informative nelle frazioni, il gazebo del sabato mattina: c'è un luogo fisico dove fare domande e persone che rispondono. Non è poco, in un mondo di call center.`,
  },
  {
    title: "Installare un impianto fotovoltaico: la guida in cinque passi",
    subtitle:
      "Dal sopralluogo alla prima bolletta: cosa aspettarsi, in che ordine, con quali tempi. A cura dello sportello energia.",
    category: "Fotovoltaico",
    author: "Paolo Bertacca",
    imageUrl: S2,
    pageNumber: 3,
    isFeatured: false,
    content: `Installare un impianto fotovoltaico non è complicato, ma ha un ordine preciso. Ecco i cinque passi che consigliamo sempre a chi si rivolge allo sportello.

Primo passo: la bolletta. Prima di parlare di pannelli, guardiamo i consumi annui e la loro distribuzione nelle giornate. Un impianto sovradimensionato produce energia che non si riesce a usare; uno sottodimensionato lascia risparmio sul tavolo.

Secondo passo: il tetto. Esposizione, inclinazione, ombreggiamenti, età della copertura. Se il tetto deve essere rifatto nei prossimi anni, conviene affrontare i due lavori insieme.

Terzo passo: il progetto e le autorizzazioni. Per gli impianti residenziali si procede con la comunicazione al distributore e, dove serve, con il titolo edilizio. Il nostro sportello può indicare la modulistica del Comune.

Quarto passo: l'allaccio e la configurazione. L'installatore consegna l'impianto e richiede l'allaccio; poi si attiva il contratto di immissione in rete.

Quinto passo: l'adesione alla comunità. Con l'impianto in esercizio, si può valutare l'ingresso nella CER, se l'impianto rispetta i requisiti previsti.

Consigliamo sempre almeno due preventivi e di verificare l'iscrizione dell'installatore agli albi professionali. Lo sportello energia non vende impianti e non prende commissioni: il nostro interesse è che il progetto funzioni.`,
  },
  {
    title: "Autoconsumo collettivo: come funziona lo scambio",
    subtitle:
      "Energia condivisa, energia immessa, energia prelevata: tre grandezze diverse che spesso vengono confuse.",
    category: "Fotovoltaico",
    author: "Andrea Tomei",
    imageUrl: S6,
    pageNumber: 3,
    isFeatured: false,
    content: `Nel linguaggio delle comunità energetiche ci sono tre parole che vanno tenute distinte: immessa, prelevata, condivisa. Confonderle è l'errore più comune quando si parla di risparmio.

L'energia immessa è quella che l'impianto produce ma non viene consumata nei locali a cui è collegato: finisce in rete. L'energia prelevata è quella che i soci prendono dalla rete quando i loro consumi superano la produzione locale. L'energia condivisa, infine, è la quantità che viene contemporaneamente immessa e prelevata sulla stessa rete locale: è quella su cui viene calcolato l'incentivo.

Il punto chiave è la parola "contemporaneamente". Se un socio produce alle 13 e un altro consuma alle 20, non c'è condivisione: c'è immissione e prelievo. Per questo i comportamenti contano. Spostare i consumi flessibili — lavatrice, lavastoviglie, ricarica dell'auto, scaldabagno in pompa di calore — nelle ore centrali della giornata aumenta la quota condivisa.

Nella nostra zona, nei mesi estivi la produzione si concentra tra le 10 e le 16. In inverno la finestra si restringe. Per questo lo sportello energia distribuisce un piccolo calendario stagionale dei consumi, con l'indicazione delle ore migliori.

Non è una regola, è una gentilezza verso la comunità: ogni chilowattora spostato è un chilowattora che vale di più per tutti.`,
  },
  {
    title: "La bolletta del sole: quanto si risparmia davvero",
    subtitle:
      "Numeri, non promesse: una simulazione su tre profili di consumo tipici del territorio, dal single alla famiglia con auto elettrica.",
    category: "Risparmio",
    author: "Sara Puccinelli",
    imageUrl: S5,
    pageNumber: 4,
    isFeatured: false,
    content: `Quanto si risparmia davvero con una comunità energetica? Dipende. E chi risponde "moltissimo" o "niente" senza fare due conti non vi sta aiutando.

Abbiamo simulato tre profili tipici del nostro territorio. Il primo è un single in un appartamento a Lido di Camaiore, 1.800 chilowattora l'anno, nessun impianto. Partecipando alla comunità come consumatore, può ricevere una quota degli incentivi sull'energia condivisa: parliamo di alcune decine di euro l'anno, più il valore dell'appartenenza a un progetto che riduce le emissioni locali.

Il secondo è una famiglia di quattro persone in una casa indipendente a Capezzano Pianore, 4.500 chilowattora l'anno, con impianto da 4,5 chilowatt. L'autoconsumo copre circa un terzo dei consumi; il resto viene condiviso. Il risparmio combinato tra autoconsumo e quota incentivi può superare i 500 euro l'anno, a cui si aggiunge il valore dell'energia immessa.

Il terzo è una famiglia con auto elettrica e pompa di calore, 8.000 chilowattora l'anno. Qui il gioco si fa interessante: con una gestione attenta delle ricariche diurne, la quota di autoconsumo può salire oltre il 50 per cento, con un beneficio economico proporzionato.

Sono stime, non garanzie: dipendono dai prezzi dell'energia, dalla configurazione dell'impianto e dalle abitudini. Il consiglio è sempre lo stesso: portaci una bolletta e ti diciamo, numeri alla mano, cosa puoi aspettarti.`,
  },
  {
    title: "Cinque abitudini che tagliano i consumi (senza spendere)",
    subtitle:
      "Non tutto si risolve con un impianto. Piccole scelte quotidiane, misurate dallo sportello energia, valgono fino al 15 per cento.",
    category: "Risparmio",
    author: "Marta Lenzi",
    imageUrl: T3,
    pageNumber: 4,
    isFeatured: false,
    content: `Prima degli impianti, le abitudini. Lo sportello energia ha raccolto per un anno i dati di venti famiglie volontarie di Camaiore: chi ha cambiato cinque comportamenti ha ridotto i consumi tra il 10 e il 15 per cento, senza spendere nulla.

Uno: la temperatura del riscaldamento. Ogni grado in meno vale circa il 7 per cento sul consumo di gas. Diciotto gradi in casa non sono un sacrificio, sono una scelta.

Due: la doccia invece del bagno. Un bagno consuma tre volte l'acqua e l'energia di una doccia. Sembra banale, ma su una famiglia di quattro persone pesa.

Tre: l'illuminazione a LED. Il costo iniziale è ormai minimo e la sostituzione delle vecchie lampadine si ripaga in pochi mesi.

Quattro: gli standby. Le ciabatte con interruttore eliminano i consumi nascosti di decoder, console e caricabatterie. Sono tra i 150 e i 300 chilowattora l'anno in una casa media.

Cinque: l'elettrodomestico giusto al momento giusto. Lavatrice e lavastoviglie a pieno carico, nelle ore centrali della giornata, con programmi eco. Consumano meno e, se c'è una CER, fanno aumentare l'energia condivisa.

Cinque gesti. Nessun cantiere, nessun preventivo. È da qui che parte, secondo noi, la transizione energetica.`,
  },
  {
    title: "Incentivi e detrazioni: cosa resta nel 2026",
    subtitle:
      "Il quadro aggiornato per fotovoltaico, accumuli e comunità energetiche. Le scadenze da segnare in agenda.",
    category: "Risparmio",
    author: "Andrea Tomei",
    imageUrl: S2,
    pageNumber: 4,
    isFeatured: false,
    content: `Il quadro degli incentivi cambia spesso e chi promette certezze decennali non è affidabile. Ecco cosa sappiamo con ragionevole sicurezza per il 2026, con l'avvertenza di verificare sempre le fonti ufficiali.

Per il fotovoltaico residenziale resta operativa la detrazione fiscale sull'installazione degli impianti, con aliquote che dipendono dal tipo di intervento e dalla data di sostenimento della spesa. Gli accumuli sono generalmente ammessi insieme all'impianto.

Per le comunità energetiche, il riferimento è la disciplina del GSE: gli impianti ammessi ricevono una tariffa incentivante sull'energia condivisa per vent'anni, oltre a una valorizzazione dell'energia immessa. Le modalità di accesso ai contributi del PNRR dedicate ai comuni sotto i cinquantamila abitanti hanno tempistiche proprie, e Camaiore rientra tra i territori interessati.

Le scadenze da tenere d'occhio sono tre: la data di entrata in esercizio degli impianti, il termine per la presentazione della domanda al GSE e la scadenza del bando comunale per i tetti pubblici.

Il consiglio dello sportello: non firmare nulla prima di aver verificato la compatibilità tra l'impianto, l'adesione alla CER e le detrazioni. Un impianto perfetto per il proprio tetto può non essere ammissibile agli incentivi se non rispetta i requisiti. Meglio un sopralluogo in più che un errore da correggere.`,
  },
  {
    title: "Camaiore, la mappa dell'energia: i tetti che producono",
    subtitle:
      "Un censimento dal basso: quante installazioni, quanta potenza, in quali frazioni. I primi risultati della nostra ricognizione.",
    category: "Territorio",
    author: "Chiara Del Freo",
    imageUrl: T2,
    pageNumber: 5,
    isFeatured: false,
    content: `Quanti tetti fotovoltaici ci sono a Camaiore? Nessuno lo sapeva con precisione, così abbiamo provato a contarli.

La ricognizione, condotta con immagini satellitari e verifiche sul campo, ha individuato oltre quattrocento installazioni tra abitazioni private, capannoni e edifici pubblici. La maggiore concentrazione è nelle zone residenziali di Capezzano Pianore e del centro, con presenze significative anche al Lido.

La potenza complessiva stimata si aggira intorno ai due megawatt. È una buona base di partenza, ma è distribuita in modo disomogeneo: molti impianti sono piccoli e nessuno, da solo, potrebbe alimentare una comunità.

Ed è esattamente questo il punto. Una comunità energetica non ha bisogno di un grande impianto: ha bisogno di molti impianti piccoli, messi in rete tra loro e collegati a un gruppo di utenze che consumano sul posto.

La mappa è consultabile allo sportello energia e viene aggiornata ogni mese. Chi ha un impianto non ancora censito può segnalarlo: aggiungeremo il suo tetto alla mappa e valuteremo insieme l'adesione alla comunità.

Il prossimo passo è il coinvolgimento delle frazioni collinari, dove i tetti sono più grandi e le utenze meno dense: lì la condivisione può dare i risultati più interessanti.`,
  },
  {
    title: "Dal mare alla collina: le frazioni in rete",
    subtitle:
      "Lido, centro, Capezzano, Montemagno e le colline: come cambia il progetto nelle diverse parti del territorio.",
    category: "Territorio",
    author: "Redazione Versilia Watt",
    imageUrl: T4,
    pageNumber: 5,
    isFeatured: false,
    content: `Camaiore non è un territorio solo. C'è il lungomare del Lido, c'è il centro storico, ci sono le zone artigianali e commerciali di Capezzano, ci sono le colline con le loro frazioni. Una comunità energetica deve tenere conto di questa varietà.

Al Lido di Camaiore prevalgono seconde case e attività turistiche. Qui il consumo esplode d'estate e crolla d'inverno, con una produzione fotovoltaica che segue il sole ma non i flussi turistici. Per questo stiamo lavorando a un accordo con gli albergatori per spostare i consumi flessibili nelle ore centrali.

Nel centro storico i tetti sono piccoli e spesso vincolati. Non tutte le installazioni sono possibili, e il dialogo con la Soprintendenza è parte del nostro lavoro. Dove non si può installare, si può però consumare: le utenze del centro possono aderire come consumatori.

A Capezzano Pianore, con le sue case indipendenti e i capannoni, c'è lo spazio migliore per la produzione. Molti soci produttori arrivano da qui.

Nelle frazioni collinari il tema è un altro: le utenze sono poche e distanti, ma i tetti sono ampi e l'esposizione è ottima. Stiamo studiando un progetto pilota a Montemagno, con il coinvolgimento della Pro Loco e della scuola.

Un solo progetto, molti modi di partecipare: è questa la scommessa.`,
  },
  {
    title: "Il gazebo del sabato mattina in piazza",
    subtitle:
      "Ogni sabato a Camaiore, dalle 9 alle 12, trovi i volontari dell'associazione. Caffè, bollette e domande.",
    category: "Vita locale",
    author: "Sara Puccinelli",
    imageUrl: T1,
    pageNumber: 5,
    isFeatured: false,
    content: `Se preferisci parlare con una persona invece che con un modulo web, il sabato mattina è il tuo momento. Dalle 9 alle 12 siamo in piazza a Camaiore con il gazebo dell'associazione.

Non serve prenotare. Basta portare una bolletta, una foto del tetto o semplicemente una domanda. I volontari dello sportello energia spiegano come funziona la comunità, quali sono i requisiti e quali sono i limiti del progetto. Nessun modulo da firmare il giorno stesso, nessuna vendita.

Al gazebo si raccolgono anche le segnalazioni dei tetti: se hai un impianto e vuoi entrare nella mappa dell'energia, ti facciamo una foto e compiliamo insieme la scheda.

Molti soci sono entrati così: una mattina di sole, un caffè al bar accanto e un quarto d'ora di conversazione. È il modo più semplice che conosciamo per spiegare qualcosa che, a parole, sembra sempre più complicato di quanto sia.

Nelle settimane di pioggia il gazebo si sposta sotto i portici. L'appuntamento resta lo stesso: sabato, dalle 9 alle 12.`,
  },
  {
    title: "Quanta CO₂ evitiamo (e quanto conta)",
    subtitle:
      "La contabilità delle emissioni della nostra comunità: un numero piccolo, misurato, che si somma a quelli di altre cento comunità.",
    category: "Ambiente",
    author: "Andrea Tomei",
    imageUrl: T3,
    pageNumber: 6,
    isFeatured: false,
    content: `Quando si parla di ambiente, i numeri sono spesso grandi e vaghi. Noi proviamo a fare l'opposto: numeri piccoli, precisi e verificabili.

L'energia condivisa dalla nostra comunità nei primi mesi di attività ha evitato l'immissione in atmosfera di alcune tonnellate di anidride carbonica. Per calcolarla usiamo il fattore di emissione del mix elettrico nazionale, che è il parametro ufficiale.

A questa si somma la CO₂ evitata dagli impianti in autoconsumo, che è la parte più consistente. Un impianto domestico da tre chilowatt produce, in questa zona, circa 3.800 chilowattora all'anno: energia che altrimenti sarebbe stata prelevata dalla rete.

Il punto non è il numero in sé. Il punto è che si tratta di emissioni evitate nel nostro comune, non compensate altrove con certificati. Il beneficio è locale e verificabile, e questo cambia la qualità della discussione pubblica.

Rispetto alle emissioni complessive del territorio, è una goccia. Ma le gocce, in una comunità energetica, si contano una per una, e cento comunità fanno un torrente. È il motivo per cui pubblichiamo il dato ogni mese, anche quando è piccolo.`,
  },
  {
    title: "Le comunità energetiche crescono in Toscana",
    subtitle:
      "Dalle colline del Chianti alla costa: quante sono, come funzionano, quali hanno ottenuto la tariffa incentivante.",
    category: "Ambiente",
    author: "Marta Lenzi",
    imageUrl: T4,
    pageNumber: 6,
    isFeatured: false,
    content: `La Toscana è tra le regioni italiane più attive sul fronte delle comunità energetiche. Secondo i dati del GSE, sono decine le configurazioni già ammesse alla tariffa incentivante, con una prevalenza di piccoli comuni rurali.

Il caso più citato è quello delle comunità nate intorno alle scuole e ai municipi, dove l'impianto è pubblico e le utenze sono famiglie in difficoltà economica. In diversi comuni toscani sono state attivate forme di redistribuzione degli incentivi che privilegiano le famiglie fragili, con un regolamento approvato in assemblea.

Sulla costa, le comunità energetiche devono fare i conti con la stagionalità dei consumi turistici. I modelli più interessanti sono quelli che coinvolgono alberghi e stabilimenti, capaci di assorbire grandi quantità di energia nelle ore centrali della giornata.

Per Camaiore, l'esperienza degli altri comuni è utile soprattutto su un punto: la governance. Le comunità che funzionano hanno regole chiare su come si distribuiscono gli incentivi e un'assemblea che si riunisce davvero. Il resto viene dopo.

Il nostro statuto è pubblico e consultabile allo sportello. Chi vuole discuterlo, può farlo: le assemblee sono aperte ai soci e il verbale viene pubblicato.`,
  },
  {
    title: "Scuole e famiglie: il progetto nelle classi",
    subtitle:
      "Tre istituti coinvolti, un laboratorio sui consumi e un concorso di idee. I ragazzi disegnano l'energia di domani.",
    category: "Ambiente",
    author: "Sara Puccinelli",
    imageUrl: S5,
    pageNumber: 6,
    isFeatured: false,
    content: `La transizione energetica si insegna? No. Si pratica. È da questa convinzione che è nato il progetto nelle scuole di Camaiore.

Tre istituti hanno aderito: le classi terze delle medie del capoluogo, una classe del Lido e una di Capezzano. Il percorso prevede un laboratorio sui consumi di casa, con letture reali delle bollette portate dai ragazzi e confronti in classe.

Poi c'è la parte più divertente: un concorso di idee per immaginare la comunità energetica del futuro, con disegni, plastici e piccoli progetti. Le opere saranno esposte in municipio nel mese di maggio.

L'obiettivo non è formare tecnici, ma cittadini consapevoli. Un ragazzo che sa leggere una bolletta, che riconosce la differenza tra potenza e consumo e che sa che l'energia ha un'ora del giorno in cui costa meno, è un cittadino che tra dieci anni prenderà decisioni migliori.

Le famiglie sono coinvolte attraverso una scheda da compilare insieme: un questionario sui consumi domestici che ci aiuterà anche a capire come orientare lo sportello energia. La scuola, insomma, diventa un punto di ascolto sul territorio.`,
  },
  {
    title: "Il Comune aderisce alla CER: la delibera",
    subtitle:
      "Il Consiglio comunale ha approvato l'ingresso dell'ente nella comunità energetica. Le tappe del percorso.",
    category: "Comune",
    author: "Comune di Camaiore",
    imageUrl: T1,
    pageNumber: 7,
    isFeatured: false,
    content: `Il Consiglio comunale di Camaiore ha approvato la delibera di adesione alla comunità energetica rinnovabile, con un voto trasversale. Il Comune parteciperà come socio e metterà a disposizione i tetti degli immobili pubblici compatibili.

Il percorso era iniziato mesi prima con uno studio di fattibilità sugli immobili comunali: palestre, scuole, magazzini e uffici. La verifica ha individuato una prima lista di coperture idonee per caratteristiche strutturali ed espositive.

"Non è una bandiera, è un lavoro tecnico", ha dichiarato l'assessore competente durante la seduta. "Abbiamo scelto di partire dagli edifici pubblici perché il beneficio deve essere collettivo. Le economie generate dagli incentivi saranno vincolate a progetti di contrasto alla povertà energetica."

La delibera prevede anche un impegno di trasparenza: i dati di produzione degli impianti comunali saranno pubblicati ogni mese sul sito dell'ente e su questo gazzettino.

Il prossimo passaggio è la gara per la realizzazione degli impianti sui primi due edifici individuati. I tempi previsti, secondo l'ufficio tecnico, sono di circa sei mesi per la progettazione e dodici per l'esecuzione.`,
  },
  {
    title: "Sportello energia: dove e quando",
    subtitle:
      "Un luogo fisico per le domande. Martedì e giovedì pomeriggio in municipio, sabato mattina in piazza.",
    category: "Comune",
    author: "Redazione Versilia Watt",
    imageUrl: T2,
    pageNumber: 7,
    isFeatured: false,
    content: `Lo sportello energia è il punto di contatto tra l'associazione e i cittadini. Non è un ufficio commerciale: non vende impianti e non prende commissioni.

Gli orari: martedì e giovedì dalle 15 alle 18 nei locali del municipio, con accesso dal cortile interno. Il sabato mattina, dalle 9 alle 12, il gazebo in piazza. Nei mesi estivi lo sportello al Lido è aperto il mercoledì pomeriggio.

Cosa portare: una bolletta recente, la visura catastale dell'immobile se si vuole parlare di installazione, e le foto del tetto se disponibili. Nulla di obbligatorio: si può passare anche solo per informarsi.

Cosa si ottiene: un'analisi preliminare dei consumi, la verifica dei requisiti per l'adesione e un preventivo di massima del beneficio atteso. Se serve un parere tecnico, l'associazione mette in contatto con i propri consulenti volontari.

Cosa non si ottiene: miracoli. Se un impianto non è ammissibile, lo diciamo. Se il risparmio stimato è modesto, lo diciamo. La credibilità dello sportello vale più di un'adesione in più.`,
  },
  {
    title: "Il bando per i tetti pubblici",
    subtitle:
      "Tre immobili comunali, una procedura aperta e una clausola sociale. Come partecipare e cosa prevede il capitolato.",
    category: "Comune",
    author: "Comune di Camaiore",
    imageUrl: S3,
    pageNumber: 7,
    isFeatured: false,
    content: `È stato pubblicato il bando per la realizzazione degli impianti fotovoltaici sui primi tre immobili comunali individuati dallo studio di fattibilità.

Il bando prevede la concessione di superficie per l'installazione e la gestione degli impianti, con una durata coerente con il periodo di incentivazione. La comunità energetica partecipa come soggetto destinatario dell'energia condivisa.

Una clausola sociale riserva una quota degli incentivi a misure di contrasto alla povertà energetica, individuate dal Comune in accordo con i servizi sociali. È la parte del capitolato a cui teniamo di più.

Le offerte saranno valutate con un criterio di qualità che pesa la resa energetica stimata, le garanzie di manutenzione e le misure di coinvolgimento della cittadinanza. Non basta il prezzo più basso.

Le imprese interessate possono consultare la documentazione sul sito del Comune. Per i cittadini, invece, l'appuntamento è con le assemblee pubbliche di presentazione, che si terranno a Camaiore, al Lido e a Capezzano.`,
  },
  {
    title: "Chi può aderire? Le risposte dell'esperto",
    subtitle:
      "Proprietari, affittuari, condomini, botteghe, associazioni: dieci domande ricorrenti allo sportello energia.",
    category: "Domande",
    author: "Paolo Bertacca",
    imageUrl: S6,
    pageNumber: 8,
    isFeatured: false,
    content: `Le domande che riceviamo allo sportello sono sempre le stesse dieci. Ecco le risposte, in forma breve.

Chi può aderire? Possono aderire persone fisiche, imprese, enti e associazioni che abbiano un'utenza elettrica nella zona di riferimento della comunità. Non serve essere proprietari di un impianto.

Serve avere un impianto per entrare? No. Si può entrare come consumatori e ricevere la quota di incentivi prevista dal regolamento.

Un affittuario può aderire? Sì, se ha un'utenza attiva. Per l'installazione serve invece il consenso del proprietario.

I condomini come funzionano? Possono aderire come singole utenze o come amministrazione per le parti comuni. L'installazione sul tetto richiede le delibere assembleari previste.

Quanto costa entrare? La quota sociale annuale è fissata dall'assemblea ed è simbolica. Non ci sono costi obbligatori aggiuntivi.

Devo cambiare fornitore? No. Il rapporto commerciale con il fornitore resta invariato.

Cosa succede se vendo casa? L'adesione è legata all'utenza: si può cedere o revocare secondo il regolamento.

Le imprese possono partecipare? Sì, purché rispettino i requisiti dimensionali previsti per i soci.

Quanto tempo serve per aderire? La pratica richiede in genere da due a sei mesi, a seconda della configurazione.

Posso vedere i dati? Sì. Pubblichiamo produzione, condivisione e ripartizione degli incentivi ogni mese.`,
  },
  {
    title: "Quanto costa entrare (e cosa prevede il regolamento)",
    subtitle:
      "Quota sociale, ripartizione degli incentivi e diritti dei soci: il regolamento spiegato punto per punto.",
    category: "Domande",
    author: "Chiara Del Freo",
    imageUrl: T1,
    pageNumber: 8,
    isFeatured: false,
    content: `Il regolamento della comunità energetica è il documento che stabilisce chi fa cosa e come si distribuiscono gli incentivi. Lo abbiamo scritto pensando a chi non ha tempo di leggere venti pagine di statuto.

Prima di tutto la quota. L'adesione prevede una quota sociale annuale, stabilita dall'assemblea, che copre le spese di gestione. Non ci sono costi obbligatori legati agli impianti: chi vuole installarne uno si rivolge al mercato, con i propri preventivi.

Poi la ripartizione degli incentivi. Il GSE riconosce alla comunità un importo sull'energia condivisa. Il regolamento stabilisce che una parte sia destinata alla gestione e alle spese tecniche, una parte ai soci produttori e una parte ai soci consumatori. Una quota è inoltre vincolata a progetti sociali, come prevede l'accordo con il Comune.

I diritti dei soci sono elementari: partecipare all'assemblea, votare il bilancio, consultare i dati e recedere. Il recesso non comporta penali, ma richiede preavviso.

I doveri sono altrettanto semplici: pagare la quota, rispettare le regole di accesso e non usare l'associazione per attività commerciali personali.

Tutto il testo è depositato allo sportello energia e consultabile online. Chi vuole proporre modifiche può farlo in assemblea: il procedimento è previsto dallo statuto e non è una formalità.`,
  },
  {
    title: "Il bollettino del sole: i numeri del mese",
    subtitle:
      "Produzione, condivisione, CO₂ evitata e risparmio stimato. I dati aggiornati della nostra comunità.",
    category: "Ambiente",
    author: "Redazione Versilia Watt",
    imageUrl: T4,
    pageNumber: 12,
    isFeatured: false,
    content: `Ogni mese pubblichiamo il bollettino del sole: i numeri della comunità energetica di Camaiore, senza arrotondamenti generosi.

Produzione degli impianti della comunità: in crescita costante nel periodo primaverile, con un picco nelle ore centrali della giornata. L'energia condivisa rappresenta circa un terzo dell'energia immessa, un dato in linea con le aspettative per una comunità di recente costituzione.

Autoconsumo: la quota più alta si registra tra le utenze con impianti domestici e consumi diurni. Le famiglie che hanno spostato lavatrice e lavastoviglie nelle ore centrali mostrano risultati sensibilmente migliori.

Emissioni evitate: il dato viene calcolato con il fattore di emissione del mix elettrico nazionale e aggiornato ogni mese.

Risparmio stimato: la cifra comprende la valorizzazione dell'energia condivisa e la quota di autoconsumo, secondo i prezzi correnti, e non è una garanzia per il futuro.

I dati completi, impianto per impianto, sono disponibili allo sportello energia e sul sito dell'associazione. Chi vuole verificare i calcoli è il benvenuto: è esattamente il tipo di controllo che rende una comunità credibile.`,
  },
  {
    title: "L'esperto risponde: dubbi sul fotovoltaico",
    subtitle:
      "Manutenzione, ombre, batterie, grandine e detrazioni: le risposte tecniche alle domande più frequenti.",
    category: "Domande",
    author: "Paolo Bertacca",
    imageUrl: S4,
    pageNumber: 12,
    isFeatured: false,
    content: `Quanta manutenzione richiede un impianto fotovoltaico? Poca, ma non zero. La pulizia dei moduli va fatta quando si accumula sporco, e il controllo dell'inverter è consigliato ogni anno.

Le ombre sono un problema? Sì, e spesso sottovalutato. Un camino o un albero possono ridurre la produzione di una stringa in modo significativo se il progetto non ne tiene conto. Il sopralluogo serve anche a questo.

Meglio con o senza batteria? Dipende dal profilo di consumo. La batteria aumenta l'autoconsumo ma ha un costo che non sempre si ripaga. Per chi è fuori casa durante il giorno e consuma la sera, può avere senso; per chi consuma molto di giorno, spesso no.

La grandine può rompere i pannelli? I moduli sono testati per resistere a impatti significativi. Eventi eccezionali possono danneggiarli, ed è per questo che l'impianto va assicurato.

Serve rifare il tetto prima? Se la copertura ha più di vent'anni, è la prima domanda da porsi. Smontare e rimontare un impianto costa.

Le detrazioni valgono anche per l'accumulo? In genere sì, se installato insieme all'impianto e nel rispetto dei requisiti. Verificare sempre con il proprio consulente fiscale.

Chi produce più di quanto consuma può vendere? L'energia immessa viene valorizzata secondo le modalità del GSE; nella comunità, la parte condivisa genera l'incentivo.`,
  },
  {
    title: "Entra con noi: i contatti dell'associazione",
    subtitle:
      "Versilia Watt — Comunità Ecologica di Camaiore. Come iscriversi, dove trovarci, a chi scrivere.",
    category: "Vita locale",
    author: "Redazione Versilia Watt",
    imageUrl: ILL,
    pageNumber: 13,
    isFeatured: false,
    content: `Versilia Watt è la comunità ecologica di Camaiore. Un'associazione senza scopo di lucro, fatta di cittadini che producono e condividono energia rinnovabile.

Dove trovarci. Sportello energia: municipio di Camaiore, martedì e giovedì dalle 15 alle 18. Gazebo in piazza: sabato mattina dalle 9 alle 12. Sportello estivo al Lido: mercoledì pomeriggio.

Come iscriversi. Si scarica il modulo dal sito, si compila e si consegna allo sportello allegando una bolletta recente e un documento. La quota associativa annuale è stabilita dall'assemblea.

A chi scrivere. Per informazioni generali: info@versiliawatt.it. Per l'adesione: soci@versiliawatt.it. Per la stampa e il gazzettino: redazione@versiliawatt.it.

Telefono. Il numero dello sportello è attivo negli orari di apertura; in alternativa si può lasciare un messaggio e venire richiamati.

Cosa facciamo. Informazione, sportello, mappatura dei tetti, progetti con le scuole, accordi con le imprese e con il Comune. Non vendiamo impianti e non promettiamo risparmi certi: mettiamo insieme le persone e i dati.

Prudici, condividi, risparmia. Se ti riconosci in queste tre parole, entra con noi.`,
  },
];


const drafts = [
  {
    title: "Bozza: la serata informativa di Montemagno",
    subtitle:
      "Appunti per l'articolo sull'incontro pubblico del 14 maggio: relatori da confermare.",
    category: "Vita locale",
    author: "Sara Puccinelli",
    imageUrl: T1,
    pageNumber: 5,
    isFeatured: false,
    status: "draft",
    content: `Appunti sparsi da riordinare prima di pubblicare.

Data da confermare con la Pro Loco. Interventi previsti: un tecnico del GSE, il referente dell'associazione, un socio produttore della frazione.

Idea per il titolo: "Montemagno, il sole arriva in collina".

Da chiedere: quante famiglie hanno già dato disponibilità, se la scuola può ospitare l'incontro, se serve un gazebo di riserva.

Le domande raccolte nei primi incontri: costi, tempi, manutenzione, cosa succede se si vende casa.`,
  },
  {
    title: "Bozza: intervista al presidente della CER",
    subtitle:
      "Traccia dell'intervista: le origini dell'associazione, i primi numeri, le difficoltà burocratiche.",
    category: "La CER",
    author: "Marta Lenzi",
    imageUrl: S3,
    pageNumber: 2,
    isFeatured: false,
    status: "draft",
    content: `Scaletta da sviluppare.

Origini: come è nata l'idea, chi erano le prime persone coinvolte, quanto tempo è servito.

Numeri: impianti censiti, soci, energia condivisa nei primi mesi.

Difficoltà: la burocrazia con il GSE, i tempi delle pratiche, la diffidenza iniziale.

Futuro: i tetti pubblici, il progetto nelle scuole, la collaborazione con gli alberghi del Lido.

Frase da verificare con l'ufficio stampa prima di andare in stampa.`,
  },
];

async function main() {
  await pool.query("DELETE FROM comments");
  await pool.query("DELETE FROM articles");
  for (const a of articles) {
    await pool.query(
      `INSERT INTO articles (title, subtitle, content, category, author, image_url, page_number, is_featured, status, views)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`,
      [
        a.title,
        a.subtitle,
        a.content,
        a.category,
        a.author,
        a.imageUrl,
        a.pageNumber,
        a.isFeatured,
        a.status || "published",
        Math.floor(Math.random() * 900) + 120,
      ]
    );
  }
  for (const a of drafts) {
    await pool.query(
      `INSERT INTO articles (title, subtitle, content, category, author, image_url, page_number, is_featured, status, views)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,0)`,
      [
        a.title,
        a.subtitle,
        a.content,
        a.category,
        a.author,
        a.imageUrl,
        a.pageNumber,
        a.isFeatured,
        "draft",
      ]
    );
  }
  await insertExtraPages(pool);
  console.log(`Seeded ${articles.length} articles + ${drafts.length} drafts + pagine extra`);
  await pool.end();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
