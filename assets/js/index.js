// Affiche les produits en vedette avec présentation moderne
document.addEventListener('DOMContentLoaded', async () => {
  const section = document.getElementById('featured-products');
  if (!section) return;
  section.innerHTML = `
    <h2 style="text-align:center;">Nos produits vedettes</h2>
    <div class="product-grid"></div>
  `;
  const grid = section.querySelector('.product-grid');
  // Récupère les produits du backend (extrait les 2 premiers comme vedette)
  let produits = [];
  try {
    const r = await fetch('/api/produits?vedette=1');
    produits = await r.json();
  } catch { produits = []; }
  if(!produits.length) grid.innerHTML = "<p>Aucun produit en vedette.</p>";
  produits.forEach(prod => {
    grid.innerHTML += `
      <div class="product-card">
        ${prod.promo_active ? `<span class="badge-promo">PROMO</span>` : ""}
        <img src="${prod.image}" alt="${prod.nom}">
        <h3>${prod.nom}</h3>
        <p>${prod.categorie || ""}</p>
        ${prod.promo_active ? `
          <p class="price-old">${prod.prix_vente.toFixed(2)} F</p>
          <p class="price-new">${prod.prix_promo.toFixed(2)} F</p>
        ` : `
          <p style="font-weight:bold;font-size:1.1em;">${prod.prix_vente.toFixed(2)} F</p>
        `}
        <a href="produit.html?id=${prod.id}" class="btn" style="margin-bottom:0.7em;">Voir</a>
        <button class="add-btn" onclick="addToCartIndex(${prod.id})">Ajouter au panier</button>
      </div>
    `;
  });
});
window.addToCartIndex = async function(id) {
  // Récupère le produit (pour avoir toutes les infos, sinon fail)
  let prod;
  try {
    const r = await fetch('/api/produits/' + id);
    prod = await r.json();
  } catch { return alert("Produit introuvable !"); }
  let cart = JSON.parse(localStorage.getItem('panier') || '[]');
  const found = cart.find(item => item.id === prod.id);
  if (found) found.qte += 1;
  else cart.push({id: prod.id, qte: 1});
  localStorage.setItem('panier', JSON.stringify(cart));
  alert("Produit ajouté au panier !");
};