"use client";

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="bg-[#566b3f] px-4 py-2 text-[10px] font-semibold tracking-[0.18em] uppercase text-[#faf5e8] hover:bg-[#3d4d2c]"
    >
      Stampa / Salva PDF
    </button>
  );
}
