"use client";

import NewspaperPage from "@/components/NewspaperPage";
import type { Article } from "@/lib/types";
import { TOTAL_PAGES } from "@/lib/types";

// La stampa parte dalla prima pagina (niente Sommario).
const PAGINE = Array.from({ length: TOTAL_PAGES - 1 }, (_, i) => i + 1);

interface Props {
  articles: Article[];
  editionDate: Date;
  editionNumber: number;
}

// I gestori di eventi vivono qui, nel componente client: il server passa solo dati.
export default function PrintSheets({ articles, editionDate, editionNumber }: Props) {
  return (
    <div className="space-y-4">
      {PAGINE.map((n) => (
        <div
          key={n}
          className="print-sheet mx-auto w-full max-w-[820px] overflow-hidden bg-[#faf5e8] shadow-[0_14px_30px_-22px_rgba(43,33,26,0.6)]"
          style={{ aspectRatio: "1 / 1.414" }}
        >
          <NewspaperPage
            pageNumber={n}
            articles={articles}
            editionDate={editionDate}
            editionNumber={editionNumber}
            onOpenArticle={() => undefined}
            onJumpToPage={() => undefined}
          />
        </div>
      ))}
    </div>
  );
}
