-- VERSILIA WATT — tabelle e contenuti per un database nuovo (Neon, Supabase, Railway)
-- Incolla tutto nell'editor SQL del database e premi Run.

DROP TABLE IF EXISTS comments CASCADE;
DROP TABLE IF EXISTS articles CASCADE;
DROP TABLE IF EXISTS members CASCADE;

--
-- PostgreSQL database dump
--


-- Dumped from database version 15.19 (Debian 15.19-0+deb12u1)
-- Dumped by pg_dump version 15.19 (Debian 15.19-0+deb12u1)




--
-- Name: articles; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE articles (
    id integer NOT NULL,
    title text NOT NULL,
    subtitle text DEFAULT ''::text,
    content text NOT NULL,
    category text NOT NULL,
    author text DEFAULT 'Redazione'::text NOT NULL,
    image_url text DEFAULT ''::text,
    page_number integer DEFAULT 1 NOT NULL,
    is_featured boolean DEFAULT false NOT NULL,
    views integer DEFAULT 0 NOT NULL,
    published_at timestamp without time zone DEFAULT now() NOT NULL,
    created_at timestamp without time zone DEFAULT now() NOT NULL,
    status text DEFAULT 'published'::text NOT NULL
);


--
-- Name: articles_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE articles_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: articles_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE articles_id_seq OWNED BY articles.id;


--
-- Name: comments; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE comments (
    id integer NOT NULL,
    article_id integer NOT NULL,
    author_name text NOT NULL,
    content text NOT NULL,
    created_at timestamp without time zone DEFAULT now() NOT NULL
);


--
-- Name: comments_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE comments_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: comments_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE comments_id_seq OWNED BY comments.id;


--
-- Name: members; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE members (
    id integer NOT NULL,
    name text NOT NULL,
    email text NOT NULL,
    password_hash text NOT NULL,
    role text DEFAULT 'socio'::text NOT NULL,
    created_at timestamp without time zone DEFAULT now() NOT NULL
);


--
-- Name: members_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE members_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: members_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE members_id_seq OWNED BY members.id;


--
-- Name: articles id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY articles ALTER COLUMN id SET DEFAULT nextval('articles_id_seq'::regclass);


--
-- Name: comments id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY comments ALTER COLUMN id SET DEFAULT nextval('comments_id_seq'::regclass);


--
-- Name: members id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY members ALTER COLUMN id SET DEFAULT nextval('members_id_seq'::regclass);


--
-- Name: articles articles_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY articles
    ADD CONSTRAINT articles_pkey PRIMARY KEY (id);


--
-- Name: comments comments_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY comments
    ADD CONSTRAINT comments_pkey PRIMARY KEY (id);


--
-- Name: members members_email_unique; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY members
    ADD CONSTRAINT members_email_unique UNIQUE (email);


--
-- Name: members members_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY members
    ADD CONSTRAINT members_pkey PRIMARY KEY (id);


--
-- Name: comments comments_article_id_articles_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY comments
    ADD CONSTRAINT comments_article_id_articles_id_fk FOREIGN KEY (article_id) REFERENCES articles(id) ON DELETE CASCADE;


--
-- PostgreSQL database dump complete
--

