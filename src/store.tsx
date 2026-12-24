"use client";
import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import { PRODUCTS, Product } from "./data";

export type Line = { slug: string; qty: number };
type Store = {
  cart: Line[]; favorites: string[]; cartOpen: boolean;
  setCartOpen: (v: boolean) => void;
  add: (slug: string, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  toggleFav: (slug: string) => void;
  count: number; total: number;
  lines: { product: Product; qty: number }[];
};
const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Line[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("or-argan-store");
      if (raw) { const p = JSON.parse(raw); setCart(p.cart || []); setFavorites(p.favorites || []); }
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) localStorage.setItem("or-argan-store", JSON.stringify({ cart, favorites }));
  }, [cart, favorites, ready]);

  const value = useMemo<Store>(() => {
    const lines = cart
      .map((l) => ({ product: PRODUCTS.find((p) => p.slug === l.slug)!, qty: l.qty }))
      .filter((l) => l.product);
    return {
      cart, favorites, cartOpen, setCartOpen, lines,
      count: lines.reduce((s, l) => s + l.qty, 0),
      total: lines.reduce((s, l) => s + l.qty * l.product.price, 0),
      add: (slug, qty = 1) => {
        setCart((c) => {
          const found = c.find((l) => l.slug === slug);
          return found ? c.map((l) => (l.slug === slug ? { ...l, qty: l.qty + qty } : l)) : [...c, { slug, qty }];
        });
        setCartOpen(true);
      },
      setQty: (slug, qty) => setCart((c) => qty <= 0 ? c.filter((l) => l.slug !== slug) : c.map((l) => (l.slug === slug ? { ...l, qty } : l))),
      remove: (slug) => setCart((c) => c.filter((l) => l.slug !== slug)),
      toggleFav: (slug) => setFavorites((f) => (f.includes(slug) ? f.filter((s) => s !== slug) : [...f, slug])),
    };
  }, [cart, favorites, cartOpen]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
export const useStore = () => {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore hors provider");
  return s;
};
