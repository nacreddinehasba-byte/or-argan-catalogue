import type { Metadata } from "next";
import { CONFIG, asset, mad } from "@/config";
import { PRODUCTS, FAQ } from "@/data";
import { PrintButton } from "@/components";

export const metadata: Metadata = {
  title: "Catalogue imprimable",
  description: "Catalogue Or Argan à imprimer ou enregistrer en PDF : formats, prix proposé et rituel.",
};

export default function ImprimerPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="serif text-4xl">Catalogue imprimable</h1>
          <p className="mt-1 text-[#4a3f30]">Imprimez-le, ou enregistrez-le en PDF depuis la fenêtre d'impression.</p>
        </div>
        <PrintButton />
      </div>

      <div className="print-page rounded-[1.8rem] border border-[#e5d9c3] bg-white p-8 shadow-xl sm:p-12">
        <div className="text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset("/images/logo.jpg")} alt="Or Argan — Argan Serum" className="mx-auto max-h-72 w-auto object-contain" />
          <p className="mt-2 text-[11px] font-bold tracking-[0.34em] text-[#a97c2f]">{CONFIG.tagline}</p>
          <p className="serif mt-3 text-2xl italic text-[#4a3f30]">« {CONFIG.teamSlogan} »</p>
          <p className="mt-1 text-sm text-[#6b5d47]">{CONFIG.team}</p>
        </div>

        <h2 className="serif mt-12 text-3xl">Nos formats</h2>
        <div className="mt-5 space-y-4">
          {PRODUCTS.map((p) => (
            <article key={p.slug} className="flex gap-5 rounded-2xl border border-[#e5d9c3] p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(p.image)} alt={p.name} className="h-28 w-28 shrink-0 rounded-xl object-cover" />
              <div className="flex-1">
                <h3 className="serif text-xl">{p.name}</h3>
                <p className="mt-1 text-sm text-[#4a3f30]">{p.short}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#a97c2f]">{p.volume} · {p.badge}</p>
              </div>
              <p className="text-right">
                <span className="block text-2xl font-bold">{mad(p.price)}</span>
                <span className="text-xs text-[#6b5d47]">{CONFIG.priceLabel}</span>
              </p>
            </article>
          ))}
        </div>
        <p className="mt-4 text-sm text-[#6b5d47]">
          Prix proposé ({mad(CONFIG.unitPriceMad)} le flacon de 30 ml), à valider avant vente. {CONFIG.payment}. Aucune remise ni livraison gratuite n'est promise dans ce catalogue.
        </p>

        <h2 className="serif mt-10 text-3xl">Le rituel</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-6 text-[#4a3f30]">
          <li><strong>Doser :</strong> 2 à 3 gouttes dans la paume.</li>
          <li><strong>Chauffer :</strong> frotter doucement les paumes.</li>
          <li><strong>Appliquer :</strong> presser sur le visage, ou glisser sur les longueurs et les pointes des cheveux.</li>
        </ol>

        <h2 className="serif mt-10 text-3xl">Questions fréquentes</h2>
        <div className="mt-4 space-y-4">
          {FAQ.slice(0, 4).map((f) => (
            <div key={f.q}>
              <p className="font-semibold">{f.q}</p>
              <p className="mt-1 text-sm leading-relaxed text-[#4a3f30]">{f.a}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-[#e5d9c3] pt-6 text-center text-sm text-[#6b5d47]">
          <p className="serif text-xl text-[#171310]">Or Argan — Argan Serum</p>
          <p className="mt-1">
            {CONFIG.whatsapp || CONFIG.email
              ? <>Commande : {CONFIG.email} {CONFIG.whatsapp && `· WhatsApp +${CONFIG.whatsapp}`}</>
              : "Canal de commande à confirmer avant le lancement."}
          </p>
          <p className="mt-1">Aucune promesse médicale. La mention du visuel d'équipe devra être prouvée par la fiche fournisseur avant la vente.</p>
        </div>
      </div>
    </section>
  );
}
