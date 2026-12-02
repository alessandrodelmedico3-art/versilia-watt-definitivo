"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Selettore sempre visibile: porta al Gazzettino o al Sito.
export default function ModalitaSwitch() {
  const path = usePathname() ?? "/";
  const nelSito = path !== "/" && !path.startsWith("/scarica") && !path.startsWith("/stampa") ? true : path === "/" ? false : true;
  const nelGiornale = !nelSito;

  const base =
    "flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-semibold tracking-[0.16em] uppercase transition-colors";
  const attivo = "bg-[#2b211a] text-[#faf5e8]";
  const inattivo = "text-[#2b211a] hover:bg-[#2b211a]/10";

  return (
    <div className="flex items-center border border-[#2b211a]/40 bg-[#f2ead6]">
      <Link href="/#giornale" aria-current={nelGiornale ? "page" : undefined} className={`${base} ${nelGiornale ? attivo : inattivo}`}>
        📰 Gazzettino
      </Link>
      <span aria-hidden className="h-4 w-px bg-[#2b211a]/25" />
      <Link href="/chi-siamo" aria-current={nelSito ? "page" : undefined} className={`${base} ${nelSito ? attivo : inattivo}`}>
        Sito
      </Link>
    </div>
  );
}
