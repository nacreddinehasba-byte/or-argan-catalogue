import { CONFIG } from "./config";

export type Product = {
  slug: string;
  name: string;
  short: string;
  bottles: number;
  volume: string;
  price: number;
  image: string;
  badge?: string;
  category: "unitaire" | "pack";
  description: string;
  details: string[];
};

/** Catalogue généré depuis les données : un seul produit réel (30 ml),
 *  décliné en quantité. Aucune remise ni livraison gratuite inventée. */
export const PRODUCTS: Product[] = [1, 2, 3].map((n) => ({
  slug: n === 1 ? "serum-argan-30ml" : `pack-${n}-flacons`,
  name: n === 1 ? "Sérum d'argan — 30 ml" : `Pack ${n} flacons — Sérum d'argan`,
  short:
    n === 1
      ? "Le flacon compte-gouttes, pour découvrir le rituel."
      : `${n} flacons de 30 ml du même sérum, pour ne pas tomber en panne.`,
  bottles: n,
  volume: `${n * 30} ml au total`,
  price: CONFIG.unitPriceMad * n,
  image: n === 1 ? "/images/bottle.jpg" : n === 2 ? "/images/card.jpg" : "/images/seal.jpg",
  badge: n === 1 ? "L'essentiel" : n === 2 ? "Le rituel installé" : "La réserve",
  category: n === 1 ? "unitaire" : "pack",
  description:
    "Un sérum à l'huile d'argan en flacon compte-gouttes de 30 ml. Quelques gouttes suffisent : on dose sans gaspiller, on applique sur la peau ou sur les pointes des cheveux, et on laisse le rituel faire son travail — simplement, chaque jour.",
  details: [
    "Flacon compte-gouttes 30 ml",
    "Huile d'argan — origine marocaine",
    "Identité or, noir et crème",
    `${CONFIG.payment} (COD)`,
    `Prix proposé, à valider avant vente`,
  ],
}));

export const FAQ = [
  {
    q: "Le prix est-il définitif ?",
    a: "Non. 129 MAD par flacon est le prix proposé par l'équipe, à valider avant le lancement. Il est affiché partout pour éviter les surprises, mais il peut encore bouger.",
  },
  {
    q: "Comment je paie ?",
    a: "À la livraison. Vous ne payez rien d'avance : vous réglez quand le produit arrive chez vous.",
  },
  {
    q: "Comment passer commande sur ce site ?",
    a: "Ajoutez vos flacons au panier, remplissez le formulaire de commande, puis le site génère un récapitulatif clair à envoyer au canal de contact de la marque. Tant que ce canal n'est pas renseigné dans la configuration, aucune commande n'est prétendument « envoyée ».",
  },
  {
    q: "Comment l'utiliser ?",
    a: "2 à 3 gouttes dans la paume, chauffées entre les mains. Sur le visage : en pressant doucement, le soir ou le matin. Sur les cheveux : sur les longueurs et les pointes, en petite quantité. Commencez petit, ajustez ensuite.",
  },
  {
    q: "Qu'est-ce qu'il y a dedans ?",
    a: "Le produit est présenté comme un sérum à l'huile d'argan. La mention portée sur le visuel d'équipe devra être prouvée par la fiche fournisseur avant la vente — c'est écrit noir sur blanc dans le dossier, et on ne la transforme pas en promesse ici.",
  },
  {
    q: "Vous promettez quels résultats ?",
    a: "Aucun résultat médical. Or Argan est un soin de rituel : texture, parfum discret, moment pour soi. Si vous cherchez un traitement, parlez-en à un professionnel de santé.",
  },
];
