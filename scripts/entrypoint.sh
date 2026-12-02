#!/bin/sh
set -e

if [ -z "$DATABASE_URL" ]; then
  echo "ERRORE: la variabile DATABASE_URL non è impostata." >&2
  exit 1
fi

if [ -z "$AUTH_SECRET" ]; then
  echo "ATTENZIONE: AUTH_SECRET non impostata, uso un valore temporaneo." >&2
fi

# Configurazione Drizzle generata a runtime: usa la DATABASE_URL dell'ambiente,
# senza toccare drizzle.config.json del progetto.
cat > /tmp/drizzle.runtime.json <<JSON
{"dialect":"postgresql","schema":"./src/db/schema.ts","dbCredentials":{"url":"$DATABASE_URL"}}
JSON

echo "Applico lo schema al database…"
npx drizzle-kit push --config=/tmp/drizzle.runtime.json || {
  echo "Schema non applicato: controllo la connessione al database." >&2
  exit 1
}

echo "Avvio del server…"
exec npm start
