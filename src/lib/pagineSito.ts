// Contenuti e collegamenti delle pagine del sito. File puro: importabile
// sia dai componenti client (copertina) sia dalle pagine server.

export type SitoLink = { slug: string; label: string };

export const SITE_LINKS: SitoLink[] = [
  { slug: "chi-siamo", label: "Chi siamo" },
  { slug: "fotovoltaico", label: "Fotovoltaico" },
  { slug: "attivita", label: "Attività" },
  { slug: "riunioni", label: "Riunioni" },
  { slug: "burocrazia", label: "Burocrazia" },
  { slug: "partner", label: "Partner" },
  { slug: "contattaci", label: "Contattaci" },
  { slug: "iscriviti", label: "Iscriviti" },
];

export type SitoSection = { h: string; p: string[] };
export type SitoFoto = { src: string; alt: string; caption: string };
export type SitoPagina = {
  slug: string;
  label: string;
  title: string;
  kicker: string;
  intro: string;
  sections: SitoSection[];
  bullets?: { title: string; text: string }[];
  closing?: string;
  /** Foto di apertura (grande, in cima all'articolo). */
  hero?: SitoFoto;
  /** Galleria fotografica sotto il testo. */
  gallery?: SitoFoto[];
  /** Elenco puntato semplice, es. i soci fondatori. */
  elenco?: { titolo: string; voci: string[] };
  /** Riquadro con le indicazioni operative (es. come aderire). */
  riquadro?: { titolo: string; testo: string; email?: string; emailLabel?: string };
  /** Citazione in evidenza. */
  citazione?: { testo: string; autore: string; ruolo: string };
  /** Documento scaricabile o collegato, con immagine cliccabile. */
  documento?: {
    titolo: string;
    testo: string;
    immagine: string;
    etichetta: string;
    url: string;
    nota?: string;
  };
  /** Nota di fonte, in coda all'articolo. */
  fonte?: { testo: string; etichetta: string; url: string };
};

const NASCITA_CER: SitoPagina = {
  slug: "nasce-la-cer",
  label: "Nasce la CER",
  kicker: "Comune di Camaiore · 7 novembre 2025 · ultimo aggiornamento 13 novembre 2025",
  title: "Nasce ufficialmente la Comunità Energetica Rinnovabile di Camaiore",
  intro:
    "Sottoscritto l'atto dai soci fondatori. Rimangono aperte le adesioni (gratuite) a questo strumento che garantirà ai membri risparmi e vantaggi: già 50 le domande protocollate.",
  sections: [
    {
      h: "L'atto di fondazione",
      p: [
        "È ufficialmente nata la Comunità Energetica Rinnovabile di Camaiore. Negli scorsi giorni, in Municipio, è stato formalmente sottoscritto l'atto di fondazione ufficiale della CER Camaiore: uno strumento che rivoluzionerà la gestione e il consumo dell'energia elettrica sul territorio comunale, con vantaggi per tutti i membri.",
        "I soci fondatori della CER sono il Sindaco, la Pluriservizi Camaiore SpA, la Misericordia di Capezzano Pianore, l'Associazione Balneari Lido di Camaiore, l'Associazione Albergatori Lido di Camaiore e una rappresentanza di privati cittadini.",
        "Insieme all'atto di fondazione, è stato nominato il Consiglio Direttivo che guiderà le attività della CER Camaiore. Il Presidente sarà Nicola Raffaelli, suo vice Paolo Pardini: due cittadini esperti in materia che sapranno dare un contributo notevole all'iniziativa.",
        "Da adesso, è quindi possibile chiedere il modulo di adesione (che rimane ovviamente gratuita) all'Associazione. L'adesione permetterà fin da subito ai membri (sia cittadini che imprese) di partecipare ai bandi e ai canali di finanziamento attualmente aperti, dedicati appunto ai membri delle CER.",
      ],
    },
    {
      h: "Le dichiarazioni dell'Assessora all'Ambiente",
      p: [
        "«La comunità energetiche sono uno strumento innovativo che sta prendendo sempre più piede in tutta Europa: il Comune di Camaiore vuole investire su questo nuovo metodo che mette insieme sostenibilità, comunità e risparmio, il tutto in maniera totalmente gratuita — commenta l'Assessora all'Ambiente Sara Pescaglini —. Infatti, partecipare e aderire a questa nuova progettualità condivisa non comporta né costi né rischi, né tanto meno impegni vincolanti. Anzi, si possono ricevere solo benefici. Contiamo di ricevere numerose richieste di adesione: per adesso siamo ad oltre 50 ed è già un grande risultato. Ringrazio di cuore il Presidente e il VicePresidente per essersi messi a disposizione della comunità, in modo totalmente gratuito, in questo nuovo percorso per tutti noi».",
      ],
    },
    {
      h: "Per richiedere l'adesione alla CER Camaiore",
      p: [
        "È necessario inviare una mail a cercamaiore@gmail.com, richiedendo la modulistica necessaria.",
      ],
    },
  ],
  hero: {
    src: "/images/cer-camaiore-riunione-1.jpg",
    alt: "La riunione dei soci fondatori della CER Camaiore nella sala del Municipio",
    caption:
      "La sottoscrizione dell'atto di fondazione nella sala del Municipio di Camaiore (foto Comune di Camaiore).",
  },
  riquadro: {
    titolo: "Richiedi la modulistica",
    testo:
      "L'adesione è gratuita e non comporta costi, rischi né impegni vincolanti. Scrivi all'Associazione per ricevere il modulo:",
    email: "cercamaiore@gmail.com",
    emailLabel: "Invia la richiesta",
  },
  gallery: [
    {
      src: "/images/cer-camaiore-riunione-2.jpg",
      alt: "Il Consiglio Direttivo della CER Camaiore con i soci fondatori",
      caption:
        "Il Consiglio Direttivo della CER Camaiore: presidente Nicola Raffaelli, vice Paolo Pardini.",
    },
    {
      src: "/images/cer-camaiore-logo.jpg",
      alt: "Logo della CER Camaiore: Comunità Energetica Rinnovabile",
      caption: "Il marchio della Comunità Energetica Rinnovabile di Camaiore.",
    },
  ],
  fonte: {
    testo:
      "Contenuto ripreso integralmente dal portale del Comune di Camaiore (novità del 7 novembre 2025, ultimo aggiornamento 13 novembre 2025).",
    etichetta: "Leggi il comunicato originale sul sito del Comune",
    url: "https://comune.camaiore.lu.it/novita/nasce-ufficialmente-la-comunita-energetica-rinnovabile-di-camaiore/",
  },
};

