"use client";

import { useEffect, useState } from "react";
import type { Article } from "@/lib/types";
import { AUTHORS, CATEGORIES, PAGES } from "@/lib/types";
import EditorPagine from "./EditorPagine";

interface Props {
  articles: Article[];
  onClose: () => void;
  onChanged: () => void;
  /** Articolo da caricare subito nell'editor (arrivando da /redazione/contenuti). */
  initialEditId?: number | null;
}

interface FormState {
  id: number | null;
  title: string;
  subtitle: string;
  content: string;
  category: string;
  author: string;
  imageUrl: string;
  pageNumber: number;
  isFeatured: boolean;
  status: "draft" | "published";
}

const EMPTY: FormState = {
  id: null,
  title: "",
  subtitle: "",
  content: "",
  category: "Politica",
  author: AUTHORS[0],
  imageUrl: "",
  pageNumber: 1,
  isFeatured: false,
  status: "published",
};

export default function AdminPanel({ articles, onClose, onChanged, initialEditId = null }: Props) {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [saving, setSaving] = useState(false);
  const [filter, setFilter] = useState<"all" | "published" | "draft">("all");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setSuccess("");
  };

  const edit = (a: Article) => {
    setForm({
      id: a.id,
      title: a.title,
      subtitle: a.subtitle ?? "",
      content: a.content,
      category: a.category,
      author: a.author,
      imageUrl: a.imageUrl ?? "",
      pageNumber: a.pageNumber,
      isFeatured: a.isFeatured,
      status: a.status === "draft" ? "draft" : "published",
    });
    setError("");
    setSuccess("");
  };

  // Arrivo da /redazione/contenuti: apre già l'articolo scelto.
  useEffect(() => {
    if (initialEditId === null) return;
    const trovato = articles.find((a) => a.id === initialEditId);
    if (trovato) edit(trovato);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialEditId]);

  const save = async (status: "draft" | "published") => {
    if (!form.title.trim()) {
      setError("Il titolo è obbligatorio, anche per una bozza.");
      return;
    }
    if (status === "published" && !form.content.trim()) {
      setError("Per pubblicare serve anche il testo dell'articolo.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      const payload = {
        title: form.title.trim(),
        subtitle: form.subtitle.trim(),
        content: form.content.trim(),
        category: form.category,
        author: form.author,
        imageUrl: form.imageUrl.trim(),
        pageNumber: form.pageNumber,
        isFeatured: form.isFeatured,
        status,
      };
      const res = await fetch(
        form.id ? `/api/articles/${form.id}` : "/api/articles",
        {
          method: form.id ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      if (!res.ok) throw new Error("Errore");
      setSuccess(
        status === "draft"
          ? "Bozza salvata: la pubblichi quando vuoi, anche tra giorni."
          : form.id
            ? "Articolo aggiornato e online."
            : "Articolo pubblicato: è già nel gazzettino."
      );
      setForm(EMPTY);
      onChanged();
    } catch {
      setError("Impossibile salvare. Riprova.");
    } finally {
      setSaving(false);
    }
  };

  const remove = async (a: Article) => {
    if (!confirm(`Eliminare l'articolo "${a.title}"?`)) return;
    try {
      await fetch(`/api/articles/${a.id}`, { method: "DELETE" });
      if (form.id === a.id) setForm(EMPTY);
      onChanged();
    } catch {
      setError("Impossibile eliminare.");
    }
  };

  const inputCls =
    "w-full border border-[#2b211a]/30 bg-transparent px-3 py-2 font-sans text-sm outline-none placeholder:text-[#574a3f]/50 focus:border-[#566b3f]";

  return (
    <div
      className="fixed inset-0 z-[110] flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        className="animate-modal-in paper-texture flex max-h-[94vh] w-full max-w-4xl flex-col overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#2b211a]/20 px-5 py-3 sm:px-7">
          <div>
            <h2 className="headline text-2xl font-black">Redazione</h2>
            <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#574a3f]">
              Versilia Watt · pubblica e gestisci gli articoli del gazzettino
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="/codice"
              target="_blank"
              rel="noreferrer"
              className="hidden border border-[#2b211a]/40 px-3 py-1.5 text-[10px] font-semibold tracking-[0.14em] uppercase text-[#2b211a] transition-colors hover:border-[#2b211a] sm:block"
            >
              Codice
            </a>
            <a
              href="/carica"
              target="_blank"
              rel="noreferrer"
              className="hidden border border-[#1B4B8F] bg-[#1B4B8F] px-3 py-1.5 text-[10px] font-semibold tracking-[0.14em] uppercase text-white transition-colors hover:bg-[#153a70] sm:block"
            >
              ⇧ Archivi
            </a>
            <a
              href="/redazione/contenuti"
              target="_blank"
              rel="noreferrer"
              className="hidden border border-[#2b211a]/40 px-3 py-1.5 text-[10px] font-semibold tracking-[0.14em] uppercase text-[#2b211a] transition-colors hover:border-[#2b211a] sm:block"
            >
              Analisi testi
            </a>
            <button
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#2b211a] text-lg text-[#faf5e8] transition-transform hover:scale-105"
              aria-label="Chiudi"
            >
              ×
            </button>
          </div>
        </div>

        <div className="grid flex-1 overflow-hidden md:grid-cols-[1fr_320px]">
          {/* Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              save("published");
            }}
            className="space-y-3 overflow-y-auto px-5 py-4 sm:px-7"
          >
            <div>
              <label className="font-sans text-[10px] font-bold tracking-[0.2em] uppercase text-[#574a3f]">
                Titolo *
              </label>
              <input
                value={form.title}
                onChange={(e) => set("title", e.target.value)}
                placeholder="Titolo dell'articolo"
                className={inputCls}
              />
            </div>
            <div>
              <label className="font-sans text-[10px] font-bold tracking-[0.2em] uppercase text-[#574a3f]">
                Sottotitolo
              </label>
              <input
                value={form.subtitle}
                onChange={(e) => set("subtitle", e.target.value)}
                placeholder="Sottotitolo o sommario"
                className={inputCls}
              />
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div>
                <label className="font-sans text-[10px] font-bold tracking-[0.2em] uppercase text-[#574a3f]">
                  Sezione
                </label>
                <select
                  value={form.category}
                  onChange={(e) => set("category", e.target.value)}
                  className={inputCls}
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="font-sans text-[10px] font-bold tracking-[0.2em] uppercase text-[#574a3f]">
                  Pagina
                </label>
                <select
                  value={form.pageNumber}
                  onChange={(e) => set("pageNumber", Number(e.target.value))}
                  className={inputCls}
                >
                  {PAGES.map((p) => (
                    <option key={p.n} value={p.n}>
                      {p.n} · {p.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="font-sans text-[10px] font-bold tracking-[0.2em] uppercase text-[#574a3f]">
                  Autore
                </label>
                <select
                  value={form.author}
                  onChange={(e) => set("author", e.target.value)}
                  className={inputCls}
                >
                  {AUTHORS.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-end pb-1">
                <label className="flex cursor-pointer items-center gap-2 font-sans text-xs font-semibold">
                  <input
                    type="checkbox"
                    checked={form.isFeatured}
                    onChange={(e) => set("isFeatured", e.target.checked)}
                    className="h-4 w-4 accent-[#566b3f]"
                  />
                  In evidenza (copertina)
                </label>
              </div>
            </div>
            <div>
              <label className="font-sans text-[10px] font-bold tracking-[0.2em] uppercase text-[#574a3f]">
                URL immagine
              </label>
              <input
                value={form.imageUrl}
                onChange={(e) => set("imageUrl", e.target.value)}
                placeholder="https://..."
                className={inputCls}
              />
              {form.imageUrl && (
                <img
                  src={form.imageUrl}
                  alt="Anteprima"
                  className="mt-2 aspect-[16/7] w-full object-cover"
                />
              )}
            </div>
            <div>
              <label className="font-sans text-[10px] font-bold tracking-[0.2em] uppercase text-[#574a3f]">
                Contenuto * (un paragrafo per riga vuota)
              </label>
              <textarea
                value={form.content}
                onChange={(e) => set("content", e.target.value)}
                placeholder="Scrivi qui il testo dell'articolo..."
                rows={9}
                className={`${inputCls} font-serif leading-relaxed`}
              />
            </div>
            {error && (
              <p className="font-sans text-xs font-semibold text-[#566b3f]">
                {error}
              </p>
            )}
            {success && (
              <p className="font-sans text-xs font-semibold text-emerald-700">
                {success}
              </p>
            )}
            <div className="flex flex-wrap items-center gap-2 pb-2">
              <button
                type="submit"
                disabled={saving}
                className="bg-[#566b3f] px-6 py-2.5 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#faf5e8] transition-colors hover:bg-[#3d4d2c] disabled:opacity-50"
              >
                {saving ? "Salvataggio..." : "Pubblica ora"}
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => save("draft")}
                className="border border-[#2b211a]/50 px-5 py-2.5 text-[10px] font-semibold tracking-[0.2em] uppercase transition-colors hover:border-[#2b211a] disabled:opacity-50"
              >
                Salva come bozza
              </button>
              {form.id && (
                <button
                  type="button"
                  onClick={() => setForm(EMPTY)}
                  className="px-3 py-2.5 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#574a3f] underline underline-offset-4 hover:text-[#2b211a]"
                >
                  Nuovo
                </button>
              )}
            </div>
            <p className="pb-2 text-[11px] leading-snug text-[#574a3f] italic">
              Una bozza resta salvata nel database e non compare nel giornale
              finché non premi «Pubblica ora».
            </p>
          </form>

          {/* Article list */}
          <aside className="hidden flex-col border-l border-[#2b211a]/20 md:flex">
            <div className="border-b border-[#2b211a]/15 px-4 py-2.5">
              <details className="mb-2">
                <summary className="cursor-pointer text-[10px] font-bold tracking-[0.2em] uppercase text-[#1B4B8F]">
                  Pagine del sito — modifica tutti i testi
                </summary>
                <EditorPagine />
              </details>
              <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#574a3f]">
                Redazione ({articles.length})
              </p>
              <div className="mt-2 flex gap-1">
                {(
                  [
                    ["all", "Tutti"],
                    ["published", "Online"],
                    ["draft", "Bozze"],
                  ] as const
                ).map(([key, label]) => {
                  const count =
                    key === "all"
                      ? articles.length
                      : articles.filter((a) =>
                          key === "draft"
                            ? a.status === "draft"
                            : a.status !== "draft"
                        ).length;
                  return (
                    <button
                      key={key}
                      onClick={() => setFilter(key)}
                      className={`border px-2 py-1 text-[9px] font-semibold tracking-[0.14em] uppercase transition-colors ${
                        filter === key
                          ? "border-[#2b211a] bg-[#2b211a] text-[#faf5e8]"
                          : "border-[#2b211a]/30 text-[#574a3f] hover:border-[#2b211a]"
                      }`}
                    >
                      {label} {count}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="flex-1 overflow-y-auto">
              {[...articles]
                .filter((a) =>
                  filter === "all"
                    ? true
                    : filter === "draft"
                      ? a.status === "draft"
                      : a.status !== "draft"
                )
                .sort((a, b) => a.pageNumber - b.pageNumber || b.id - a.id)
                .map((a) => (
                  <div
                    key={a.id}
                    className={`group flex items-start gap-2 border-b border-[#2b211a]/10 px-4 py-2.5 ${
                      form.id === a.id ? "bg-[#566b3f]/10" : ""
                    }`}
                  >
                    <button
                      onClick={() => edit(a)}
                      className="flex-1 text-left"
                    >
                      <span className="flex items-center gap-1.5 font-sans text-[9px] font-bold tracking-[0.18em] uppercase text-[#566b3f]">
                        Pag. {a.pageNumber} · {a.category}
                        {a.status === "draft" && (
                          <span className="border border-[#574a3f] px-1 py-px text-[8px] tracking-[0.1em] text-[#574a3f]">
                            BOZZA
                          </span>
                        )}
                      </span>
                      <span className="headline block text-[13px] leading-tight font-bold group-hover:underline">
                        {a.title}
                      </span>
                    </button>
                    <button
                      onClick={() => remove(a)}
                      className="mt-0.5 shrink-0 font-sans text-[11px] text-[#574a3f] transition-colors hover:text-[#566b3f]"
                      aria-label="Elimina"
                    >
                      ✕
                    </button>
                  </div>
                ))}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
