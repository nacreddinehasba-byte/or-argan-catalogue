import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/store";
import { Header, Footer, CartDrawer } from "@/components";
import { asset } from "@/config";

export const metadata: Metadata = {
  title: { default: "Or Argan — Sérum d'argan 30 ml | Catalogue", template: "%s | Or Argan" },
  description:
    "Catalogue Or Argan : sérum à l'huile d'argan en flacon compte-gouttes 30 ml. Prix proposé 129 MAD, paiement à la livraison. PURE • NATURAL • RADIANT.",
  keywords: ["huile d'argan", "sérum argan", "Or Argan", "soin naturel Maroc", "argan serum"],
  openGraph: {
    title: "Or Argan — Argan Serum",
    description: "Sérum d'argan 30 ml. Prix proposé 129 MAD, paiement à la livraison.",
    type: "website",
    images: [{ url: asset("/images/og.jpg"), width: 1050, height: 630, alt: "Or Argan — Argan Serum" }],
  },
  icons: { icon: asset("/favicon.svg") },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <StoreProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
        </StoreProvider>
      </body>
    </html>
  );
}
