"use client";
import { useState } from "react";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { Check, Heart, Minus, Plus, ShoppingBag, Banknote, Droplets, ShieldCheck } from "lucide-react";
import { CONFIG, asset, mad } from "@/config";
import { PRODUCTS } from "@/data";
import { ProductCard } from "@/components";
import { useStore } from "@/store";

export default function ProductClient() {
  const { slug } = useParams<{ slug: string }>();
  const product = PRODUCTS.find((p) => p.slug === slug);
  const { add, favorites, toggleFav } = useStore();
  const [qty, setQty] = useState(1);
  const [pack, setPack] = useState(slug);
  if (!product) notFound();
  const chosen = PRODUCTS.find((p) => p.slug === pack) || product;
  const fav = favorites.includes(product.slug);

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <nav aria-label="Fil d'Ariane" className="text-sm text-[#6b5d47]">
        <Link href="/" className="hover:text-[#a97c2f]">Accueil</Link> / <Link href="/catalogue/" className="hover:text-[#a97c2f]">Catalogue</Link> / <span className="font-semibold text-[#171310]">{product.name}</span>
      </nav>
      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(product.image)} alt={`${product.name} — visuel de marque Or Argan`} className="aspect-[4/3] w-full rounded-[1.8rem] border border-[#e5d9c3] object-cover shadow-xl lg:aspect-[4/5]" />
          <span className="absolute left-4 top-4 rounded-full bg-[#171310]/85 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#f3e7cf]">{product.badge}</span>
        </div>
        <div>
          <p className="text-[11px] font-bold tracking-[0.3em] text-[#a97c2f]">{CONFIG.tagline}</p>
          <h1 className="serif mt-2 text-4xl leading-tight sm:text-5xl">{product.name}</h1>
          <p className="mt-3 text-lg text-[#4a3f30]">{product.short}</p>
          <p className="mt-5 text-4xl font-bold">{mad(chosen.price)} <span className="text-sm font-medium text-[#6b5d47]">({CONFIG.priceLabel}, à valider)</span></p>
          <p className="mt-1 text-sm text-[#6b5d47]">{chosen.volume} · {mad(CONFIG.unitPriceMad)} le flacon de 30 ml</p>

          <fieldset className="mt-6">
            <legend className="font-semibold">Choisir le format</legend>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {PRODUCTS.map((p) => (
                <button key={p.slug} onClick={() => setPack(p.slug)} aria-pressed={pack === p.slug}
                  className={`rounded-2xl border px-3 py-3 text-left ${pack === p.slug ? "border-[#a97c2f] bg-[#f3e7cf]" : "border-[#d9c9a8] bg-white hover:border-[#a97c2f]"}`}>
                  <span className="block font-bold">{p.bottles} flacon{p.bottles > 1 ? "s" : ""}</span>
                  <span className="block text-sm text-[#6b5d47]">{p.volume}</span>
                  <span className="block font-semibold text-[#7c5a1e]">{mad(p.price)}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-full border border-[#d9c9a8] bg-white" aria-label="Quantité">
              <button aria-label="Diminuer" className="p-3" onClick={() => setQty(Math.max(1, qty - 1))}><Minus size={16} /></button>
              <span className="w-8 text-center font-bold">{qty}</span>
              <button aria-label="Augmenter" className="p-3" onClick={() => setQty(Math.min(20, qty + 1))}><Plus size={16} /></button>
            </div>
            <button onClick={() => add(chosen.slug, qty)} className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#171310] px-6 py-3.5 font-semibold text-[#f3e7cf] hover:bg-[#a97c2f]">
              <ShoppingBag size={18} /> Ajouter — {mad(chosen.price * qty)}
            </button>
            <button onClick={() => toggleFav(product.slug)} aria-pressed={fav} aria-label={fav ? "Retirer des favoris" : "Ajouter aux favoris"} className="rounded-full border border-[#d9c9a8] bg-white p-3.5 text-[#a97c2f]">
              <Heart size={18} fill={fav ? "#a97c2f" : "none"} />
            </button>
          </div>

          <ul className="mt-7 space-y-2.5 text-[#4a3f30]">
            {product.details.map((d) => (
              <li key={d} className="flex gap-2.5"><Check className="mt-0.5 shrink-0 text-[#a97c2f]" size={18} />{d}</li>
            ))}
          </ul>

          <div className="mt-7 grid gap-3 sm:grid-cols-3 text-sm">
            <div className="rounded-2xl border border-[#e5d9c3] bg-white p-4"><Banknote className="mb-1 text-[#a97c2f]" size={20} /><strong>Paiement à la livraison</strong><br /><span className="text-[#6b5d47]">Rien à payer d'avance.</span></div>
            <div className="rounded-2xl border border-[#e5d9c3] bg-white p-4"><Droplets className="mb-1 text-[#a97c2f]" size={20} /><strong>Compte-gouttes</strong><br /><span className="text-[#6b5d47]">On dose, on ne gaspille pas.</span></div>
            <div className="rounded-2xl border border-[#e5d9c3] bg-white p-4"><ShieldCheck className="mb-1 text-[#a97c2f]" size={20} /><strong>Sans promesse médicale</strong><br /><span className="text-[#6b5d47]">Un rituel, pas un traitement.</span></div>
          </div>
        </div>
      </div>

      <div className="mt-14 grid gap-10 rounded-[1.8rem] border border-[#e5d9c3] bg-white/70 p-6 sm:p-10 lg:grid-cols-2">
        <div>
          <h2 className="serif text-3xl">Le produit, en vrai</h2>
          <p className="mt-3 leading-relaxed text-[#4a3f30]">{product.description}</p>
          <p className="mt-3 leading-relaxed text-[#4a3f30]">
            Sur la peau comme sur les cheveux, la règle est la même : peu, souvent, et on observe. Si votre peau réagit, arrêtez et demandez conseil — aucun soin ne convient à tout le monde.
          </p>
        </div>
        <div>
          <h2 className="serif text-3xl">Composition & honnêteté</h2>
          <p className="mt-3 leading-relaxed text-[#4a3f30]">
            Sérum à l'huile d'argan. La mention portée sur le visuel d'équipe devra être prouvée par la fiche fournisseur avant la vente : jusque-là, ce site ne la présente pas comme un fait vérifié, et n'ajoute aucun ingrédient, avis ou certification inventés.
          </p>
          <p className="mt-3 leading-relaxed text-[#4a3f30]">Conservation : à l'abri de la lumière directe, flacon bien fermé, compte-gouttes propre.</p>
        </div>
      </div>

      <h2 className="serif mt-14 text-3xl">Les autres formats</h2>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {PRODUCTS.filter((p) => p.slug !== product.slug).map((p) => <ProductCard key={p.slug} product={p} />)}
      </div>
    </section>
  );
}
