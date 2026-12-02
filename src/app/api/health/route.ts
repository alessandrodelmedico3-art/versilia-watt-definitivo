import { db } from "@/db";
import { sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

// Versione del codice: serve a capire subito quale release è online.
const VERSIONE = "6";

export async function GET() {
  try {
    const esito = await db.execute(sql`select count(*)::int as articoli from articles`);
    const righe = esito.rows as { articoli?: number }[];
    const articoli = righe[0]?.articoli ?? 0;

    return Response.json({
      ok: true,
      versione: VERSIONE,
      articoli,
      pagineAttese: ["/fotovoltaico", "/nasce-la-cer", "/carica", "/download", "/stampa"],
    });
  } catch {
    return Response.json({ ok: false, versione: VERSIONE, errore: "database non raggiungibile" }, { status: 500 });
  }
}