-- ===== CONTENUTI =====
INSERT INTO articles (id,title,subtitle,content,category,author,image_url,page_number,is_featured,status,views,published_at,created_at) VALUES (44,'CER Camaiore, l''energia che si condivide','Siamo la Comunità Ecologica di Camaiore: un gruppo di persone con la voglia di produrre e condividere la propria energia rinnovabile.','Siamo la Comunità Ecologica di Camaiore, ovvero un gruppo di persone con la voglia di produrre e condividere la propria energia rinnovabile.

Siamo un''associazione e ci rivolgiamo principalmente a due categorie di cittadini: chi produce energia rinnovabile sul territorio e chi la consuma. Non abbiamo scopo di lucro, ma la voglia di risparmiare e di sfruttare al meglio le nostre risorse.

Negli ultimi anni si sente parlare sempre più spesso di transizione ecologica e di risparmio in bolletta. Ma c''è uno strumento concreto che permette a cittadini, imprese ed enti locali di diventare protagonisti attivi del cambiamento: la comunità energetica rinnovabile. Non serve stravolgere le proprie abitudini né cambiare fornitore di energia elettrica: si continua a pagare la propria bolletta come sempre, ma si entra in un circuito virtuoso che premia l''energia condivisa a livello locale.

L''idea è semplice e potente allo stesso tempo. Chi ha un tetto e un impianto fotovoltaico mette in rete l''energia che non consuma; chi non ha un impianto la consuma nei momenti in cui viene prodotta. La differenza tra le due cose è ciò che chiamiamo energia condivisa, ed è quella che genera valore per tutti: un beneficio economico in bolletta, una riduzione delle emissioni e una comunità più coesa.

Entrare nella CER di Camaiore significa far parte di un progetto che parte dal basso, fatto di famiglie, botteghe, scuole e associazioni. Non è una tariffa, non è un contratto capestro, non è una promessa elettorale: è un''associazione di persone che mette insieme i propri tetti e i propri consumi per stare meglio.

Prudici, condividi, risparmia: sono le tre parole che ci guidano. Prudenti perché non promettiamo miracoli, ma numeri verificabili. Condividi perché nessuno si salva da solo. Risparmia perché ogni chilowattora condiviso è un chilowattora che non paghiamo.

Se hai un impianto fotovoltaico, entra con noi. Se non ce l''hai, entra comunque: la tua bolletta può sostenere la produzione locale e tu puoi ricevere gli incentivi dell''energia condivisa. Lo sportello energia è aperto il martedì e il giovedì, e il sabato mattina ci trovi in piazza a Camaiore.','La CER','Redazione Versilia Watt','/images/copertina-cer.png',1,true,'published',741,'2026-11-28T17:56:44.456Z','2026-11-28T17:56:44.456Z');
INSERT INTO articles (id,title,subtitle,content,category,author,image_url,page_number,is_featured,status,views,published_at,created_at) VALUES (45,'Prudici, condividi, risparmia: il manifesto in tre parole','Il nome della nostra associazione è anche un programma. Ecco cosa significa, concretamente, ciascuna delle tre parole.','Tre parole, in maiuscolo, su ogni nostro foglio. Non è uno slogan pubblicitario: è il modo in cui abbiamo deciso di raccontare la transizione energetica a Camaiore.

Prudici. Non diciamo che la bolletta diventerà zero e non promettiamo guadagni facili. Una comunità energetica è un''infrastruttura civile: si costruisce con progetti, misure e rendiconti. La prudenza è la prima forma di rispetto verso chi ci dà fiducia.

Condividi. Il cuore della CER è la condivisione dell''energia prodotta localmente. Un impianto sul tetto di una casa a Capezzano produce anche per chi vive al Lido, nel momento stesso in cui la produce. Quella energia viaggia su una rete che è già di tutti, ma il valore economico e ambientale resta sul territorio.

Risparmia. Il risparmio arriva da tre parti: l''autoconsumo di chi ha l''impianto, la riduzione dei prelievi in rete e gli incentivi riconosciuti all''energia condivisa. Sono soldi che restano nelle tasche delle famiglie e nel circuito dell''economia locale.

A queste tre parole ne aggiungiamo una quarta, che non mettiamo in copertina perché è un impegno e non un vanto: misurare. Ogni mese pubblichiamo i dati della comunità, impianto per impianto, con le nostre verifiche indipendenti.','La CER','Marta Lenzi','https://images.pexels.com/photos/18745912/pexels-photo-18745912.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',1,false,'published',682,'2026-11-28T17:56:44.458Z','2026-11-28T17:56:44.458Z');
INSERT INTO articles (id,title,subtitle,content,category,author,image_url,page_number,is_featured,status,views,published_at,created_at) VALUES (46,'Hai un impianto fotovoltaico? Le eccedenze diventano energia per tutti','Se produci più di quanto consumi, quell''energia può diventare un beneficio concreto per la comunità.','Hai un impianto fotovoltaico a casa e una produzione in eccesso da poter ridistribuire? Entra con noi: è la domanda che ci sentiamo rivolgere più spesso, e la risposta è sì, si può fare.

Quando il tuo impianto produce più energia di quella che consumi, quella parte non va persa: viene immessa in rete. Nella maggior parte dei casi viene valorizzata con il ritiro dedicato o lo scambio sul posto. In una comunità energetica, invece, quella stessa energia può essere condivisa con i soci che la consumano nello stesso momento.

Il meccanismo è regolato dal GSE, il Gestore dei Servizi Energetici. La comunità indica al GSE gli impianti che ne fanno parte e le utenze che vi aderiscono; ogni mese il GSE calcola l''energia condivisa e riconosce l''incentivo alla comunità, che lo distribuisce secondo il proprio regolamento.

Ci sono due condizioni semplici: l''impianto deve essere di potenza contenuta e deve essere entrato in esercizio con le modalità previste, e deve essere collegato alla cabina di trasformazione primaria di riferimento. Noi ti aiutiamo a verificare tutto prima di firmare qualsiasi cosa.

Non serve cambiare fornitore, non serve installare contatori nuovi: serve solo la volontà di condividere. Se hai un impianto che sta già producendo e non hai mai pensato di condividerlo, questo è il momento giusto per parlarne.','Fotovoltaico','Paolo Bertacca','https://images.pexels.com/photos/12243093/pexels-photo-12243093.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',1,false,'published',968,'2026-11-28T17:56:44.459Z','2026-11-28T17:56:44.459Z');
INSERT INTO articles (id,title,subtitle,content,category,author,image_url,page_number,is_featured,status,views,published_at,created_at) VALUES (47,'Che cos''è una comunità energetica rinnovabile','Una definizione semplice, senza gergo, e un esempio concreto con i numeri di un condominio di Camaiore.','Una comunità energetica rinnovabile è un''associazione tra cittadini, imprese ed enti locali che producono, consumano e condividono energia rinnovabile prodotta sul proprio territorio.

Il punto di partenza è sempre un impianto. Può essere sul tetto di una casa, di una bottega, di una scuola o di un capannone. Il punto di arrivo è un gruppo di utenze che consumano quella produzione nel momento stesso in cui viene generata.

L''esempio che usiamo spesso è quello di un condominio di sei unità immobiliari a Capezzano Pianore. Sul tetto c''è un impianto da 12 chilowatt di picco. Di giorno gli abitanti sono al lavoro e consumano poco: l''energia prodotta finisce in rete. A mezzogiorno, però, la lavanderia e la bottega al piano terra consumano molto. Quell''energia non deve percorrere chilometri: viene condivisa localmente e il GSE riconosce alla comunità un incentivo su ogni chilowattora condiviso.

I numeri, per un impianto di questo tipo in una zona come la nostra, sono nell''ordine di qualche centinaio di euro all''anno per l''intera comunità, oltre al risparmio di chi autoconsuma. Non è la soluzione a tutti i problemi del mondo, ma è una soluzione reale, misurabile e già in funzione in centinaia di comuni italiani.

La parte più interessante non è però il conto economico: è che i soci cominciano a guardare i propri consumi in modo diverso. Si scopre che spostare l''uso della lavatrice a mezzogiorno cambia il risultato della comunità. È così che nasce una consapevolezza energetica collettiva.','La CER','Chiara Del Freo','https://images.pexels.com/photos/16427010/pexels-photo-16427010.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',2,false,'published',705,'2026-11-28T17:56:44.460Z','2026-11-28T17:56:44.460Z');
INSERT INTO articles (id,title,subtitle,content,category,author,image_url,page_number,is_featured,status,views,published_at,created_at) VALUES (48,'Perché entrare a far parte della nostra associazione','Non serve stravolgere le proprie abitudini né cambiare fornitore: si entra in un circuito virtuoso che premia l''energia condivisa.','Le ragioni per entrare in una comunità energetica sono diverse e non tutte economiche. Proviamo a metterle in ordine.

La prima è il risparmio. Chi produce energia e la condivide partecipa agli incentivi; chi consuma energia condivisa vede una parte del valore tornare in bolletta attraverso le modalità che il regolamento prevede.

La seconda è la stabilità. Le comunità energetiche lavorano su un orizzonte lungo: gli incentivi sono riconosciuti per vent''anni sugli impianti ammessi. In un mercato dell''energia che cambia continuamente, avere una componente locale e prevedibile è un piccolo ma concreto vantaggio.

La terza è il territorio. Ogni chilowattora condiviso è un chilowattora prodotto a Camaiore, con i tetti di Camaiore e le persone di Camaiore. Il valore non se ne va altrove: resta qui.

La quarta è la trasparenza. Come associazione siamo obbligati a rendicontare. Pubblichiamo il bilancio, i dati di produzione e la ripartizione degli incentivi. Chi entra può controllare tutto.

La quinta, la più semplice, è che nessuno parte da solo. Lo sportello energia, le serate informative nelle frazioni, il gazebo del sabato mattina: c''è un luogo fisico dove fare domande e persone che rispondono. Non è poco, in un mondo di call center.','La CER','Redazione Versilia Watt','https://images.pexels.com/photos/8457868/pexels-photo-8457868.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',2,false,'published',580,'2026-11-28T17:56:44.461Z','2026-11-28T17:56:44.461Z');
INSERT INTO articles (id,title,subtitle,content,category,author,image_url,page_number,is_featured,status,views,published_at,created_at) VALUES (54,'Camaiore, la mappa dell''energia: i tetti che producono','Un censimento dal basso: quante installazioni, quanta potenza, in quali frazioni. I primi risultati della nostra ricognizione.','Quanti tetti fotovoltaici ci sono a Camaiore? Nessuno lo sapeva con precisione, così abbiamo provato a contarli.

La ricognizione, condotta con immagini satellitari e verifiche sul campo, ha individuato oltre quattrocento installazioni tra abitazioni private, capannoni e edifici pubblici. La maggiore concentrazione è nelle zone residenziali di Capezzano Pianore e del centro, con presenze significative anche al Lido.

La potenza complessiva stimata si aggira intorno ai due megawatt. È una buona base di partenza, ma è distribuita in modo disomogeneo: molti impianti sono piccoli e nessuno, da solo, potrebbe alimentare una comunità.

Ed è esattamente questo il punto. Una comunità energetica non ha bisogno di un grande impianto: ha bisogno di molti impianti piccoli, messi in rete tra loro e collegati a un gruppo di utenze che consumano sul posto.

La mappa è consultabile allo sportello energia e viene aggiornata ogni mese. Chi ha un impianto non ancora censito può segnalarlo: aggiungeremo il suo tetto alla mappa e valuteremo insieme l''adesione alla comunità.

Il prossimo passo è il coinvolgimento delle frazioni collinari, dove i tetti sono più grandi e le utenze meno dense: lì la condivisione può dare i risultati più interessanti.','Territorio','Chiara Del Freo','https://images.pexels.com/photos/5850778/pexels-photo-5850778.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',5,false,'published',568,'2026-11-28T17:56:44.466Z','2026-11-28T17:56:44.466Z');
INSERT INTO articles (id,title,subtitle,content,category,author,image_url,page_number,is_featured,status,views,published_at,created_at) VALUES (55,'Dal mare alla collina: le frazioni in rete','Lido, centro, Capezzano, Montemagno e le colline: come cambia il progetto nelle diverse parti del territorio.','Camaiore non è un territorio solo. C''è il lungomare del Lido, c''è il centro storico, ci sono le zone artigianali e commerciali di Capezzano, ci sono le colline con le loro frazioni. Una comunità energetica deve tenere conto di questa varietà.

Al Lido di Camaiore prevalgono seconde case e attività turistiche. Qui il consumo esplode d''estate e crolla d''inverno, con una produzione fotovoltaica che segue il sole ma non i flussi turistici. Per questo stiamo lavorando a un accordo con gli albergatori per spostare i consumi flessibili nelle ore centrali.

Nel centro storico i tetti sono piccoli e spesso vincolati. Non tutte le installazioni sono possibili, e il dialogo con la Soprintendenza è parte del nostro lavoro. Dove non si può installare, si può però consumare: le utenze del centro possono aderire come consumatori.

A Capezzano Pianore, con le sue case indipendenti e i capannoni, c''è lo spazio migliore per la produzione. Molti soci produttori arrivano da qui.

Nelle frazioni collinari il tema è un altro: le utenze sono poche e distanti, ma i tetti sono ampi e l''esposizione è ottima. Stiamo studiando un progetto pilota a Montemagno, con il coinvolgimento della Pro Loco e della scuola.

Un solo progetto, molti modi di partecipare: è questa la scommessa.','Territorio','Redazione Versilia Watt','https://images.pexels.com/photos/35681768/pexels-photo-35681768.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',5,false,'published',424,'2026-11-28T17:56:44.467Z','2026-11-28T17:56:44.467Z');
INSERT INTO articles (id,title,subtitle,content,category,author,image_url,page_number,is_featured,status,views,published_at,created_at) VALUES (56,'Il gazebo del sabato mattina in piazza','Ogni sabato a Camaiore, dalle 9 alle 12, trovi i volontari dell''associazione. Caffè, bollette e domande.','Se preferisci parlare con una persona invece che con un modulo web, il sabato mattina è il tuo momento. Dalle 9 alle 12 siamo in piazza a Camaiore con il gazebo dell''associazione.

Non serve prenotare. Basta portare una bolletta, una foto del tetto o semplicemente una domanda. I volontari dello sportello energia spiegano come funziona la comunità, quali sono i requisiti e quali sono i limiti del progetto. Nessun modulo da firmare il giorno stesso, nessuna vendita.

Al gazebo si raccolgono anche le segnalazioni dei tetti: se hai un impianto e vuoi entrare nella mappa dell''energia, ti facciamo una foto e compiliamo insieme la scheda.

Molti soci sono entrati così: una mattina di sole, un caffè al bar accanto e un quarto d''ora di conversazione. È il modo più semplice che conosciamo per spiegare qualcosa che, a parole, sembra sempre più complicato di quanto sia.

Nelle settimane di pioggia il gazebo si sposta sotto i portici. L''appuntamento resta lo stesso: sabato, dalle 9 alle 12.','Vita locale','Sara Puccinelli','https://images.pexels.com/photos/18745912/pexels-photo-18745912.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',5,false,'published',175,'2026-11-28T17:56:44.467Z','2026-11-28T17:56:44.467Z');
INSERT INTO articles (id,title,subtitle,content,category,author,image_url,page_number,is_featured,status,views,published_at,created_at) VALUES (57,'Quanta CO₂ evitiamo (e quanto conta)','La contabilità delle emissioni della nostra comunità: un numero piccolo, misurato, che si somma a quelli di altre cento comunità.','Quando si parla di ambiente, i numeri sono spesso grandi e vaghi. Noi proviamo a fare l''opposto: numeri piccoli, precisi e verificabili.

L''energia condivisa dalla nostra comunità nei primi mesi di attività ha evitato l''immissione in atmosfera di alcune tonnellate di anidride carbonica. Per calcolarla usiamo il fattore di emissione del mix elettrico nazionale, che è il parametro ufficiale.

A questa si somma la CO₂ evitata dagli impianti in autoconsumo, che è la parte più consistente. Un impianto domestico da tre chilowatt produce, in questa zona, circa 3.800 chilowattora all''anno: energia che altrimenti sarebbe stata prelevata dalla rete.

Il punto non è il numero in sé. Il punto è che si tratta di emissioni evitate nel nostro comune, non compensate altrove con certificati. Il beneficio è locale e verificabile, e questo cambia la qualità della discussione pubblica.

Rispetto alle emissioni complessive del territorio, è una goccia. Ma le gocce, in una comunità energetica, si contano una per una, e cento comunità fanno un torrente. È il motivo per cui pubblichiamo il dato ogni mese, anche quando è piccolo.','Ambiente','Andrea Tomei','https://images.pexels.com/photos/36713237/pexels-photo-36713237.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',6,false,'published',728,'2026-11-28T17:56:44.468Z','2026-11-28T17:56:44.468Z');
INSERT INTO articles (id,title,subtitle,content,category,author,image_url,page_number,is_featured,status,views,published_at,created_at) VALUES (58,'Le comunità energetiche crescono in Toscana','Dalle colline del Chianti alla costa: quante sono, come funzionano, quali hanno ottenuto la tariffa incentivante.','La Toscana è tra le regioni italiane più attive sul fronte delle comunità energetiche. Secondo i dati del GSE, sono decine le configurazioni già ammesse alla tariffa incentivante, con una prevalenza di piccoli comuni rurali.

Il caso più citato è quello delle comunità nate intorno alle scuole e ai municipi, dove l''impianto è pubblico e le utenze sono famiglie in difficoltà economica. In diversi comuni toscani sono state attivate forme di redistribuzione degli incentivi che privilegiano le famiglie fragili, con un regolamento approvato in assemblea.

Sulla costa, le comunità energetiche devono fare i conti con la stagionalità dei consumi turistici. I modelli più interessanti sono quelli che coinvolgono alberghi e stabilimenti, capaci di assorbire grandi quantità di energia nelle ore centrali della giornata.

Per Camaiore, l''esperienza degli altri comuni è utile soprattutto su un punto: la governance. Le comunità che funzionano hanno regole chiare su come si distribuiscono gli incentivi e un''assemblea che si riunisce davvero. Il resto viene dopo.

Il nostro statuto è pubblico e consultabile allo sportello. Chi vuole discuterlo, può farlo: le assemblee sono aperte ai soci e il verbale viene pubblicato.','Ambiente','Marta Lenzi','https://images.pexels.com/photos/35681768/pexels-photo-35681768.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',6,false,'published',918,'2026-11-28T17:56:44.469Z','2026-11-28T17:56:44.469Z');
INSERT INTO articles (id,title,subtitle,content,category,author,image_url,page_number,is_featured,status,views,published_at,created_at) VALUES (59,'Scuole e famiglie: il progetto nelle classi','Tre istituti coinvolti, un laboratorio sui consumi e un concorso di idee. I ragazzi disegnano l''energia di domani.','La transizione energetica si insegna? No. Si pratica. È da questa convinzione che è nato il progetto nelle scuole di Camaiore.

Tre istituti hanno aderito: le classi terze delle medie del capoluogo, una classe del Lido e una di Capezzano. Il percorso prevede un laboratorio sui consumi di casa, con letture reali delle bollette portate dai ragazzi e confronti in classe.

Poi c''è la parte più divertente: un concorso di idee per immaginare la comunità energetica del futuro, con disegni, plastici e piccoli progetti. Le opere saranno esposte in municipio nel mese di maggio.

L''obiettivo non è formare tecnici, ma cittadini consapevoli. Un ragazzo che sa leggere una bolletta, che riconosce la differenza tra potenza e consumo e che sa che l''energia ha un''ora del giorno in cui costa meno, è un cittadino che tra dieci anni prenderà decisioni migliori.

Le famiglie sono coinvolte attraverso una scheda da compilare insieme: un questionario sui consumi domestici che ci aiuterà anche a capire come orientare lo sportello energia. La scuola, insomma, diventa un punto di ascolto sul territorio.','Ambiente','Sara Puccinelli','https://images.pexels.com/photos/38041368/pexels-photo-38041368.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',6,false,'published',228,'2026-11-28T17:56:44.469Z','2026-11-28T17:56:44.469Z');
INSERT INTO articles (id,title,subtitle,content,category,author,image_url,page_number,is_featured,status,views,published_at,created_at) VALUES (60,'Il Comune aderisce alla CER: la delibera','Il Consiglio comunale ha approvato l''ingresso dell''ente nella comunità energetica. Le tappe del percorso.','Il Consiglio comunale di Camaiore ha approvato la delibera di adesione alla comunità energetica rinnovabile, con un voto trasversale. Il Comune parteciperà come socio e metterà a disposizione i tetti degli immobili pubblici compatibili.

Il percorso era iniziato mesi prima con uno studio di fattibilità sugli immobili comunali: palestre, scuole, magazzini e uffici. La verifica ha individuato una prima lista di coperture idonee per caratteristiche strutturali ed espositive.

"Non è una bandiera, è un lavoro tecnico", ha dichiarato l''assessore competente durante la seduta. "Abbiamo scelto di partire dagli edifici pubblici perché il beneficio deve essere collettivo. Le economie generate dagli incentivi saranno vincolate a progetti di contrasto alla povertà energetica."

La delibera prevede anche un impegno di trasparenza: i dati di produzione degli impianti comunali saranno pubblicati ogni mese sul sito dell''ente e su questo gazzettino.

Il prossimo passaggio è la gara per la realizzazione degli impianti sui primi due edifici individuati. I tempi previsti, secondo l''ufficio tecnico, sono di circa sei mesi per la progettazione e dodici per l''esecuzione.','Comune','Comune di Camaiore','https://images.pexels.com/photos/18745912/pexels-photo-18745912.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',7,false,'published',807,'2026-11-28T17:56:44.470Z','2026-11-28T17:56:44.470Z');
INSERT INTO articles (id,title,subtitle,content,category,author,image_url,page_number,is_featured,status,views,published_at,created_at) VALUES (61,'Sportello energia: dove e quando','Un luogo fisico per le domande. Martedì e giovedì pomeriggio in municipio, sabato mattina in piazza.','Lo sportello energia è il punto di contatto tra l''associazione e i cittadini. Non è un ufficio commerciale: non vende impianti e non prende commissioni.

Gli orari: martedì e giovedì dalle 15 alle 18 nei locali del municipio, con accesso dal cortile interno. Il sabato mattina, dalle 9 alle 12, il gazebo in piazza. Nei mesi estivi lo sportello al Lido è aperto il mercoledì pomeriggio.

Cosa portare: una bolletta recente, la visura catastale dell''immobile se si vuole parlare di installazione, e le foto del tetto se disponibili. Nulla di obbligatorio: si può passare anche solo per informarsi.

Cosa si ottiene: un''analisi preliminare dei consumi, la verifica dei requisiti per l''adesione e un preventivo di massima del beneficio atteso. Se serve un parere tecnico, l''associazione mette in contatto con i propri consulenti volontari.

Cosa non si ottiene: miracoli. Se un impianto non è ammissibile, lo diciamo. Se il risparmio stimato è modesto, lo diciamo. La credibilità dello sportello vale più di un''adesione in più.','Comune','Redazione Versilia Watt','https://images.pexels.com/photos/5850778/pexels-photo-5850778.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',7,false,'published',787,'2026-11-28T17:56:44.471Z','2026-11-28T17:56:44.471Z');
INSERT INTO articles (id,title,subtitle,content,category,author,image_url,page_number,is_featured,status,views,published_at,created_at) VALUES (62,'Il bando per i tetti pubblici','Tre immobili comunali, una procedura aperta e una clausola sociale. Come partecipare e cosa prevede il capitolato.','È stato pubblicato il bando per la realizzazione degli impianti fotovoltaici sui primi tre immobili comunali individuati dallo studio di fattibilità.

Il bando prevede la concessione di superficie per l''installazione e la gestione degli impianti, con una durata coerente con il periodo di incentivazione. La comunità energetica partecipa come soggetto destinatario dell''energia condivisa.

Una clausola sociale riserva una quota degli incentivi a misure di contrasto alla povertà energetica, individuate dal Comune in accordo con i servizi sociali. È la parte del capitolato a cui teniamo di più.

Le offerte saranno valutate con un criterio di qualità che pesa la resa energetica stimata, le garanzie di manutenzione e le misure di coinvolgimento della cittadinanza. Non basta il prezzo più basso.

Le imprese interessate possono consultare la documentazione sul sito del Comune. Per i cittadini, invece, l''appuntamento è con le assemblee pubbliche di presentazione, che si terranno a Camaiore, al Lido e a Capezzano.','Comune','Comune di Camaiore','https://images.pexels.com/photos/16427010/pexels-photo-16427010.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',7,false,'published',731,'2026-11-28T17:56:44.471Z','2026-11-28T17:56:44.471Z');
INSERT INTO articles (id,title,subtitle,content,category,author,image_url,page_number,is_featured,status,views,published_at,created_at) VALUES (63,'Chi può aderire? Le risposte dell''esperto','Proprietari, affittuari, condomini, botteghe, associazioni: dieci domande ricorrenti allo sportello energia.','Le domande che riceviamo allo sportello sono sempre le stesse dieci. Ecco le risposte, in forma breve.

Chi può aderire? Possono aderire persone fisiche, imprese, enti e associazioni che abbiano un''utenza elettrica nella zona di riferimento della comunità. Non serve essere proprietari di un impianto.

Serve avere un impianto per entrare? No. Si può entrare come consumatori e ricevere la quota di incentivi prevista dal regolamento.

Un affittuario può aderire? Sì, se ha un''utenza attiva. Per l''installazione serve invece il consenso del proprietario.

I condomini come funzionano? Possono aderire come singole utenze o come amministrazione per le parti comuni. L''installazione sul tetto richiede le delibere assembleari previste.

Quanto costa entrare? La quota sociale annuale è fissata dall''assemblea ed è simbolica. Non ci sono costi obbligatori aggiuntivi.

Devo cambiare fornitore? No. Il rapporto commerciale con il fornitore resta invariato.

Cosa succede se vendo casa? L''adesione è legata all''utenza: si può cedere o revocare secondo il regolamento.

Le imprese possono partecipare? Sì, purché rispettino i requisiti dimensionali previsti per i soci.

Quanto tempo serve per aderire? La pratica richiede in genere da due a sei mesi, a seconda della configurazione.

Posso vedere i dati? Sì. Pubblichiamo produzione, condivisione e ripartizione degli incentivi ogni mese.','Domande','Paolo Bertacca','https://images.pexels.com/photos/27863809/pexels-photo-27863809.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',8,false,'published',586,'2026-11-28T17:56:44.473Z','2026-11-28T17:56:44.473Z');
INSERT INTO articles (id,title,subtitle,content,category,author,image_url,page_number,is_featured,status,views,published_at,created_at) VALUES (64,'Quanto costa entrare (e cosa prevede il regolamento)','Quota sociale, ripartizione degli incentivi e diritti dei soci: il regolamento spiegato punto per punto.','Il regolamento della comunità energetica è il documento che stabilisce chi fa cosa e come si distribuiscono gli incentivi. Lo abbiamo scritto pensando a chi non ha tempo di leggere venti pagine di statuto.

Prima di tutto la quota. L''adesione prevede una quota sociale annuale, stabilita dall''assemblea, che copre le spese di gestione. Non ci sono costi obbligatori legati agli impianti: chi vuole installarne uno si rivolge al mercato, con i propri preventivi.

Poi la ripartizione degli incentivi. Il GSE riconosce alla comunità un importo sull''energia condivisa. Il regolamento stabilisce che una parte sia destinata alla gestione e alle spese tecniche, una parte ai soci produttori e una parte ai soci consumatori. Una quota è inoltre vincolata a progetti sociali, come prevede l''accordo con il Comune.

I diritti dei soci sono elementari: partecipare all''assemblea, votare il bilancio, consultare i dati e recedere. Il recesso non comporta penali, ma richiede preavviso.

I doveri sono altrettanto semplici: pagare la quota, rispettare le regole di accesso e non usare l''associazione per attività commerciali personali.

Tutto il testo è depositato allo sportello energia e consultabile online. Chi vuole proporre modifiche può farlo in assemblea: il procedimento è previsto dallo statuto e non è una formalità.','Domande','Chiara Del Freo','https://images.pexels.com/photos/18745912/pexels-photo-18745912.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',8,false,'published',811,'2026-11-28T17:56:44.474Z','2026-11-28T17:56:44.474Z');
INSERT INTO articles (id,title,subtitle,content,category,author,image_url,page_number,is_featured,status,views,published_at,created_at) VALUES (65,'Il bollettino del sole: i numeri del mese','Produzione, condivisione, CO₂ evitata e risparmio stimato. I dati aggiornati della nostra comunità.','Ogni mese pubblichiamo il bollettino del sole: i numeri della comunità energetica di Camaiore, senza arrotondamenti generosi.

Produzione degli impianti della comunità: in crescita costante nel periodo primaverile, con un picco nelle ore centrali della giornata. L''energia condivisa rappresenta circa un terzo dell''energia immessa, un dato in linea con le aspettative per una comunità di recente costituzione.

Autoconsumo: la quota più alta si registra tra le utenze con impianti domestici e consumi diurni. Le famiglie che hanno spostato lavatrice e lavastoviglie nelle ore centrali mostrano risultati sensibilmente migliori.

Emissioni evitate: il dato viene calcolato con il fattore di emissione del mix elettrico nazionale e aggiornato ogni mese.

Risparmio stimato: la cifra comprende la valorizzazione dell''energia condivisa e la quota di autoconsumo, secondo i prezzi correnti, e non è una garanzia per il futuro.

I dati completi, impianto per impianto, sono disponibili allo sportello energia e sul sito dell''associazione. Chi vuole verificare i calcoli è il benvenuto: è esattamente il tipo di controllo che rende una comunità credibile.','Ambiente','Redazione Versilia Watt','https://images.pexels.com/photos/35681768/pexels-photo-35681768.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',12,false,'published',518,'2026-11-28T17:56:44.474Z','2026-11-28T17:56:44.474Z');
INSERT INTO articles (id,title,subtitle,content,category,author,image_url,page_number,is_featured,status,views,published_at,created_at) VALUES (66,'L''esperto risponde: dubbi sul fotovoltaico','Manutenzione, ombre, batterie, grandine e detrazioni: le risposte tecniche alle domande più frequenti.','Quanta manutenzione richiede un impianto fotovoltaico? Poca, ma non zero. La pulizia dei moduli va fatta quando si accumula sporco, e il controllo dell''inverter è consigliato ogni anno.

Le ombre sono un problema? Sì, e spesso sottovalutato. Un camino o un albero possono ridurre la produzione di una stringa in modo significativo se il progetto non ne tiene conto. Il sopralluogo serve anche a questo.

Meglio con o senza batteria? Dipende dal profilo di consumo. La batteria aumenta l''autoconsumo ma ha un costo che non sempre si ripaga. Per chi è fuori casa durante il giorno e consuma la sera, può avere senso; per chi consuma molto di giorno, spesso no.

La grandine può rompere i pannelli? I moduli sono testati per resistere a impatti significativi. Eventi eccezionali possono danneggiarli, ed è per questo che l''impianto va assicurato.

Serve rifare il tetto prima? Se la copertura ha più di vent''anni, è la prima domanda da porsi. Smontare e rimontare un impianto costa.

Le detrazioni valgono anche per l''accumulo? In genere sì, se installato insieme all''impianto e nel rispetto dei requisiti. Verificare sempre con il proprio consulente fiscale.

Chi produce più di quanto consuma può vendere? L''energia immessa viene valorizzata secondo le modalità del GSE; nella comunità, la parte condivisa genera l''incentivo.','Domande','Paolo Bertacca','https://images.pexels.com/photos/8457868/pexels-photo-8457868.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',12,false,'published',786,'2026-11-28T17:56:44.475Z','2026-11-28T17:56:44.475Z');
INSERT INTO articles (id,title,subtitle,content,category,author,image_url,page_number,is_featured,status,views,published_at,created_at) VALUES (67,'Entra con noi: i contatti dell''associazione','Versilia Watt — Comunità Ecologica di Camaiore. Come iscriversi, dove trovarci, a chi scrivere.','Versilia Watt è la comunità ecologica di Camaiore. Un''associazione senza scopo di lucro, fatta di cittadini che producono e condividono energia rinnovabile.

Dove trovarci. Sportello energia: municipio di Camaiore, martedì e giovedì dalle 15 alle 18. Gazebo in piazza: sabato mattina dalle 9 alle 12. Sportello estivo al Lido: mercoledì pomeriggio.

Come iscriversi. Si scarica il modulo dal sito, si compila e si consegna allo sportello allegando una bolletta recente e un documento. La quota associativa annuale è stabilita dall''assemblea.

A chi scrivere. Per informazioni generali: info@versiliawatt.it. Per l''adesione: soci@versiliawatt.it. Per la stampa e il gazzettino: redazione@versiliawatt.it.

Telefono. Il numero dello sportello è attivo negli orari di apertura; in alternativa si può lasciare un messaggio e venire richiamati.

Cosa facciamo. Informazione, sportello, mappatura dei tetti, progetti con le scuole, accordi con le imprese e con il Comune. Non vendiamo impianti e non promettiamo risparmi certi: mettiamo insieme le persone e i dati.

Prudici, condividi, risparmia. Se ti riconosci in queste tre parole, entra con noi.','Vita locale','Redazione Versilia Watt','/images/copertina-cer.png',13,false,'published',565,'2026-11-28T17:56:44.476Z','2026-11-28T17:56:44.476Z');
INSERT INTO articles (id,title,subtitle,content,category,author,image_url,page_number,is_featured,status,views,published_at,created_at) VALUES (68,'Bozza: la serata informativa di Montemagno','Appunti per l''articolo sull''incontro pubblico del 14 maggio: relatori da confermare.','Appunti sparsi da riordinare prima di pubblicare.

Data da confermare con la Pro Loco. Interventi previsti: un tecnico del GSE, il referente dell''associazione, un socio produttore della frazione.

Idea per il titolo: "Montemagno, il sole arriva in collina".

Da chiedere: quante famiglie hanno già dato disponibilità, se la scuola può ospitare l''incontro, se serve un gazebo di riserva.

Le domande raccolte nei primi incontri: costi, tempi, manutenzione, cosa succede se si vende casa.','Vita locale','Sara Puccinelli','https://images.pexels.com/photos/18745912/pexels-photo-18745912.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',5,false,'draft',0,'2026-11-28T17:56:44.476Z','2026-11-28T17:56:44.476Z');
INSERT INTO articles (id,title,subtitle,content,category,author,image_url,page_number,is_featured,status,views,published_at,created_at) VALUES (69,'Bozza: intervista al presidente della CER','Traccia dell''intervista: le origini dell''associazione, i primi numeri, le difficoltà burocratiche.','Scaletta da sviluppare.

Origini: come è nata l''idea, chi erano le prime persone coinvolte, quanto tempo è servito.

Numeri: impianti censiti, soci, energia condivisa nei primi mesi.

Difficoltà: la burocrazia con il GSE, i tempi delle pratiche, la diffidenza iniziale.

Futuro: i tetti pubblici, il progetto nelle scuole, la collaborazione con gli alberghi del Lido.

Frase da verificare con l''ufficio stampa prima di andare in stampa.','La CER','Marta Lenzi','https://images.pexels.com/photos/16427010/pexels-photo-16427010.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',2,false,'draft',0,'2026-11-28T17:56:44.477Z','2026-11-28T17:56:44.477Z');
INSERT INTO articles (id,title,subtitle,content,category,author,image_url,page_number,is_featured,status,views,published_at,created_at) VALUES (70,'«Con il sole di casa pago meno bollette»: la storia di Anna','Una socia di Capezzano racconta il primo anno con l''impianto sul tetto e la scelta di condividere le eccedenze.','Anna ha settantadue anni, un tetto esposto a sud e una pensione che non basta più. Un anno fa ha installato tre chilowatt di pannelli e, qualche mese dopo, è entrata nella comunità energetica.

«Non capivo niente di chilowattora», racconta. «Sono andata allo sportello con la bolletta e mi hanno spiegato tutto con calma. In un''ora sapevo cosa fare».

Il primo anno si è chiuso con un autoconsumo di poco superiore al quaranta per cento e un beneficio in bolletta che Anna definisce «piccolo ma vero». La parte che le interessa di più, però, è un''altra: «Quando lavo la biancheria a mezzogiorno penso che il sole sta lavorando per la comunità».

La sua eccedenza estiva viene condivisa con le utenze del centro. «Mi sembra giusto: io d''estate produco tanto, chi ha il negozio consuma tanto nello stesso momento. Se ci mettiamo insieme, ci guadagniamo tutti».

Anna ha portato due vicine allo sportello. «Le cose si spiegano meglio con un esempio che con un volantino», dice.','La CER','Sara Puccinelli','https://images.pexels.com/photos/12243093/pexels-photo-12243093.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',9,false,'published',282,'2026-11-28T18:18:36.979Z','2026-11-28T18:18:36.979Z');
INSERT INTO articles (id,title,subtitle,content,category,author,image_url,page_number,is_featured,status,views,published_at,created_at) VALUES (71,'Giovani soci: chi entra nella CER sotto i quarant''anni','Il 32 per cento delle adesioni arriva da under 40. Tecnologia, affitti e voglia di contare qualcosa.','Una parte crescente dei nostri soci ha meno di quarant''anni. Non sono proprietari di ville con grandi tetti: sono affittuari, professionisti con partita IVA, famiglie appena formate.

Il loro interesse si concentra su due aspetti: il conto in bolletta e la possibilità di contare qualcosa nella gestione dell''energia. «Non ho un tetto mio, ma ho una bolletta», dice uno di loro. «Per la prima volta posso scegliere come viene prodotta».

Per gli affittuari il percorso è semplice: serve il consenso del proprietario solo per l''installazione, non per l''adesione come consumatori. Lo spieghiamo spesso allo sportello, perché è il malinteso più comune.

Il prossimo incontro dedicato agli under 40 è in agenda: un aperitivo con i tecnici dell''associazione, senza formalità e senza slide.','La CER','Marta Lenzi','/images/copertina-cer.png',9,false,'published',277,'2026-11-28T18:18:36.981Z','2026-11-28T18:18:36.981Z');
INSERT INTO articles (id,title,subtitle,content,category,author,image_url,page_number,is_featured,status,views,published_at,created_at) VALUES (72,'Energia condivisa: i numeri del trimestre, voce per voce','Produzione, autoconsumo, eccedenze e ripartizione degli incentivi. Il rendiconto che pubblichiamo ogni tre mesi.','Il rendiconto trimestrale è il momento in cui la comunità si guarda allo specchio. Ecco le voci che pubblichiamo, senza arrotondamenti generosi.

Produzione: la somma dell''energia generata dagli impianti ammessi, letta dai contatori di produzione.

Autoconsumo: la parte di energia consumata direttamente nei locali collegati all''impianto. È la voce che rende di più, perché evita sia il prelievo sia la perdita in rete.

Energia condivisa: la quantità immessa e prelevata contemporaneamente sulla rete locale. Su questa voce si calcola la tariffa incentivante riconosciuta dal GSE.

Emissioni evitate: calcolate con il fattore di emissione del mix elettrico nazionale, aggiornato periodicamente.

Ripartizione: una quota alla gestione, una ai soci produttori, una ai soci consumatori e una ai progetti sociali previsti dall''accordo con il Comune.

Ogni voce è verificabile: il foglio di calcolo è depositato allo sportello e chi vuole può rifare i conti. Non è un dettaglio formale, è la ragione per cui una comunità energetica è diversa da una tariffa.','Ambiente','Andrea Tomei','https://images.pexels.com/photos/8457868/pexels-photo-8457868.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',10,false,'published',328,'2026-11-28T18:18:36.983Z','2026-11-28T18:18:36.983Z');
INSERT INTO articles (id,title,subtitle,content,category,author,image_url,page_number,is_featured,status,views,published_at,created_at) VALUES (73,'Meno incentivi promessi, più trasparenza: come leggere i numeri','Tre domande da fare a chiunque vi proponga una comunità energetica. Le nostre risposte, senza giri di parole.','«Quanto guadagno?» è la prima domanda, e la più difficile. La risposta onesta è: dipende. Da cosa, lo spieghiamo qui.

Primo: quanta energia della tua utenza è davvero contemporanea alla produzione? Se consumi solo la sera, la condivisione sarà bassa. Spostare i consumi flessibili cambia il risultato.

Secondo: quali costi di gestione ci sono? Una comunità seria li dichiara prima, e non solo dopo.

Terzo: come si decidono le quote? Se il regolamento non è pubblico e modificabile in assemblea, è un campanello d''allarme.

Noi aggiungiamo una quarta domanda: cosa succede se gli incentivi cambiano? La risposta è che il progetto deve restare in piedi anche senza di essi, perché la parte più importante — l''energia che resta sul territorio — vale comunque.

Chi promette cifre precise a dieci anni non sta facendo informazione: sta facendo pubblicità.','Domande','Paolo Bertacca','https://images.pexels.com/photos/16427010/pexels-photo-16427010.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',10,false,'published',101,'2026-11-28T18:18:36.984Z','2026-11-28T18:18:36.984Z');
INSERT INTO articles (id,title,subtitle,content,category,author,image_url,page_number,is_featured,status,views,published_at,created_at) VALUES (74,'Il calendario del mese: assemblea, sportello e serata a Montemagno','Tutti gli appuntamenti della comunità, con orari e luoghi. Ingresso libero, soci e non soci.','Ecco gli appuntamenti del mese. Segnateveli, perché il passaparola funziona meglio degli avvisi.

Assemblea ordinaria dei soci: ultimo giovedì del mese, ore 18:30, sala consiliare del Municipio. All''ordine del giorno lo stato degli impianti pubblici, la ripartizione degli incentivi e le proposte dei soci. Il verbale sarà pubblicato entro tre giorni.

Consiglio direttivo: primo martedì del mese, ore 18. Seduta aperta ai soci come osservatori.

Sportello energia: ogni martedì e giovedì dalle 15 alle 18, cortile interno del Municipio. Sabato mattina gazebo in piazza, dalle 9 alle 12.

Serata informativa a Montemagno: venerdì, ore 21, sala della Pro Loco. Intervengono un tecnico del GSE e un socio produttore della frazione. Si parla di tetti, costi e tempi reali.

Scuole: secondo incontro del laboratorio sui consumi con le classi terze. Le famiglie ricevono la scheda da compilare a casa.

Per segnalare un appuntamento scrivete a redazione@versiliawatt.it. Il calendario si aggiorna anche sul gazzettino.','Vita locale','Redazione Versilia Watt','https://images.pexels.com/photos/18745912/pexels-photo-18745912.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',11,false,'published',152,'2026-11-28T18:18:36.986Z','2026-11-28T18:18:36.986Z');
INSERT INTO articles (id,title,subtitle,content,category,author,image_url,page_number,is_featured,status,views,published_at,created_at) VALUES (75,'Montemagno, il sole arriva in collina: il progetto pilota','Dieci tetti, una scuola e la Pro Loco: la frazione che sperimenta la condivisione su scala di quartiere.','A Montemagno il progetto entra nella fase operativa. Dieci tetti privati hanno dato la disponibilità, la Pro Loco mette a disposizione la sala e la scuola partecipa con due classi.

L''obiettivo è sperimentare la condivisione su scala di quartiere: poche utenze, tetti ampi, esposizione ottima. «Se funziona qui, possiamo replicarlo in tutte le frazioni collinari», spiega il referente del progetto.

I primi numeri sono incoraggianti: la contemporaneità tra produzione e consumi è più alta della media, perché molte famiglie consumano a casa durante il giorno. Lo sportello ha già raccolto quaranta richieste di informazioni.

Il progetto prevede anche una parte didattica: i ragazzi delle classi coinvolte misureranno i consumi della scuola e proporranno interventi. Le loro conclusioni saranno pubblicate sul gazzettino.

L''assemblea di frazione è aperta a tutti: chi ha un tetto e vuole capire se è adatto può portare le foto e parlarne con i tecnici.','Territorio','Chiara Del Freo','https://images.pexels.com/photos/36713237/pexels-photo-36713237.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',11,false,'published',197,'2026-11-28T18:18:36.987Z','2026-11-28T18:18:36.987Z');
INSERT INTO articles (id,title,subtitle,content,category,author,image_url,page_number,is_featured,status,views,published_at,created_at) VALUES (76,'Fotovoltaico: vantaggi concreti, nuovi materiali e guida pratica alla scelta','Dai rendimenti del 22-24% delle celle TOPCon alle tegole solari per i centri storici: cosa cambia davvero, e come scegliere l''impianto giusto.','Negli ultimi anni il settore del fotovoltaico ha vissuto una vera rivoluzione tecnologica. Installare un impianto solare oggi non significa più soltanto fare una scelta ecologica, ma compiere un investimento altamente redditizio, supportato da tecnologie sempre più efficienti e integrate nell''architettura domestica. In questa guida scopriamo i benefici reali, le innovazioni nei materiali e i criteri fondamentali per scegliere l''impianto giusto.

1. I vantaggi concreti: perché conviene oggi

Passare al solare porta benefici tangibili fin dal primo giorno di attivazione:

• Taglio immediato della bolletta: Produrre energia in autonomia riduce drasticamente il prelievo dalla rete elettrica. Abbinando un sistema di accumulo (batterie), è possibile raggiungere un''indipendenza energetica fino al 70-80%.

• Guadagno dall''energia non consumata: L''energia prodotta in eccesso e immessa in rete viene valorizzata economicamente (tramite il Ritiro Dedicato del GSE) oppure può essere condivisa all''interno di una Comunità Energetica Rinnovabile (CER), generando ulteriori incentivi ventennali.

• Aumento del valore dell''immobile: Una casa dotata di impianto fotovoltaico migliora la propria classe energetica, risultando più appetibile sul mercato immobiliare e più facile da vendere o affittare.

• Detrazioni fiscali e incentivi: L''installazione rientra nelle agevolazioni previste per la riqualificazione energetica e la ristrutturazione edilizia, permettendo di recuperare una parte significativa della spesa iniziale in pochi anni.

2. I nuovi materiali e le tecnologie di ultima generazione

La ricerca scientifica ha superato i limiti del silicio tradizionale, introducendo materiali più performanti, flessibili ed esteticamente gradevoli:

• Celle TOPCon e HJT (Eterogiunzione): Sono l''evoluzione del silicio monocristallino. Offrono rendimenti superiori al 22-24%, soffrono meno il caldo estivo (mantenendo alta la produzione anche ad agosto) e catturano meglio la luce diffusa nelle giornate nuvolose.

• Pannelli Bifacciali: Grazie a un doppio strato di vetro trasparente, assorbono la luce solare sia dalla parte superiore sia da quella inferiore (sfruttando il riflesso del tetto o del pavimento), aumentando la resa complessiva fino al 10-15%.

• Perovskite e celle Tandem: Rappresentano la frontiera più avanzata. La perovskite è un materiale leggero, economico e altamente sensibile a diverse lunghezze d''onda della luce. Combinata con il silicio (celle tandem), permette di superare la soglia record del 30% di efficienza.

• Fotovoltaico architettonico (BIPV) e tegole solari: Per chi vive in centri storici o ha vincoli paesaggistici, esistono oggi tegole in terracotta o ardesia con celle integrate invisibili e pannelli colorati che si fondono perfettamente con il tetto.

• Pellicole fotovoltaiche flessibili (OPV): Pannelli ultrasottili e leggerissimi, ideali per superfici curve, pensiline, camper o tetti che non possono sopportare il peso delle strutture tradizionali.

3. Consigli pratici su cosa scegliere

Per evitare errori e massimizzare il ritorno sull''investimento, ecco gli aspetti chiave da valutare prima dell''acquisto:

• Dimensiona l''impianto sui tuoi consumi reali: Non puntare solo alla potenza massima. Analizza le tue bollette dell''ultimo anno (consumo annuo in kWh) e considera eventuali acquisti futuri, come una pompa di calore o un''auto elettrica. Per una famiglia media italiana, una potenza tra 4,5 kW e 6 kW è spesso la scelta più equilibrata.

• Valuta attentamente le batterie di accumulo: Se passi gran parte della giornata fuori casa e consumi elettricità soprattutto la sera, la batteria è indispensabile. Preferisci la tecnologia Litio-Ferro-Fosfato (LFP): è più sicura, non contiene cobalto e garantisce oltre 6.000 cicli di carica (più di 15 anni di vita utile).

• Scegli l''inverter giusto e gli ottimizzatori: L''inverter è il cuore dell''impianto. Se il tuo tetto ha comignoli, alberi o abbaini che creano ombre durante il giorno, chiedi all''installatore di inserire gli ottimizzatori di potenza: evitano che l''ombra su un singolo pannello rallenti la produzione di tutta la stringa.

• Controlla le garanzie (non solo sul prodotto): Verifica che ci siano due garanzie distinte: quella sul prodotto (almeno 12-15 anni contro difetti di fabbricazione) e quella sulla resa lineare (che assicura che dopo 25-30 anni il pannello produca ancora almeno l''85-87% della potenza originale).

• Affidati a installatori certificati: Un ottimo pannello montato male rende poco e può causare infiltrazioni. Richiedi sempre un sopralluogo tecnico (non solo un preventivo online) e verifica che l''azienda gestisca anche le pratiche burocratiche di allaccio con il distributore di rete e il GSE.','Fotovoltaico','Redazione Versilia Watt','https://images.pexels.com/photos/12243093/pexels-photo-12243093.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',3,false,'published',0,'2026-11-29T14:51:48.129Z','2026-11-29T14:51:48.129Z');
INSERT INTO articles (id,title,subtitle,content,category,author,image_url,page_number,is_featured,status,views,published_at,created_at) VALUES (77,'Come funzionano i soldi in una CER: numeri, guadagni e risparmi reali','Le bollette non cambiano: il movimento economico corre su un binario parallelo, gestito dal GSE, che premia per 20 anni ogni kWh prodotto e consumato nello stesso momento. Ecco i conti, con due esempi concreti.','Quando si parla di Comunità Energetiche Rinnovabili (CER), la domanda più frequente è sempre la stessa: "In concreto, quanto si guadagna e quanto si risparmia?". A differenza di quanto molti pensano, una CER non modifica le bollette tradizionali: ogni membro continua a pagare il proprio fornitore come ha sempre fatto. Il movimento economico avviene su un binario parallelo, gestito dal GSE (Gestore dei Servizi Energetici), che premia per 20 anni ogni singolo kilowattora (kWh) prodotto e consumato contemporaneamente all''interno della stessa cabina primaria.

Vediamo nel dettaglio come si muove il denaro per i due protagonisti principali della comunità, con esempi pratici basati sulle tariffe medie italiane.

Parte 1: Chi mette a disposizione i pannelli (Il Produttore / Prosumer)

Chi installa un nuovo impianto fotovoltaico e lo mette a disposizione della CER ha tre fonti di guadagno distinte che si sommano tra loro:

1. Risparmio in bolletta (Autoconsumo fisico): L''energia consumata direttamente in casa mentre i pannelli producono non passa dalla rete e non viene pagata in bolletta (valore medio: circa 0,25 € - 0,30 € per kWh risparmiato).

2. Vendita dell''energia alla rete (Ritiro Dedicato): Tutta l''energia prodotta in eccesso e immessa in rete viene pagata dal GSE al prezzo di mercato zonale (valore medio indicativo: circa 0,09 € - 0,11 € per kWh).

3. Incentivo CER sull''energia condivisa: Se l''energia immessa in rete viene consumata nella stessa ora da altri membri della CER, il GSE riconosce un premio extra (tariffa incentivante + valorizzazione arera) che si aggira mediamente tra 0,10 € e 0,13 € per kWh condiviso (a seconda della potenza dell''impianto e della zona geografica). Questo premio entra nelle casse della CER e viene ripartito secondo lo statuto (solitamente il 50-70% va al produttore).

Esempio pratico: Famiglia Rossi con impianto da 6 kW

• Produzione annua dell''impianto: 7.200 kWh.

• Autoconsumo diretto (30%): 2.160 kWh → Risparmio in bolletta: ~580 €/anno (a 0,27 €/kWh).

• Energia immessa in rete (70%): 5.040 kWh → Vendita al GSE: ~504 €/anno (a 0,10 €/kWh).

• Quota condivisa con la CER (ipotizziamo l''80% dell''immesso, pari a 4.032 kWh): L''incentivo totale generato è di circa 480 € (a 0,12 €/kWh). Se lo statuto assegna il 60% al produttore, la famiglia incassa altri ~288 €/anno esentasse.

• Totale beneficio annuo per chi ha i pannelli: ~1.372 € all''anno (a cui si aggiunge la detrazione fiscale IRPEF del 50% sul costo d''acquisto dell''impianto).

Parte 2: Chi preleva energia senza pannelli (Il Consumatore / Consumer)

Chi vive in affitto, in un condominio o non può installare pannelli partecipa come semplice consumatore. Non deve sostenere alcun costo di installazione né cambiare fornitore di luce: il suo unico compito è spostare i consumi (lavatrice, lavastoviglie, forno, ricarica auto) nelle ore centrali della giornata (tra le 10:00 e le 16:00), quando gli impianti della CER stanno producendo al massimo.

Per ogni kWh che il consumatore preleva dalla rete in sincronia con la produzione degli impianti della CER, si attiva l''incentivo statale. Lo statuto della comunità destina solitamente al consumatore una quota compresa tra il 20% e il 40% del premio incassato dal GSE, sotto forma di bonifico annuale o semestrale.

Esempio pratico: Famiglia Bianchi in appartamento

• Consumo elettrico annuo: 3.000 kWh (spesa media in bolletta: circa 850 €/anno).

• Consumo sincronizzato con il sole (50% del totale): 1.500 kWh consumati di giorno mentre gli impianti della CER immettono energia in rete.

• Incentivo generato: 1.500 kWh × 0,12 €/kWh = 180 € totali riconosciuti dal GSE alla comunità.

• Quota riconosciuta al consumatore (ipotizziamo il 35%): La famiglia riceve un bonifico diretto di ~63 €/anno (esentasse).

• Cosa succede se i consumi sono più alti (es. pompa di calore o auto elettrica)? Se il consumo annuo sale a 6.000 kWh e 3.500 kWh vengono concentrati di giorno, il rimborso sale a circa 147 €/anno, riducendo sensibilmente il peso della bolletta senza aver speso un euro per l''impianto.

In sintesi: un circolo virtuoso locale

Il meccanismo economico della CER trasforma un costo (la bolletta) in una risorsa condivisa sul territorio:

• Chi produce ammortizza l''investimento dei pannelli 2 o 3 anni prima rispetto a chi non fa parte di una CER.

• Chi consuma ottiene un "cashback" annuale a costo zero semplicemente cambiando le proprie abitudini orarie.

• La comunità trattiene una piccola percentuale (spesso il 10-15%) per coprire le spese amministrative e finanziare progetti sociali o ambientali nel proprio Comune.','Risparmio','Redazione Versilia Watt','https://images.pexels.com/photos/17762230/pexels-photo-17762230.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',4,false,'published',0,'2026-11-29T14:51:48.131Z','2026-11-29T14:51:48.131Z');

SELECT setval(pg_get_serial_sequence('articles','id'), (SELECT GREATEST(COALESCE(MAX(id),1),1) FROM articles));
SELECT setval(pg_get_serial_sequence('comments','id'), (SELECT GREATEST(COALESCE(MAX(id),1),1) FROM comments));
SELECT setval(pg_get_serial_sequence('members','id'), (SELECT GREATEST(COALESCE(MAX(id),1),1) FROM members));

-- Totale: 29 articoli (di cui 2 bozze), 0 commenti, 0 soci