const FOTOVOLTAICO: SitoPagina = {
  slug: "fotovoltaico",
  label: "Fotovoltaico",
  kicker: "Guida pratica · a cura della redazione",
  title: "Fotovoltaico: vantaggi concreti, nuovi materiali e guida pratica alla scelta",
  intro:
    "Negli ultimi anni il settore del fotovoltaico ha vissuto una vera rivoluzione tecnologica. Installare un impianto solare oggi non significa più soltanto fare una scelta ecologica, ma compiere un investimento altamente redditizio, supportato da tecnologie sempre più efficienti e integrate nell'architettura domestica. In questa guida scopriamo i benefici reali, le innovazioni nei materiali e i criteri fondamentali per scegliere l'impianto giusto.",
  hero: {
    src: "https://images.pexels.com/photos/12243093/pexels-photo-12243093.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Pannelli fotovoltaici sul tetto di una casa indipendente",
    caption:
      "Un impianto residenziale su tetto a falde: la configurazione più diffusa nelle nostre zone.",
  },
  sections: [
    {
      h: "1. I vantaggi concreti: perché conviene oggi",
      p: [
        "Passare al solare porta benefici tangibili fin dal primo giorno di attivazione:",
        "Taglio immediato della bolletta: Produrre energia in autonomia riduce drasticamente il prelievo dalla rete elettrica. Abbinando un sistema di accumulo (batterie), è possibile raggiungere un'indipendenza energetica fino al 70-80%.",
        "Guadagno dall'energia non consumata: L'energia prodotta in eccesso e immessa in rete viene valorizzata economicamente (tramite il Ritiro Dedicato del GSE) oppure può essere condivisa all'interno di una Comunità Energetica Rinnovabile (CER), generando ulteriori incentivi ventennali.",
        "Aumento del valore dell'immobile: Una casa dotata di impianto fotovoltaico migliora la propria classe energetica, risultando più appetibile sul mercato immobiliare e più facile da vendere o affittare.",
        "Detrazioni fiscali e incentivi: L'installazione rientra nelle agevolazioni previste per la riqualificazione energetica e la ristrutturazione edilizia, permettendo di recuperare una parte significativa della spesa iniziale in pochi anni.",
      ],
    },
    {
      h: "2. I nuovi materiali e le tecnologie di ultima generazione",
      p: [
        "La ricerca scientifica ha superato i limiti del silicio tradizionale, introducendo materiali più performanti, flessibili ed esteticamente gradevoli:",
        "Celle TOPCon e HJT (Eterogiunzione): Sono l'evoluzione del silicio monocristallino. Offrono rendimenti superiori al 22-24%, soffrono meno il caldo estivo (mantenendo alta la produzione anche ad agosto) e catturano meglio la luce diffusa nelle giornate nuvolose.",
        "Pannelli Bifacciali: Grazie a un doppio strato di vetro trasparente, assorbono la luce solare sia dalla parte superiore sia da quella inferiore (sfruttando il riflesso del tetto o del pavimento), aumentando la resa complessiva fino al 10-15%.",
        "Perovskite e celle Tandem: Rappresentano la frontiera più avanzata. La perovskite è un materiale leggero, economico e altamente sensibile a diverse lunghezze d'onda della luce. Combinata con il silicio (celle tandem), permette di superare la soglia record del 30% di efficienza.",
        "Fotovoltaico architettonico (BIPV) e tegole solari: Per chi vive in centri storici o ha vincoli paesaggistici, esistono oggi tegole in terracotta o ardesia con celle integrate invisibili e pannelli colorati che si fondono perfettamente con il tetto.",
        "Pellicole fotovoltaiche flessibili (OPV): Pannelli ultrasottili e leggerissimi, ideali per superfici curve, pensiline, camper o tetti che non possono sopportare il peso delle strutture tradizionali.",
      ],
    },
    {
      h: "3. Consigli pratici su cosa scegliere",
      p: [
        "Per evitare errori e massimizzare il ritorno sull'investimento, ecco gli aspetti chiave da valutare prima dell'acquisto:",
        "Dimensiona l'impianto sui tuoi consumi reali: Non puntare solo alla potenza massima. Analizza le tue bollette dell'ultimo anno (consumo annuo in kWh) e considera eventuali acquisti futuri, come una pompa di calore o un'auto elettrica. Per una famiglia media italiana, una potenza tra 4,5 kW e 6 kW è spesso la scelta più equilibrata.",
        "Valuta attentamente le batterie di accumulo: Se passi gran parte della giornata fuori casa e consumi elettricità soprattutto la sera, la batteria è indispensabile. Preferisci la tecnologia Litio-Ferro-Fosfato (LFP): è più sicura, non contiene cobalto e garantisce oltre 6.000 cicli di carica (più di 15 anni di vita utile).",
        "Scegli l'inverter giusto e gli ottimizzatori: L'inverter è il cuore dell'impianto. Se il tuo tetto ha comignoli, alberi o abbaini che creano ombre durante il giorno, chiedi all'installatore di inserire gli ottimizzatori di potenza: evitano che l'ombra su un singolo pannello rallenti la produzione di tutta la stringa.",
        "Controlla le garanzie (non solo sul prodotto): Verifica che ci siano due garanzie distinte: quella sul prodotto (almeno 12-15 anni contro difetti di fabbricazione) e quella sulla resa lineare (che assicura che dopo 25-30 anni il pannello produca ancora almeno l'85-87% della potenza originale).",
        "Affidati a installatori certificati: Un ottimo pannello montato male rende poco e può causare infiltrazioni. Richiedi sempre un sopralluogo tecnico (non solo un preventivo online) e verifica che l'azienda gestisca anche le pratiche burocratiche di allaccio con il distributore di rete e il GSE.",
      ],
    },
  ],
  gallery: [
    {
      src: "https://images.pexels.com/photos/16427010/pexels-photo-16427010.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      alt: "Pannelli fotovoltaici integrati su coperture residenziali",
      caption: "Integrazione architettonica: il fotovoltaico sui tetti delle abitazioni.",
    },
    {
      src: "https://images.pexels.com/photos/8457868/pexels-photo-8457868.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      alt: "Vista dall'alto di tetti con pannelli solari",
      caption: "Una vista dall'alto: la mappatura dei tetti che possono produrre energia.",
    },
  ],
};

