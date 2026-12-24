"use client";
import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, Heart } from "lucide-react";
import { PRODUCTS } from "@/data";
import { ProductCard } from "@/components";
import { useStore } from "@/store";

function CatalogueInner() {
  const params = useSearchParams();
  const { favorites } = useStore();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<"tout" | "unitaire" | "pack">("tout");
  const [sort, setSort] = useState<"reco" | "prix-asc" | "prix-desc" | "flacons">("reco");
  const [favOnly, setFavOnly] = useState(params.get("favoris") === "1");

  const list = useMemo(() => {
    let l = PRODUCTS.filter((p) =>
      (cat === "tout" || p.category === cat) &&
      (!favOnly || favorites.includes(p.slug)) &&
      (p.name + " " + p.short + " " + p.volume).toLowerCase().includes(q.trim().toLowerCase())
    );
    if (sort === "prix-asc") l = [...l].sort((a, b) => a.price - b.price);
    if (sort === "prix-desc") l = [...l].sort((a, b) => b.price - a.price);
    if (sort === "flacons") l = [...l].sort((a, b) => b.bottles - a.bottles);
    return l;
  }, [q, cat, sort, favOnly, favorites]);

  const chip = (active: boolean) =>
    `rounded-full px-4 py-2 text-sm font-semibold border ${active ? "bg-[#171310] text-[#f3e7cf] border-[#171310]" : "border-[#d9c9a8] text-[#4a3f30] hover:border-[#a97c2f]"}`;

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <p className="text-[11px] font-bold tracking-[0.3em] text-[#a97c2f]">CATALOGUE GÉNÉRÉ</p>
      <h1 className="serif mt-2 text-4xl sm:text-5xl">Le catalogue Or Argan</h1>
      <p className="mt-3 max-w-2xl text-[#4a3f30]">
        Un seul produit réel — le sérum 30 ml — décliné en quantité. Les packs ne cachent ni remise inventée ni livraison « offerte » : prix du flacon × nombre de flacons.
      </p>

      <div className="mt-8 flex flex-col gap-3 rounded-[1.6rem] border border-[#e5d9c3] bg-white/80 p-4 lg:flex-row lg:items-center">
        <label className="flex flex-1 items-center gap-2 rounded-full border border-[#d9c9a8] bg-white px-4 py-2.5">
          <Search size={17} className="shrink-0 text-[#a97c2f]" />
          <span className="sr-only">Rechercher dans le catalogue</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher : pack, 30 ml, flacon…" className="w-full bg-transparent outline-none placeholder:text-[#9c8d6d]" />
        </label>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrer par format">
          <button className={chip(cat === "tout")} onClick={() => setCat("tout")}>Tout</button>
          <button className={chip(cat === "unitaire")} onClick={() => setCat("unitaire")}>Flacon seul</button>
          <button className={chip(cat === "pack")} onClick={() => setCat("pack")}>Packs</button>
          <button className={chip(favOnly)} onClick={() => setFavOnly(!favOnly)} aria-pressed={favOnly}>
            <Heart size={14} className="mr-1 inline" fill={favOnly ? "#c9a24b" : "none"} />Favoris
          </button>
        </div>
        <label className="flex items-center gap-2 text-sm font-medium text-[#4a3f30]">
          Trier
          <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} className="rounded-full border border-[#d9c9a8] bg-white px-3 py-2.5 outline-none">
            <option value="reco">Recommandé</option>
            <option value="prix-asc">Prix croissant</option>
            <option value="prix-desc">Prix décroissant</option>
            <option value="flacons">Plus de flacons</option>
          </select>
        </label>
      </div>

      <p className="mt-5 text-sm text-[#6b5d47]" aria-live="polite">{list.length} format{list.length > 1 ? "s" : ""} affiché{list.length > 1 ? "s" : ""}</p>
      {list.length === 0 ? (
        <div className="mt-6 rounded-[1.6rem] border border-dashed border-[#d9c9a8] bg-white/60 px-6 py-16 text-center">
          <p className="serif text-2xl">Rien ne correspond.</p>
          <p className="mt-2 text-[#6b5d47]">{favOnly ? "Vous n'avez pas encore de favori dans ce filtre — touchez le cœur d'un produit." : "Essayez un autre mot, par exemple « pack »."}</p>
          <button onClick={() => { setQ(""); setCat("tout"); setFavOnly(false); }} className="mt-5 rounded-full bg-[#171310] px-5 py-2.5 font-semibold text-[#f3e7cf]">Réinitialiser les filtres</button>
        </div>
      ) : (
        <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      )}
    </section>
  );
}

export default function CataloguePage() {
  return <Suspense fallback={<p className="mx-auto max-w-6xl px-4 py-16">Chargement du catalogue…</p>}><CatalogueInner /></Suspense>;
}
