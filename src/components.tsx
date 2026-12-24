"use client";
import Link from "next/link";
import { useEffect } from "react";
import { Heart, Minus, Plus, ShoppingBag, Trash2, X, ArrowRight, Printer } from "lucide-react";
import { CONFIG, asset, mad } from "./config";
import { Product } from "./data";
import { useStore } from "./store";

export function Header() {
  const { count, setCartOpen, favorites } = useStore();
  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#e5d9c3] bg-[#faf5ea]/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-baseline gap-2" aria-label="Or Argan — accueil">
          <span className="serif text-2xl font-semibold tracking-wide text-[#171310]">Or Argan</span>
          <span className="hidden text-[10px] font-semibold tracking-[0.28em] text-[#a97c2f] sm:inline">ARGAN SERUM</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-[#4a3f30] md:flex" aria-label="Navigation principale">
          <Link className="hover:text-[#a97c2f]" href="/catalogue/">Catalogue</Link>
          <Link className="hover:text-[#a97c2f]" href="/#rituel">Le rituel</Link>
          <Link className="hover:text-[#a97c2f]" href="/#faq">Questions</Link>
          <Link className="hover:text-[#a97c2f]" href="/#apropos">La marque</Link>
          <Link className="hover:text-[#a97c2f]" href="/imprimer/">Catalogue PDF</Link>
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/catalogue/?favoris=1" className="relative rounded-full border border-[#d9c9a8] p-2.5 text-[#4a3f30] hover:border-[#a97c2f]" aria-label={`Favoris (${favorites.length})`}>
            <Heart size={18} fill={favorites.length ? "#a97c2f" : "none"} />
          </Link>
          <button onClick={() => setCartOpen(true)} className="relative rounded-full bg-[#171310] p-2.5 text-[#f3e7cf] hover:bg-[#a97c2f]" aria-label={`Ouvrir le panier (${count} article${count > 1 ? "s" : ""})`}>
            <ShoppingBag size={18} />
            {count > 0 && <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-[#a97c2f] text-[11px] font-bold text-white">{count}</span>}
          </button>
        </div>
      </div>
      <nav className="flex gap-5 overflow-x-auto px-4 pb-3 text-sm font-medium text-[#4a3f30] md:hidden" aria-label="Navigation mobile">
        <Link href="/catalogue/">Catalogue</Link>
        <Link href="/#rituel">Rituel</Link>
        <Link href="/#faq">Questions</Link>
        <Link href="/imprimer/">Catalogue PDF</Link>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="no-print mt-20 bg-[#171310] text-[#e9dcc2]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <p className="serif text-3xl">Or Argan</p>
          <p className="mt-1 text-[11px] tracking-[0.3em] text-[#c9a24b]">{CONFIG.tagline}</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#cbbd9d]">
            Sérum à l'huile d'argan, flacon compte-gouttes 30 ml. Prix proposé : {mad(CONFIG.unitPriceMad)}. {CONFIG.payment}.
          </p>
        </div>
        <nav aria-label="Liens du pied de page" className="text-sm">
          <p className="mb-3 font-semibold text-white">Catalogue</p>
          <ul className="space-y-2 text-[#cbbd9d]">
            <li><Link className="hover:text-[#c9a24b]" href="/catalogue/">Tous les formats</Link></li>
            <li><Link className="hover:text-[#c9a24b]" href="/commande/">Commander</Link></li>
            <li><Link className="hover:text-[#c9a24b]" href="/imprimer/">Version imprimable</Link></li>
            <li><Link className="hover:text-[#c9a24b]" href="/#faq">Questions fréquentes</Link></li>
          </ul>
        </nav>
        <div className="text-sm">
          <p className="mb-3 font-semibold text-white">La marque</p>
          <p className="text-[#cbbd9d]">{CONFIG.team}</p>
          <p className="serif mt-1 italic text-[#c9a24b]">« {CONFIG.teamSlogan} »</p>
          <p className="mt-4 text-[#cbbd9d]">
            {CONFIG.whatsapp || CONFIG.email
              ? <>Contact : {CONFIG.email || "WhatsApp"} {CONFIG.whatsapp && `· +${CONFIG.whatsapp}`}</>
              : "Canal de contact à confirmer avant le lancement — aucune coordonnée inventée ici."}
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-[#9c8d6d]">
        Or Argan — projet de marque. Prix proposé à valider. Aucune promesse médicale.
      </div>
    </footer>
  );
}

export function CartDrawer() {
  const { cartOpen, setCartOpen, lines, total, setQty, remove } = useStore();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setCartOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setCartOpen]);
  if (!cartOpen) return null;
  return (
    <div className="no-print fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Panier">
      <button aria-label="Fermer le panier" className="absolute inset-0 bg-black/50" onClick={() => setCartOpen(false)} />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-[#fffaf0] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#e5d9c3] px-5 py-4">
          <h2 className="serif text-2xl">Votre panier</h2>
          <button onClick={() => setCartOpen(false)} aria-label="Fermer" className="rounded-full border border-[#d9c9a8] p-2"><X size={18} /></button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {lines.length === 0 ? (
            <div className="py-16 text-center">
              <ShoppingBag className="mx-auto text-[#c9a24b]" size={40} />
              <p className="mt-4 font-medium">Le panier est vide.</p>
              <p className="mt-1 text-sm text-[#6b5d47]">Un flacon suffit pour commencer le rituel.</p>
              <Link href="/catalogue/" onClick={() => setCartOpen(false)} className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#171310] px-5 py-2.5 text-sm font-semibold text-[#f3e7cf]">Voir le catalogue <ArrowRight size={16} /></Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {lines.map(({ product, qty }) => (
                <li key={product.slug} className="flex gap-4 rounded-2xl border border-[#e5d9c3] bg-white p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={asset(product.image)} alt={product.name} className="h-24 w-20 rounded-xl object-cover" />
                  <div className="flex-1">
                    <p className="font-semibold leading-snug">{product.name}</p>
                    <p className="text-sm text-[#6b5d47]">{mad(product.price)} · {CONFIG.priceLabel}</p>
                    <div className="mt-2 flex items-center gap-3">
                      <div className="flex items-center rounded-full border border-[#d9c9a8]">
                        <button aria-label="Diminuer la quantité" className="p-2" onClick={() => setQty(product.slug, qty - 1)}><Minus size={14} /></button>
                        <span className="w-6 text-center text-sm font-bold">{qty}</span>
                        <button aria-label="Augmenter la quantité" className="p-2" onClick={() => setQty(product.slug, qty + 1)}><Plus size={14} /></button>
                      </div>
                      <span className="font-bold">{mad(product.price * qty)}</span>
                      <button aria-label={`Retirer ${product.name}`} className="ml-auto text-[#a33] hover:text-red-700" onClick={() => remove(product.slug)}><Trash2 size={16} /></button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        {lines.length > 0 && (
          <div className="border-t border-[#e5d9c3] px-5 py-5">
            <div className="flex justify-between text-lg font-bold"><span>Total</span><span>{mad(total)}</span></div>
            <p className="mt-1 text-sm text-[#6b5d47]">Prix proposé, à valider. {CONFIG.payment}. Frais de livraison : à confirmer à la commande — rien n'est ajouté en douce.</p>
            <Link href="/commande/" onClick={() => setCartOpen(false)} className="mt-4 flex items-center justify-center gap-2 rounded-full bg-[#a97c2f] px-5 py-3.5 font-semibold text-white hover:bg-[#8f6825]">
              Passer la commande <ArrowRight size={18} />
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const { add, favorites, toggleFav } = useStore();
  const fav = favorites.includes(product.slug);
  return (
    <article className="group flex flex-col overflow-hidden rounded-[1.6rem] border border-[#e5d9c3] bg-white shadow-[0_10px_40px_rgba(90,64,20,0.08)]">
      <div className="relative">
        <Link href={`/produit/${product.slug}/`} aria-label={`Voir ${product.name}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(product.image)} alt={`${product.name} — visuel de marque Or Argan`} className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.03]" loading="lazy" />
        </Link>
        {product.badge && <span className="absolute left-3 top-3 rounded-full bg-[#171310]/85 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#f3e7cf]">{product.badge}</span>}
        <button onClick={() => toggleFav(product.slug)} aria-label={fav ? "Retirer des favoris" : "Ajouter aux favoris"} aria-pressed={fav}
          className="absolute right-3 top-3 rounded-full bg-white/90 p-2.5 text-[#a97c2f] shadow">
          <Heart size={17} fill={fav ? "#a97c2f" : "none"} />
        </button>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="serif text-xl leading-snug"><Link href={`/produit/${product.slug}/`} className="hover:text-[#a97c2f]">{product.name}</Link></h3>
        <p className="mt-1 text-sm text-[#6b5d47]">{product.short}</p>
        <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-[#a97c2f]">{product.volume}</p>
        <div className="mt-auto pt-4">
          <p className="text-2xl font-bold">{mad(product.price)} <span className="text-xs font-medium text-[#6b5d47]">({CONFIG.priceLabel})</span></p>
          <button onClick={() => add(product.slug)} className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-[#171310] px-5 py-3 font-semibold text-[#f3e7cf] hover:bg-[#a97c2f]">
            <ShoppingBag size={17} /> Ajouter au panier
          </button>
        </div>
      </div>
    </article>
  );
}

export function PrintButton({ label = "Imprimer / enregistrer en PDF" }: { label?: string }) {
  return (
    <button onClick={() => window.print()} className="no-print inline-flex items-center gap-2 rounded-full bg-[#171310] px-5 py-3 font-semibold text-[#f3e7cf] hover:bg-[#a97c2f]">
      <Printer size={17} /> {label}
    </button>
  );
}