export const SITO_PAGES: SitoPagina[] = [
  NASCITA_CER,
  FOTOVOLTAICO,
  {
    slug: "chi-siamo",
    label: "Chi siamo",
    kicker: "La comunità",
    title: "Siamo la Comunità Ecologica di Camaiore",
    intro:
      "Un gruppo di persone con la voglia di produrre e condividere la propria energia rinnovabile. Siamo un'associazione senza scopo di lucro e ci rivolgiamo a chi produce energia sul territorio e a chi la consuma.",
    sections: [
      {
        h: "Da dove nasce Versilia Watt",
        p: [
          "Versilia Watt nasce dall'incontro tra alcuni proprietari di impianti fotovoltaici, una bottega del centro e un gruppo di famiglie che voleva capire come spendere meno in bolletta. La domanda era semplice: perché l'energia prodotta sui nostri tetti non può essere usata da chi abita a duecento metri?",
          "Da quella domanda è nata l'associazione. Non un'azienda, non un consorzio commerciale: un'associazione di persone che mette insieme tetti, consumi e competenze.",
        ],
      },
      {
        h: "Cosa ci muove",
        p: [
          "Non abbiamo scopo di lucro, ma la voglia di risparmiare e di sfruttare al meglio le nostre risorse. Crediamo che la transizione energetica non si faccia con gli annunci, ma con i conti, i progetti e le assemblee.",
          "Prudici, condividi, risparmia: sono le tre parole che ci guidano dal primo giorno. Prudenti perché non promettiamo miracoli. Condividi perché nessuno si salva da solo. Risparmia perché ogni chilowattora condiviso è un chilowattora che non paghiamo.",
        ],
      },
      {
        h: "Come siamo organizzati",
        p: [
          "L'assemblea dei soci elegge un consiglio direttivo di sette persone e un collegio dei revisori. Le decisioni su statuto, regolamento e ripartizione degli incentivi passano dall'assemblea, con verbale pubblicato.",
          "Lo sportello energia è il nostro punto di contatto: nessuno vende impianti, nessuno prende commissioni. Chi risponde è un volontario formato, e quando serve un parere tecnico ci appoggiamo a professionisti iscritti agli albi.",
        ],
      },
    ],
    closing: "Vuoi conoscerci di persona? Il sabato mattina siamo in piazza a Camaiore, dalle 9 alle 12.",
  },
  {
    slug: "attivita",
    label: "Attività",
    kicker: "Cosa facciamo",
    title: "Le attività della comunità, mese per mese",
    intro:
      "Sportello, mappatura dei tetti, progetti nelle scuole, accordi con le imprese e con il Comune. Ecco cosa facciamo concretamente, senza gergo burocratico.",
    bullets: [
      {
        title: "Sportello energia",
        text: "Martedì e giovedì 15–18 in municipio, sabato 9–12 in piazza. Analisi della bolletta, verifica dei requisiti, simulazione del beneficio atteso.",
      },
      {
        title: "Mappatura dei tetti",
        text: "Censimento dal basso degli impianti del territorio con immagini satellitari e verifiche sul campo. La mappa è pubblica e aggiornata ogni mese.",
      },
      {
        title: "Scuole e famiglie",
        text: "Laboratori sui consumi in tre istituti, concorso di idee e una scheda da compilare a casa insieme ai genitori.",
      },
      {
        title: "Imprese e alberghi",
        text: "Accordi per spostare i consumi flessibili nelle ore centrali della giornata e aumentare così l'energia condivisa.",
      },
      {
        title: "Assemblee e serate informative",
        text: "Incontri nelle frazioni (Lido, Capezzano, Montemagno) con tecnici e soci. Le domande raccolte diventano articoli del gazzettino.",
      },
      {
        title: "La nascita della CER",
        text: "Atto di fondazione, soci fondatori e Consiglio Direttivo: il comunicato del Comune di Camaiore del 7 novembre 2025.",
      },
      {
        title: "Il gazzettino",
        text: "Versilia Watt, il bollettino che stai sfogliando: dati, articoli e rendiconto pubblicati ogni mese.",
      },
    ],
    sections: [
      {
        h: "I prossimi passi",
        p: [
          "Entro l'anno vogliamo completare l'adesione delle prime trenta utenze e attivare gli impianti sui due edifici comunali individuati dal bando. In parallelo lavoriamo al progetto pilota di Montemagno, con la Pro Loco e la scuola.",
          "Ogni attività ha un referente e una scheda pubblica con tempi, costi e risultati. Se qualcosa non funziona, lo scriviamo sul gazzettino.",
        ],
      },
    ],
    closing: "Hai un'idea o una competenza da mettere a disposizione? Scrivici: info@versiliawatt.it.",
  },
  {
    slug: "riunioni",
    label: "Riunioni",
    kicker: "Agenda",
    title: "Riunioni, assemblee e incontri pubblici",
    intro:
      "Le riunioni della comunità sono aperte ai soci e, quando indicato, alla cittadinanza. Ecco il calendario e le regole di partecipazione.",
    bullets: [
      {
        title: "Assemblea ordinaria dei soci",
        text: "Ultimo giovedì del mese, ore 18:30, sala consiliare del Municipio. Ordine del giorno e verbale pubblicati sette giorni prima.",
      },
      {
        title: "Consiglio direttivo",
        text: "Primo martedì del mese, ore 18. Sedute aperte ai soci come osservatori; le delibere sono pubblicate entro tre giorni.",
      },
      {
        title: "Serata informativa nelle frazioni",
        text: "Un incontro al mese, a rotazione tra Lido, Capezzano, centro e collina. Ingresso libero, senza prenotazione.",
      },
      {
        title: "Sportello energia",
        text: "Non è una riunione, ma è il nostro modo di stare a disposizione: martedì e giovedì 15–18, sabato mattina in piazza.",
      },
    ],
    sections: [
      {
        h: "Come si partecipa",
        p: [
          "Per le assemblee basta essere soci in regola con la quota. Chi non è socio può assistere alle serate informative e alle sedute indicate come aperte.",
          "Le domande si possono inviare prima per email: le raccogliamo, le ordiniamo per tema e le mettiamo all'ordine del giorno. Nessuna domanda resta senza risposta scritta.",
        ],
      },
      {
        h: "Ordine del giorno tipo",
        p: [
          "Approvazione del verbale precedente, stato di avanzamento degli impianti, dati di condivisione del mese, ripartizione degli incentivi, pratiche sociali, varie ed eventuali.",
        ],
      },
    ],
    closing: "Le date aggiornate sono affisse allo sportello e pubblicate sul gazzettino, pagina 11.",
  },
  {
    slug: "burocrazia",
    label: "Burocrazia",
    kicker: "Documenti",
    title: "Burocrazia: moduli, regolamento e scadenze",
    intro:
      "La parte noiosa ma indispensabile. Qui trovi cosa serve per aderire, quali documenti firmare e quali scadenze rispettare. Se un passaggio non è chiaro, lo sportello lo spiega in dieci minuti.",
    bullets: [
      {
        title: "Modulo di adesione",
        text: "Dati del socio, codice fiscale, dati dell'utenza elettrica e POD. Si consegna allo sportello con documento e ultima bolletta.",
      },
      {
        title: "Regolamento",
        text: "Stabilisce quote, ripartizione degli incentivi, diritti e doveri dei soci. Modificabile solo in assemblea con maggioranza qualificata.",
      },
      {
        title: "Requisiti dell'impianto",
        text: "Potenza contenuta, entrata in esercizio con le modalità previste e connessione alla cabina primaria di riferimento. Verifichiamo noi la compatibilità.",
      },
      {
        title: "Tempi",
        text: "Dall'adesione all'attivazione servono in genere da due a sei mesi, in funzione della configurazione e delle pratiche al GSE.",
      },
    ],
    sections: [
      {
        h: "Le parole da conoscere",
        p: [
          "POD: il codice che identifica il punto di prelievo della tua utenza. GSE: il Gestore dei Servizi Energetici, che calcola e riconosce gli incentivi. Cabina primaria: la cabina di trasformazione alla quale devono fare riferimento impianti e utenze della comunità.",
          "Non serve cambiare fornitore né installare contatori aggiuntivi: i dati di misura arrivano già dai contatori esistenti.",
        ],
      },
      {
        h: "Trasparenza",
        p: [
          "Bilancio, verbali e dati di produzione sono depositati allo sportello e consultabili dai soci. Ogni anno pubblichiamo un rendiconto con la ripartizione degli incentivi, voce per voce.",
          "Se un progetto non parte, spieghiamo perché: la credibilità dello sportello vale più di un'adesione in più.",
        ],
      },
    ],
    documento: {
      titolo: "Statuto dell'associazione",
      testo:
        "La carta costitutiva della Comunità Ecologica di Camaiore: finalità, soci, organi, assemblea, ripartizione degli incentivi e regole di funzionamento.",
      immagine: "/images/statuto-cer.svg",
      etichetta: "Apri lo Statuto",
      url: "/statuto",
      nota: "Documento ufficiale · consultabile online",
    },
    closing: "Serve un modulo? Scrivi a info@versiliawatt.it e te lo inviamo in formato compilabile.",
  },
  {
    slug: "partner",
    label: "Partner",
    kicker: "Rete",
    title: "I partner della comunità",
    intro:
      "Nessuna comunità energetica cresce da sola. Collaboriamo con istituzioni, scuole, imprese e associazioni del territorio, con accordi scritti e pubblici.",
    bullets: [
      {
        title: "Comune di Camaiore",
        text: "Adesione formale alla comunità, messa a disposizione dei tetti pubblici e clausola sociale sugli incentivi per contrastare la povertà energetica.",
      },
      {
        title: "Scuole del territorio",
        text: "Tre istituti coinvolti nei laboratori sui consumi e nel concorso di idee. Le opere saranno esposte in municipio.",
      },
      {
        title: "Imprese e alberghi",
        text: "Accordi per la gestione dei carichi nelle ore centrali della giornata e per l'installazione su coperture commerciali.",
      },
      {
        title: "Pro Loco e associazioni",
        text: "Le frazioni collinari, a partire da Montemagno, con il progetto pilota sui tetti e sulla scuola.",
      },
      {
        title: "Professionisti",
        text: "Installatori iscritti agli albi, consulenti fiscali e tecnici volontari che affiancano lo sportello senza commissioni.",
      },
      {
        title: "Reti nazionali",
        text: "Partecipiamo ai tavoli delle comunità energetiche toscane per confrontare modelli di governance e regolamenti.",
      },
    ],
    sections: [
      {
        h: "Come diventare partner",
        p: [
          "Scrivici indicando chi sei, cosa puoi mettere a disposizione e con quali tempi. Valutiamo ogni proposta in consiglio direttivo e rispondiamo entro trenta giorni.",
          "Non chiediamo esclusive e non accettiamo sponsorizzazioni che condizionino i contenuti del gazzettino.",
        ],
      },
    ],
    closing: "Proposte a partner@versiliawatt.it.",
  },
  {
    slug: "contattaci",
    label: "Contattaci",
    kicker: "Contatti",
    title: "Dove trovarci e a chi scrivere",
    intro:
      "Preferisci parlare con una persona? Va benissimo: lo sportello energia è aperto tre giorni alla settimana e non serve prenotare.",
    bullets: [
      { title: "Sportello energia", text: "Municipio di Camaiore, cortile interno. Martedì e giovedì, 15–18." },
      { title: "Gazebo in piazza", text: "Sabato mattina, 9–12, piazza a Camaiore. Con la pioggia, sotto i portici." },
      { title: "Sportello estivo al Lido", text: "Mercoledì pomeriggio, nei mesi di luglio e agosto." },
      { title: "Email", text: "info@versiliawatt.it (generale) · soci@versiliawatt.it (adesioni) · redazione@versiliawatt.it (gazzettino)." },
      { title: "Telefono", text: "Attivo negli orari di sportello. Fuori orario puoi lasciare un messaggio: veniamo richiamati." },
      { title: "Cosa portare", text: "Una bolletta recente e, se vuoi parlare di installazione, le foto del tetto. Nulla di obbligatorio." },
    ],
    sections: [
      {
        h: "Prima di scrivere",
        p: [
          "Molte domande trovano risposta nelle pagine Burocrazia e Domande del gazzettino. Se invece riguarda la tua bolletta o il tuo tetto, serve una conversazione: passa allo sportello e portala con te.",
        ],
      },
    ],
    closing: "Rispondiamo a tutte le email entro cinque giorni lavorativi.",
  },
];

export function getSitoPage(slug: string): SitoPagina | undefined {
  return SITO_PAGES.find((p) => p.slug === slug);
}
