# Or Argan — Catalogue

Site catalogue complet pour **Or Argan, sérum à l'huile d'argan 30 ml**
(PURE • NATURAL • RADIANT), par l'équipe **HMII** — « Quatre idées, une brillance. »

Next.js (App Router) + TypeScript + Tailwind CSS. Export statique : hébergement
gratuit sur GitHub Pages, aucun service payant.

## Ce que contient le site

- **Accueil** : hero, catalogue, rituel d'utilisation, composition honnête, FAQ, la marque
- **Catalogue généré depuis les données** (`src/data.ts`) : recherche, filtres
  (flacon seul / packs / favoris), tri par prix ou nombre de flacons
- **Fiche produit** pour chaque format, choix du pack, quantité, favoris
- **Panier** (tiroir) avec quantités et total, sauvegardé dans le navigateur
- **Commande** : formulaire validé → récapitulatif de commande à copier,
  imprimer ou envoyer sur WhatsApp (si le numéro est configuré)
- **Catalogue imprimable** (`/imprimer/`) → impression ou PDF

Un seul produit réel : le flacon 30 ml, décliné en packs de 1, 2 et 3 flacons.
**129 MAD est le prix proposé, à valider** — il est affiché comme tel partout.
Paiement à la livraison. Aucune promesse médicale, aucun avis inventé.

## Lancer en local

```bash
npm install
npm run dev        # http://localhost:3100
```

## Vérifier et construire

```bash
npm run typecheck  # contrôle TypeScript
npm run build      # export statique dans out/
```

## Réglages (un seul fichier)

Tout se change dans **`src/config.ts`** :

- `unitPriceMad` : prix proposé du flacon
- `whatsapp` : numéro de commande au format `2126XXXXXXXX` (vide = bouton
  WhatsApp masqué, le récapitulatif reste copiable — aucune commande fictive)
- `email`, `instagram` : coordonnées officielles quand elles existent

## Publier sur GitHub Pages (gratuit)

1. Créez un dépôt GitHub nommé **`or-argan-catalogue`** (public).
2. Poussez ce dossier sur la branche `main`.
3. Dans le dépôt : **Settings → Pages → Source : GitHub Actions**.
4. Le workflow `.github/workflows/pages.yml` construit et déploie tout seul.
   Le `basePath` est calculé depuis le nom du dépôt, donc les images et liens
   fonctionnent en local comme sur Pages.

Le site sera en ligne à `https://<votre-compte>.github.io/or-argan-catalogue/`.

## Avant la vraie vente

- [ ] Valider le prix définitif et le mettre dans `src/config.ts`
- [ ] Renseigner le vrai canal de commande (WhatsApp / e-mail)
- [ ] Prouver la mention du visuel par la fiche fournisseur
- [ ] Fixer les frais et délais de livraison, puis les afficher
