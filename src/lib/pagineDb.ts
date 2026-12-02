import { eq } from "drizzle-orm";
import { db } from "@/db";
import { pages } from "@/db/schema";
import { getSitoPage, type SitoPagina, type SitoSection } from "@/lib/pagineSito";

// Legge una pagina dal database; se non c'è (o il database non risponde)
// usa il testo presente nel codice come riserva, così il sito non resta mai vuoto.
export async function paginaDaDb(slug: string): Promise<SitoPagina | undefined> {
  const dalCodice = getSitoPage(slug);

  try {
    const [riga] = await db.select().from(pages).where(eq(pages.slug, slug)).limit(1);
    if (!riga) return dalCodice;

    let sezioni: SitoSection[] = [];
    try {
      const v = JSON.parse(riga.sections);
      if (Array.isArray(v)) sezioni = v as SitoSection[];
    } catch {
      sezioni = [];
    }

    let bullets: { title: string; text: string }[] | undefined;
    try {
      const v = JSON.parse(riga.bullets);
      if (Array.isArray(v) && v.length > 0) bullets = v as { title: string; text: string }[];
    } catch {
      bullets = undefined;
    }

    return {
      ...(dalCodice ?? { slug, label: riga.label }),
      slug: riga.slug,
      label: riga.label,
      kicker: riga.kicker || dalCodice?.kicker || "",
      title: riga.title,
      intro: riga.intro,
      sections: sezioni.length > 0 ? sezioni : (dalCodice?.sections ?? []),
      bullets: bullets ?? dalCodice?.bullets,
      closing: riga.closing || dalCodice?.closing,
    };
  } catch {
    return dalCodice;
  }
}
