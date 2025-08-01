document.addEventListener('DOMContentLoaded', async () => {
  const url = new URL(window.location.href);
  const id = url.searchParams.get('id');
  let prod;
  try {
    const r = await fetch('/api/produits/' + id);
    prod = await r.json();
  } catch { prod = null; }
  const main = document.getElementById('product-container');
  if (!prod) {
    main.innerHTML = "<p>Produit introuvable.</p>";
    return;
  }
  main.innerHTML = `
    <div class="product-card" style="margin:auto;">
      ${prod.promo_active ? `<span class="badge-promo">PROMO</span>` : ""}
      <img src="${prod.image}" alt="${prod.nom}">
      <h2>${prod.nom}</h2>
      <p>${prod.description}</p>
      <p>Catégorie : ${prod.categorie}</p>
      <p>Stock restant : <b>${prod.stock}</b></p>
      ${prod.promo_active ? `
        <p class="price-old">${prod.prix_vente.toFixed(2)} F</p>
        <p class="price-new">${prod.prix_promo.toFixed(2)} F</p>
      ` : `
        <p style="font-weight:bold;font-size:1.1em;">${prod.prix_vente.toFixed(2)} F</p>
      `}
      <button id="add-to-cart" class="btn">Ajouter au panier</button>
    </div>
    <a href="catalogue.html">← Retour au catalogue</a>
  `;
  document.getElementById('add-to-cart').onclick = function() {
    let cart = JSON.parse(localStorage.getItem('panier') || '[]');
    const found = cart.find(item => item.id === prod.id);
    if (found) found.qte += 1;
    else cart.push({id: prod.id, qte: 1});
    localStorage.setItem('panier', JSON.stringify(cart));
    alert("Produit ajouté au panier !");
  };
});