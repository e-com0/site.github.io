# Ma Boutique – E-commerce moderne

Ce projet est un exemple de site de vente en ligne **connecté à une API backend REST** (Flask, Express...).

## Fonctionnalités

- **Catalogue dynamique** (produits via /api/produits)
- **Panier** (localStorage)
- **Commandes** (validation côté serveur, gestion admin)
- **Loto promo** (tirage aléatoire de codes promo, paiement simulé)
- **Gestion admin** (ajout produit, commandes)
- **Promo, prix d’achat/vente, stock, codes promo**

## Structure

```
/
├── index.html
├── loto.html
├── catalogue.html
├── produit.html
├── panier.html
├── commande.html
├── admin-commandes.html
├── a6yjjbb79.html
├── contact.html
├── a-propos.html
├── cgv.html
├── mentions-legales.html
├── politique-confidentialite.html
├── assets/
│   ├── css/style.css
│   ├── js/
│   │   ├── common.js
│   │   ├── index.js
│   │   ├── catalogue.js
│   │   ├── produit.js
│   │   ├── panier.js
│   │   ├── commande.js
│   │   ├── loto.js
│   │   ├── admin-commandes.js
│   │   ├── admin-ajout-produit.js
│   │   └── contact.js
│   └── images/
```

## Utilisation

- **Le frontend** (ce dépôt) fonctionne avec un backend REST (voir `/api/produits`, `/api/commandes`, `/api/promos`).
- **Admin produit** : accès via a6yjjbb79.html (code admin : 3465)
- **Loto promo** : loto.html (tirage code promo sur paiement 300 F, probabilités : 25%/60%/15% pour 400/150/1000 F)

## Backend : à implémenter (Python/Flask, Node/Express...)

- `/api/produits` : GET/POST/PUT/DELETE
- `/api/commandes` : GET/POST
- `/api/promos` : GET/POST
- `/api/contact` : POST

## Auteur

Site généré par Copilot.