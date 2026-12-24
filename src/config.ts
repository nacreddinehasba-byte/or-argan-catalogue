/**
 * Réglages du catalogue — un seul endroit à modifier.
 * Prix : 129 MAD est le prix PROPOSÉ (à valider), pas un prix définitif.
 * Contact : laissez vide tant que le canal de commande n'est pas confirmé.
 * Exemple WhatsApp : "2126XXXXXXXX" (sans +, sans espaces).
 */
export const CONFIG = {
  brand: "Or Argan",
  tagline: "PURE • NATURAL • RADIANT",
  unitPriceMad: 129,
  priceLabel: "prix proposé",
  payment: "Paiement à la livraison",
  whatsapp: "",
  email: "",
  instagram: "",
  team: "HMII — Hassna · Meriem · Iman · Ilyass",
  teamSlogan: "Quatre idées, une brillance.",
};

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const asset = (p: string) => `${basePath}${p}`;
export const mad = (n: number) => `${n.toLocaleString("fr-MA")} MAD`;
