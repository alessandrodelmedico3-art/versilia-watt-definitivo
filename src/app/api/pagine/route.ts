import { NextResponse } from "next/server";
import { asc, eq } from "drizzle-orm";
import { db } from "@/db";
import { pages } from "@/db/schema";
import { redazioneAutenticata } from "@/lib/redazione";

export const dynamic = "force-dynamic";

type Sezione = { h: string; p: string[] };
type Riquadro = { title: string; text: string };

function leggiSezioni(json: string): Sezione[] {
  try {
    const v = JSON.parse(json);
    return Array.isArray(v) ? (v as Sezione[]) : [];
  } catch {
    return [];
  }
}

// Elenco delle pagine modificabili, con i testi completi.
export async function GET() {
  if (!(await redazioneAutenticata())) {
    return NextResponse.json({ error: "Non autorizzato" }, { status: 401 });
  }

  const righe = await db.select().from(pages).orderBy(asc(pages.id));
  return NextResponse.json({
    pagine: righe.map((r) => ({
      slug: r.slug,
      label: r.label,
      kicker: r.kicker,
      titolo: r.title,
      intro: r.intro,
      closing: r.closing,
      sezioni: leggiSezioni(r.sections),
      aggiornata: r.updatedAt,
    })),
  });
}

// Salva titolo, introduzione, chiusura e sezioni di una pagina.
export async function PUT(req: Request) {
  if (!(await redazioneAutenticata())) {
    return NextResponse.json({ error: "Non autorizzato" }, { status: 401 });
  }

  const body = await req.json().catch(() => ({}));
  const slug = String(body.slug ?? "").trim();
  const titolo = String(body.titolo ?? "").trim();
  const intro = String(body.intro ?? "").trim();
  const closing = String(body.closing ?? "").trim();
  const sezioni = Array.isArray(body.sezioni) ? (body.sezioni as Sezione[]) : null;

  if (!slug) return NextResponse.json({ error: "Pagina non indicata." }, { status: 400 });
  if (titolo.length < 3) {
    return NextResponse.json({ error: "Il titolo deve avere almeno 3 caratteri." }, { status: 400 });
  }
  if (sezioni) {
    for (const s of sezioni) {
      if (!s?.h || !Array.isArray(s.p)) {
        return NextResponse.json({ error: "Sezione non valida: serve un titolo e un testo." }, { status: 400 });
      }
    }
  }

  const [aggiornata] = await db
    .update(pages)
    .set({
      title: titolo,
      intro,
      closing,
      ...(sezioni ? { sections: JSON.stringify(sezioni) } : {}),
      updatedAt: new Date(),
    })
    .where(eq(pages.slug, slug))
    .returning({ slug: pages.slug, updatedAt: pages.updatedAt });

  if (!aggiornata) {
    return NextResponse.json({ error: "Pagina non trovata." }, { status: 404 });
  }

  return NextResponse.json({ ok: true, slug: aggiornata.slug, aggiornata: aggiornata.updatedAt });
}
