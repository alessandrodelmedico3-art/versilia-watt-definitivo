# Pubblicare Versilia Watt — guida passo passo

Tempo: **20–30 minuti**. Costo: **0 €**.
Serve solo: un browser e un indirizzo email. **Nessun programma da installare.**

Quello che faremo:

1. **Neon** — crea il database (dove vivono articoli e soci). Gratis.
2. **GitHub** — carica il codice online. Gratis.
3. **Vercel** — mette il sito su internet e gli dà un indirizzo. Gratis.

---

## Passo 1 — Il database su Neon

1. Vai su **https://neon.com** (o neon.tech) → **Sign up** → registrati con Google o con l'email.
2. Nella schermata iniziale crea un progetto:
   - **Project name**: `versilia-watt`
   - **Region**: `AWS eu-central-1` (Francoforte) o `eu-south-1` (Milano, se disponibile)
   - **Postgres version**: quella proposta
3. Ti compare un riquadro con la **connection string**. Ha questa forma:

   ```
   postgresql://utente:password@ep-qualcosa-123456.eu-central-1.aws.neon.tech/neondb?sslmode=require
   ```

   **Copiala e incollala in un file di testo**: ti servirà due volte. Trattala come una password.

4. Nel menù a sinistra apri **SQL Editor**.
5. Apri il file **`neon-setup.sql`** (lo scarichi dal sito, pagina `/download`), seleziona tutto il testo con
   `Ctrl+A` e copialo.
6. Incollalo nell'editor SQL di Neon e premi **Run**.
7. Controlla il risultato: in **Tables** (menù a sinistra) devono comparire tre tabelle:
   `articles`, `comments`, `members`.
   Per verificare i contenuti, incolla questa riga e premi Run:

   ```sql
   SELECT count(*) FROM articles;
   ```

   Deve rispondere **29**.

Il database è pronto: 27 articoli pubblicati, 2 bozze, tabelle per commenti e soci.

---

## Passo 2 — Il codice su GitHub

Serve un contenitore online per il progetto: GitHub è gratuito.

1. Vai su **https://github.com** → **Sign up** (se non hai un account) e conferma l'email.
2. In alto a destra: **+** → **New repository**.
   - **Repository name**: `versilia-watt`
   - spunta **Public** (o Private, funziona uguale)
   - **non** aggiungere README, `.gitignore` o licenza
   - premi **Create repository**
3. Nella pagina che appare clicca **uploading an existing file**.
4. Estrai sul PC lo ZIP **`versilia-watt-completo.zip`** (pagina `/download`). Ottieni una cartella con dentro `src`, `public`, `scripts`, `package.json`, ecc.
5. Trascina nella pagina di GitHub **il contenuto della cartella** (non la cartella stessa): tutti i file e le sottocartelle. La pagina di caricamento accetta il trascinamento da Esplora file / Finder.
   - **Non** caricare `node_modules` né `.next` (non ci sono nello ZIP: sono esclusi apposta).
6. In basso premi **Commit changes**.
7. Attendi la fine del caricamento: nella pagina del repository devi vedere `src`, `public`, `package.json`.

---

## Passo 3 — Il sito su Vercel

1. Vai su **https://vercel.com** → **Sign up** → scegli **Continue with GitHub** (così i due si collegano da soli).
2. Premi **Add New… → Project**.
3. Nella lista compare `versilia-watt`: premi **Import**.
4. Prima di premere Deploy, apri **Environment Variables** e aggiungi due voci:

   | Name | Value |
   |---|---|
   | `DATABASE_URL` | la connection string copiata al passo 1 |
   | `AUTH_SECRET` | una stringa lunga a caso, es. `vw-2026-cambiami-questa-chiave-segreta-98f3a` |

   Per ognuna: scrivi il nome, incolla il valore, premi **Add**.
5. Premi **Deploy** e attendi 1–2 minuti.

Alla fine ottieni un indirizzo tipo `https://versilia-watt.vercel.app`: **il giornale è online**.

---

## Passo 4 — Controlli (5 minuti)

Apri l'indirizzo e verifica:

- [ ] `/api/health` → deve mostrare `{"ok":true}`
- [ ] la home mostra la copertina con l'illustrazione del quartiere energetico
- [ ] sfogliando con le frecce `←` `→` vedi le facciate
- [ ] pagina 3 (Fotovoltaico) e pagina 4 (Risparmio) hanno i nuovi articoli lunghi
- [ ] `/fotovoltaico` e `/nasce-la-cer` mostrano le pagine del sito
- [ ] **Iscriviti**: prova con un'email di test, deve dire "Iscrizione completata"
- [ ] `/download` e `/scarica`: i file si scaricano
- [ ] `/stampa` → Stampa → **Salva come PDF**: ottieni il fascicolo

Se qualcosa non funziona, la tabella dei problemi è in fondo a `DEPLOY.md`.

---

## Passo 5 — Facoltativo: il dominio tuo

Solo se vuoi `versiliawatt.it` invece di `versilia-watt.vercel.app`:

1. Compra il dominio (circa 10–15 €/anno) su un registrar, es. **Aruba**, **Namecheap**, **Cloudflare**.
2. Su Vercel: **Settings → Domains → Add**, scrivi il dominio.
3. Vercel ti mostra due record DNS da copiare nel pannello del registrar.
4. Attendi da 10 minuti a qualche ora. Il certificato HTTPS è automatico.

**Non è necessario** per iniziare: il sito funziona gratis anche senza dominio.

---

## Dopo la pubblicazione

- **Scrivere**: il pulsante **Redazione** apre l'editor. Le modifiche vanno online subito.
- **Backup**: ogni tanto scarica `/download/versilia-watt-contenuti.sql` e conservalo. È l'unica copia dei testi oltre al database.
- **Aggiornare il sito**: se modifichi il codice, ricarica i file su GitHub; Vercel ripubblica da solo.
- **Piano gratuito Neon**: il database va "in pausa" dopo giorni di inattività e si risveglia alla prima visita (qualche secondo di attesa). Per un'associazione va benissimo.

---

## Se qualcosa va storto

| Messaggio | Cosa fare |
|---|---|
| `/api/health` mostra `{"ok":false}` | `DATABASE_URL` errata: ricontrolla la stringa, soprattutto `?sslmode=require` |
| `relation "articles" does not exist` | il file `neon-setup.sql` non è stato eseguito: ripeti il passo 1.6 |
| Le pagine sono vuote | stesso motivo: controlla `SELECT count(*) FROM articles;` |
| Errore 500 su Vercel | manca una variabile: **Settings → Environment Variables**, poi **Redeploy** |
| Login non resta attivo | manca `AUTH_SECRET`: aggiungila e ripubblica |
| Il sito si apre lento la prima volta | il database Neon era in pausa: si risveglia da solo |
