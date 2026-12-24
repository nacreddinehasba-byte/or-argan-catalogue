"use client";
import Link from "next/link";
import { ArrowRight, Banknote, Droplets, Leaf, ShieldCheck, Sparkles, Hand, Sun, Moon } from "lucide-react";
import { CONFIG, asset, mad } from "@/config";
import { PRODUCTS, FAQ } from "@/data";
import { ProductCard } from "@/components";
import { useStore } from "@/store";

export default function Home() {
  const { add } = useStore();
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#e8d5a8]/50 blur-3xl" />
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-2 lg:pt-16">
          <div className="rise">
            <p className="text-[11px] font-bold tracking-[0.34em] text-[#a97c2f]">{CONFIG.tagline}</p>
            <h1 className="serif mt-4 text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">
              L'or du Maroc,<br /><span className="italic text-[#a97c2f]">en quelques gouttes.</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-[#4a3f30]">
              Sérum à l'huile d'argan, flacon compte-gouttes 30 ml. Un rituel simple pour la peau et les cheveux — sans promesses exagérées, sans payer d'avance.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button onClick={() => add("serum-argan-30ml")} className="inline-flex items-center gap-2 rounded-full bg-[#171310] px-6 py-3.5 font-semibold text-[#f3e7cf] hover:bg-[#a97c2f]">
                Commander — {mad(CONFIG.unitPriceMad)} <ArrowRight size={18} />
              </button>
              <Link href="/catalogue/" className="inline-flex items-center gap-2 rounded-full border border-[#a97c2f] px-6 py-3.5 font-semibold text-[#7c5a1e] hover:bg-[#f3e7cf]">
                Voir le catalogue
              </Link>
            </div>
            <p className="mt-3 text-sm text-[#6b5d47]">Prix proposé, à valider · {CONFIG.payment}</p>
            <ul className="mt-8 grid max-w-lg grid-cols-3 gap-3 text-center text-xs font-semibold text-[#4a3f30]">
              <li className="rounded-2xl border border-[#e5d9c3] bg-white/70 px-2 py-3"><Banknote className="mx-auto mb-1 text-[#a97c2f]" size={20} />Paiement à la livraison</li>
              <li className="rounded-2xl border border-[#e5d9c3] bg-white/70 px-2 py-3"><Droplets className="mx-auto mb-1 text-[#a97c2f]" size={20} />Compte-gouttes précis</li>
              <li className="rounded-2xl border border-[#e5d9c3] bg-white/70 px-2 py-3"><Leaf className="mx-auto mb-1 text-[#a97c2f]" size={20} />Argan du Maroc</li>
            </ul>
          </div>
          <div className="rise relative mx-auto w-full max-w-md">
            <div aria-hidden className="absolute inset-x-8 top-6 h-full rounded-t-[999px] bg-[#e8d5a8]" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("/images/bottle.jpg")} alt="Flacon compte-gouttes Or Argan 30 ml, visuel de marque fourni par l'équipe" className="relative aspect-[4/5] w-full rounded-t-[999px] object-cover shadow-2xl" />
            <div className="absolute -bottom-4 left-1/2 w-max -translate-x-1/2 rounded-full bg-[#171310] px-5 py-2.5 text-sm font-semibold text-[#f3e7cf] shadow-lg">
              30 ml · {mad(CONFIG.unitPriceMad)} <span className="font-normal text-[#cbbd9d]">({CONFIG.priceLabel})</span>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="no-print overflow-hidden bg-[#171310] py-3" aria-hidden>
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap text-sm font-semibold tracking-[0.25em] text-[#c9a24b]">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i} className="flex gap-10">
              {["PURE", "NATURAL", "RADIANT", "OR ARGAN", "30 ML", "PAIEMENT À LA LIVRAISON"].map((w) => <span key={w}>{w} ✦</span>)}
            </span>
          ))}
        </div>
      </div>

      {/* CATALOGUE APERÇU */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6" aria-labelledby="cat-title">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold tracking-[0.3em] text-[#a97c2f]">CATALOGUE</p>
            <h2 id="cat-title" className="serif mt-2 text-4xl">Un produit, trois façons de le garder près de soi</h2>
            <p className="mt-2 max-w-xl text-[#4a3f30]">Le même flacon de 30 ml, en unitaire ou en pack. Pas de fausse remise : le prix du pack, c'est le prix du flacon multiplié, point.</p>
          </div>
          <Link href="/catalogue/" className="inline-flex items-center gap-2 font-semibold text-[#7c5a1e] hover:text-[#a97c2f]">Tout le catalogue <ArrowRight size={17} /></Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>

      {/* RITUEL */}
      <section id="rituel" className="bg-white/60 py-16" aria-labelledby="rituel-title">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-[11px] font-bold tracking-[0.3em] text-[#a97c2f]">LE RITUEL</p>
          <h2 id="rituel-title" className="serif mt-2 text-4xl">Trois gestes, deux minutes</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              { icon: Droplets, t: "1 · Doser", d: "2 à 3 gouttes dans la paume grâce au compte-gouttes. On commence petit : l'huile d'argan se suffit à peu." },
              { icon: Hand, t: "2 · Chauffer", d: "Frottez doucement les paumes l'une contre l'autre. La texture devient plus fluide, le parfum se réveille." },
              { icon: Sparkles, t: "3 · Appliquer", d: "Pressez sur le visage, ou glissez sur les longueurs et les pointes. Laissez absorber avant de vous habiller ou de vous coiffer." },
            ].map(({ icon: Icon, t, d }) => (
              <article key={t} className="rounded-[1.6rem] border border-[#e5d9c3] bg-[#fffaf0] p-6">
                <Icon className="text-[#a97c2f]" size={28} />
                <h3 className="serif mt-3 text-2xl">{t}</h3>
                <p className="mt-2 leading-relaxed text-[#4a3f30]">{d}</p>
              </article>
            ))}
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="flex gap-4 rounded-[1.6rem] bg-[#171310] p-6 text-[#e9dcc2]">
              <Sun className="shrink-0 text-[#c9a24b]" size={26} />
              <div><h3 className="serif text-xl text-white">Le matin</h3><p className="mt-1 text-sm leading-relaxed">Une goutte mélangée à votre crème, ou seule sur peau propre, avant le maquillage. Attendez une minute avant la suite.</p></div>
            </div>
            <div className="flex gap-4 rounded-[1.6rem] bg-[#171310] p-6 text-[#e9dcc2]">
              <Moon className="shrink-0 text-[#c9a24b]" size={26} />
              <div><h3 className="serif text-xl text-white">Le soir</h3><p className="mt-1 text-sm leading-relaxed">Le moment le plus simple : visage démaquillé, quelques gouttes, et on laisse la nuit faire le reste.</p></div>
            </div>
          </div>
        </div>
      </section>

      {/* HONNÊTETÉ / COMPOSITION */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2" aria-labelledby="comp-title">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset("/images/logo.jpg")} alt="Logo Or Argan : branche d'arganier et goutte dorée" className="w-full rounded-[1.6rem] border border-[#e5d9c3] object-cover shadow-lg" loading="lazy" />
        <div>
          <p className="text-[11px] font-bold tracking-[0.3em] text-[#a97c2f]">COMPOSITION, SANS DÉTOUR</p>
          <h2 id="comp-title" className="serif mt-2 text-4xl">Ce qu'on sait, ce qu'on doit encore prouver</h2>
          <ul className="mt-5 space-y-3 text-[#4a3f30]">
            <li className="flex gap-3"><ShieldCheck className="mt-0.5 shrink-0 text-[#a97c2f]" size={20} />Le produit : un sérum à l'huile d'argan, 30 ml, compte-gouttes. C'est le fait de départ.</li>
            <li className="flex gap-3"><ShieldCheck className="mt-0.5 shrink-0 text-[#a97c2f]" size={20} />La mention portée sur le visuel d'équipe devra être prouvée par la fiche fournisseur avant la vente. Tant que ce n'est pas fait, on ne la répète pas comme un fait.</li>
            <li className="flex gap-3"><ShieldCheck className="mt-0.5 shrink-0 text-[#a97c2f]" size={20} />Aucune promesse médicale, aucun avis inventé, aucune certification affichée sans document.</li>
            <li className="flex gap-3"><ShieldCheck className="mt-0.5 shrink-0 text-[#a97c2f]" size={20} />Le prix de {mad(CONFIG.unitPriceMad)} est {CONFIG.priceLabel} et affiché comme tel, partout.</li>
          </ul>
          <Link href="/produit/serum-argan-30ml/" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#171310] px-6 py-3 font-semibold text-[#f3e7cf] hover:bg-[#a97c2f]">Voir la fiche produit <ArrowRight size={17} /></Link>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-white/60 py-16" aria-labelledby="faq-title">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p className="text-center text-[11px] font-bold tracking-[0.3em] text-[#a97c2f]">QUESTIONS</p>
          <h2 id="faq-title" className="serif mt-2 text-center text-4xl">Avant de commander</h2>
          <div className="mt-8 space-y-3">
            {FAQ.map((f) => (
              <details key={f.q} className="rounded-2xl border border-[#e5d9c3] bg-[#fffaf0] px-5 py-4">
                <summary className="cursor-pointer font-semibold">{f.q}</summary>
                <p className="mt-2 leading-relaxed text-[#4a3f30]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* À PROPOS */}
      <section id="apropos" className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2" aria-labelledby="apropos-title">
        <div>
          <p className="text-[11px] font-bold tracking-[0.3em] text-[#a97c2f]">LA MARQUE</p>
          <h2 id="apropos-title" className="serif mt-2 text-4xl">Or Argan, par {CONFIG.team.split("—")[0].trim()}</h2>
          <p className="mt-4 leading-relaxed text-[#4a3f30]">
            {CONFIG.team} — « {CONFIG.teamSlogan} » Or Argan est né d'un constat simple : l'huile d'argan est partout, la confiance beaucoup moins. Alors la marque avance dans l'ordre : prouver l'origine, afficher le prix, laisser payer à la livraison.
          </p>
          <p className="mt-3 leading-relaxed text-[#4a3f30]">
            Le marché est saturé, la marque ne l'est pas encore. Tout le travail, c'est la confiance — ce site fait partie de ce travail : prix visible dès la première seconde, limites dites clairement.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/catalogue/" className="rounded-full bg-[#a97c2f] px-6 py-3 font-semibold text-white hover:bg-[#8f6825]">Découvrir le catalogue</Link>
            <Link href="/imprimer/" className="rounded-full border border-[#a97c2f] px-6 py-3 font-semibold text-[#7c5a1e] hover:bg-[#f3e7cf]">Catalogue imprimable</Link>
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset("/images/board.jpg")} alt="Planche de marque Or Argan fournie par l'équipe : logo, flacon et carte" className="w-full rounded-[1.6rem] border border-[#e5d9c3] object-cover shadow-lg" loading="lazy" />
      </section>
    </>
  );
}
