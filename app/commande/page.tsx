"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Copy, MessageCircle, ShoppingBag, Printer } from "lucide-react";
import { CONFIG, mad } from "@/config";
import { useStore } from "@/store";

const CITIES = ["Casablanca", "Rabat", "Marrakech", "Agadir", "Tanger", "Fès", "Meknès", "Oujda", "Kénitra", "Tétouan", "Autre ville"];

export default function CommandePage() {
  const { lines, total, setQty } = useStore();
  const [form, setForm] = useState({ name: "", phone: "", city: "Casablanca", address: "", note: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [summary, setSummary] = useState("");
  const [copied, setCopied] = useState(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const validate = () => {
    const er: Record<string, string> = {};
    if (form.name.trim().length < 3) er.name = "Écrivez votre nom complet.";
    if (!/^(\+212|0)(6|7)\d{8}$/.test(form.phone.replace(/[\s-]/g, ""))) er.phone = "Numéro marocain attendu : 06/07 suivi de 8 chiffres.";
    if (form.address.trim().length < 8) er.address = "Adresse trop courte pour une livraison.";
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const buildSummary = () => {
    if (!validate() || lines.length === 0) return;
    const items = lines.map(({ product, qty }) => `• ${product.name} × ${qty} = ${mad(product.price * qty)}`).join("\n");
    setSummary(
      `Commande Or Argan\n${items}\nTotal : ${mad(total)} (prix proposé, à valider)\nPaiement : à la livraison\n\nNom : ${form.name.trim()}\nTéléphone : ${form.phone.trim()}\nVille : ${form.city}\nAdresse : ${form.address.trim()}${form.note.trim() ? `\nNote : ${form.note.trim()}` : ""}`
    );
    setCopied(false);
  };

  const waLink = useMemo(
    () => (CONFIG.whatsapp && summary ? `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(summary)}` : ""),
    [summary]
  );

  const input = "w-full rounded-2xl border border-[#d9c9a8] bg-white px-4 py-3 outline-none focus:border-[#a97c2f]";
  const err = (k: string) => errors[k] && <p className="mt-1 text-sm font-medium text-red-700" role="alert">{errors[k]}</p>;

  if (lines.length === 0 && !summary) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-20 text-center">
        <ShoppingBag className="mx-auto text-[#a97c2f]" size={44} />
        <h1 className="serif mt-4 text-4xl">Le panier est vide</h1>
        <p className="mt-2 text-[#4a3f30]">Ajoutez d'abord un flacon depuis le catalogue, puis revenez ici pour générer votre commande.</p>
        <Link href="/catalogue/" className="mt-6 inline-block rounded-full bg-[#171310] px-6 py-3 font-semibold text-[#f3e7cf]">Voir le catalogue</Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <p className="text-[11px] font-bold tracking-[0.3em] text-[#a97c2f]">COMMANDE</p>
      <h1 className="serif mt-2 text-4xl sm:text-5xl">Finaliser, sans payer d'avance</h1>
      <p className="mt-3 max-w-2xl text-[#4a3f30]">
        Remplissez le formulaire : le site génère un récapitulatif de commande propre, à envoyer au canal de la marque. Rien n'est « envoyé » tout seul, et aucun paiement n'est demandé ici.
      </p>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <form className="rounded-[1.8rem] border border-[#e5d9c3] bg-white/80 p-6" onSubmit={(e) => { e.preventDefault(); buildSummary(); }} noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-1 block font-semibold">Nom complet *</label>
              <input id="name" className={input} value={form.name} onChange={set("name")} autoComplete="name" placeholder="Ex. Sara Benali" />
              {err("name")}
            </div>
            <div>
              <label htmlFor="phone" className="mb-1 block font-semibold">Téléphone *</label>
              <input id="phone" className={input} value={form.phone} onChange={set("phone")} autoComplete="tel" inputMode="tel" placeholder="06 XX XX XX XX" />
              {err("phone")}
            </div>
            <div>
              <label htmlFor="city" className="mb-1 block font-semibold">Ville *</label>
              <select id="city" className={input} value={form.city} onChange={set("city")}>
                {CITIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="address" className="mb-1 block font-semibold">Adresse de livraison *</label>
              <input id="address" className={input} value={form.address} onChange={set("address")} autoComplete="street-address" placeholder="Rue, numéro, quartier…" />
              {err("address")}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="note" className="mb-1 block font-semibold">Note (optionnel)</label>
              <textarea id="note" className={input} rows={3} value={form.note} onChange={set("note")} placeholder="Horaire préféré, repère près de chez vous…" />
            </div>
          </div>
          <button type="submit" className="mt-6 w-full rounded-full bg-[#a97c2f] px-6 py-3.5 font-semibold text-white hover:bg-[#8f6825]">
            Générer mon récapitulatif de commande
          </button>
          <p className="mt-3 text-center text-sm text-[#6b5d47]">{CONFIG.payment} · Prix proposé, à valider · Livraison à confirmer</p>

          {summary && (
            <div className="mt-6 rounded-2xl border border-[#a97c2f] bg-[#fffaf0] p-5" aria-live="polite">
              <p className="flex items-center gap-2 font-bold text-[#7c5a1e]"><CheckCircle2 size={19} /> Récapitulatif prêt — pas encore envoyé</p>
              <pre className="mt-3 whitespace-pre-wrap rounded-xl bg-white p-4 font-sans text-sm leading-relaxed">{summary}</pre>
              <div className="mt-4 flex flex-wrap gap-2">
                <button type="button" onClick={async () => { await navigator.clipboard.writeText(summary); setCopied(true); }}
                  className="inline-flex items-center gap-2 rounded-full bg-[#171310] px-5 py-2.5 font-semibold text-[#f3e7cf]">
                  <Copy size={16} /> {copied ? "Copié ✓" : "Copier le récapitulatif"}
                </button>
                <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-full border border-[#a97c2f] px-5 py-2.5 font-semibold text-[#7c5a1e]">
                  <Printer size={16} /> Imprimer
                </button>
                {waLink ? (
                  <a href={waLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#1f7a3d] px-5 py-2.5 font-semibold text-white">
                    <MessageCircle size={16} /> Envoyer sur WhatsApp
                  </a>
                ) : (
                  <p className="w-full text-sm text-[#6b5d47]">
                    Canal WhatsApp pas encore configuré : copiez le récapitulatif et envoyez-le au contact officiel de la marque dès qu'il sera publié. (Réglage : <code>src/config.ts</code>)
                  </p>
                )}
              </div>
            </div>
          )}
        </form>

        <aside className="h-fit rounded-[1.8rem] bg-[#171310] p-6 text-[#e9dcc2]" aria-label="Résumé du panier">
          <h2 className="serif text-2xl text-white">Votre sélection</h2>
          <ul className="mt-4 space-y-4">
            {lines.map(({ product, qty }) => (
              <li key={product.slug} className="flex items-center justify-between gap-3 border-b border-white/10 pb-3">
                <div>
                  <p className="font-semibold text-white">{product.name}</p>
                  <p className="text-sm text-[#cbbd9d]">{mad(product.price)} · {CONFIG.priceLabel}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button aria-label="Diminuer" className="rounded-full border border-white/25 px-2.5 py-1" onClick={() => setQty(product.slug, qty - 1)}>−</button>
                  <span className="w-5 text-center font-bold">{qty}</span>
                  <button aria-label="Augmenter" className="rounded-full border border-white/25 px-2.5 py-1" onClick={() => setQty(product.slug, qty + 1)}>+</button>
                </div>
                <span className="w-24 text-right font-bold">{mad(product.price * qty)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex justify-between text-xl font-bold text-white"><span>Total</span><span>{mad(total)}</span></div>
          <p className="mt-2 text-sm text-[#cbbd9d]">Prix proposé. Frais de livraison non inclus : ils seront confirmés avant l'envoi, jamais ajoutés sans vous le dire.</p>
          <Link href="/catalogue/" className="mt-5 inline-block font-semibold text-[#c9a24b] hover:underline">← Continuer mes achats</Link>
        </aside>
      </div>
    </section>
  );
}
