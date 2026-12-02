# Pubblicare Versilia Watt

Il gazzettino è un'applicazione Next.js + PostgreSQL: per essere online le servono **due cose**:
un **database PostgreSQL** e un **host** che esegua Node.js. Entrambi richiedono un tuo account:
nessun servizio può essere attivato al posto tuo.

Tempo indicativo: **15–30 minuti**. Costo iniziale: **0 €** con i piani gratuiti.

---

## Prima di iniziare: cosa ti serve

- l'archivio del progetto (`versilia-watt-progetto.zip`) oppure il repository su GitHub
- un account su un servizio di database: **Neon**, **Supabase** o **Railway**
- un account su un host: **Vercel** (consigliato) oppure un server con Docker

---

## Strada A — Vercel + Neon (consigliata, gratuita)

### 1. Crea il database

1. Registrati su **neon.tech** e crea un progetto.
2. Copia la **connection string** che somiglia a:
   `postgresql://utente:password@ep-xxx.eu-central-1.aws.neon.tech/neondb?sslmode=require`

### 2. Prepara il database (dal tuo computer)

```bash
# nella cartella del progetto
echo 'DATABASE_URL="postgresql://…la-tua-stringa…"' > .env
npm install
npx drizzle-kit push        # crea le tabelle
node scripts/seed.mjs       # facoltativo: carica i contenuti attuali
```

Se hai un backup dei testi, ripristinalo prima del seed:

```bash
psql "$DATABASE_URL" -f versilia-watt-AAAA-MM-GG.sql
```

### 3. Metti il codice online

1. Crea un repository su **GitHub** e carica la cartella del progetto
   (escludi `node_modules`, `.next` e `.env`).
2. Su **vercel.com** scegli *Add New → Project* e importa il repository.
3. In *Environment Variables* aggiungi:

| Nome | Valore |
|---|---|
| `DATABASE_URL` | la connection string di Neon |
| `AUTH_SECRET` | una chiave segreta, es. `openssl rand -hex 32` |

4. Premi **Deploy**. Dopo 1–2 minuti il sito è online su
   `https://versilia-watt.vercel.app`.

### 4. Dominio personalizzato (facoltativo)

In Vercel: *Settings → Domains → Add*, poi inserisci il dominio (es.
`versiliawatt.it`) e configura i DNS come indicato. Il certificato HTTPS è automatico.

---

## Strada B — un tuo server con Docker

Nella cartella sono presenti `Dockerfile`, `docker-compose.yml` e
`scripts/entrypoint.sh`. Su una macchina con Docker installato:

```bash
# 1. imposta la chiave di sessione
echo "AUTH_SECRET=$(openssl rand -hex 32)" > .env.docker

# 2. avvia database + applicazione
docker compose up -d --build

# 3. apri il sito
# http://IP-del-server:3000
```

Al primo avvio il container crea le tabelle automaticamente. Per caricare i contenuti:

```bash
docker compose exec app node scripts/seed.mjs
```

Per il dominio e HTTPS metti davanti **Caddy** o **Nginx** con certbot: Caddy è il più rapido
(gestisce i certificati da solo).

---

## Strada C — un host Node.js qualsiasi

Requisiti: Node.js 20+, PostgreSQL raggiungibile, variabili `DATABASE_URL` e `AUTH_SECRET`.

```bash
npm ci
npx drizzle-kit push
npm run build
npm start          # in ascolto sulla porta 3000 (variabile PORT)
```

Con **PM2** per tenerlo attivo:

```bash
npm i -g pm2
pm2 start "npm start" --name versilia-watt
pm2 save && pm2 startup
```

---

## Controlli dopo la pubblicazione

1. `https://tuo-dominio/api/health` deve rispondere `{"ok":true}`
2. Apri la home: la copertina deve caricarsi con le immagini
3. Sfoglia con `→` e apri un articolo
4. Prova **Iscriviti** con un'email di test
5. Apri `/scarica`: i pulsanti devono salvare i file (su un dominio pubblico il blocco
   dell'anteprima non esiste più)
6. Apri `/stampa` e genera il PDF

---

## Cose da sapere

- **Le immagini stanno in `public/`**: viaggiano con il codice, nessun servizio esterno.
- **I font** arrivano da Google Fonts via CSS: servono solo per la resa grafica, il sito
  funziona anche se vengono bloccati (usa i font di sistema).
- **Backup**: dopo la pubblicazione, scarica periodicamente il file SQL da `/scarica` e
  conservalo. È l'unica copia dei testi oltre al database.
- **Sicurezza**: `AUTH_SECRET` va cambiata rispetto al valore di esempio; le password dei soci
  sono salvate come hash scrypt, mai in chiaro.
- **Costi**: Neon e Vercel hanno piani gratuiti adatti a un'associazione; il database gratuito
  può "sospendersi" dopo giorni di inattività e si risveglia alla prima richiesta.
- **Aggiornamenti**: per modificare i testi usa la Redazione; per modificare il codice
  aggiorna il repository e Vercel ripubblica da solo.

---

## Se qualcosa non funziona

| Sintomo | Causa probabile | Rimedio |
|---|---|---|
| `{"ok":false}` su `/api/health` | `DATABASE_URL` errata o database spento | ricontrolla la stringa e che il progetto Neon sia attivo |
| `relation "articles" does not exist` | manca `drizzle-kit push` | eseguilo con la `DATABASE_URL` di produzione |
| Pagine vuote | database senza contenuti | `node scripts/seed.mjs` o ripristino del backup SQL |
| Login non resta attivo | `AUTH_SECRET` mancante | aggiungila e ripubblica |
| Errore 500 su Vercel | variabili non impostate | *Settings → Environment Variables*, poi *Redeploy* |

Versilia Watt — Comunità Ecologica di Camaiore
Prudici, condividi, risparmia.
