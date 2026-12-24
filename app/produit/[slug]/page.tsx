import type { Metadata } from "next";
import { PRODUCTS } from "@/data";
import ProductClient from "./client";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = PRODUCTS.find((x) => x.slug === slug);
  return p
    ? { title: p.name, description: `${p.short} ${p.price} MAD (prix proposé), paiement à la livraison.` }
    : { title: "Produit" };
}

export default function Page() {
  return <ProductClient />;
}
