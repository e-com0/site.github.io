document.addEventListener('DOMContentLoaded', async () => {
  // Récupère les produits
  let produits = [];
  try {
    const r = await fetch('/api/produits');
    produits = await r.json();
  } catch { produits = []; }
  // Filtres
  const filters = document.getElementById('filters');
  if (filters) {
    const categories = [...new Set(produits.map(p => p.categorie))];
    filters.innerHTML = `
      <label>Catégorie :
        <select id="catFilter">
          <option value="">Toutes</option>
          ${categories.map(c => `<option value="${c}">${c}</option>`).join('')}
        </select>
      </label>
      <input type="text" id="searchInput" placeholder="Recherche...">
    `;
  }
  function render() {
    let filtered = produits;
    const cat = document.getElementById('catFilter')?.value || "";
    const q = document.getElementById('searchInput')?.value.toLowerCase() || "";
    if (cat) filtered = filtered.filter(p => p.categorie === cat);
    if (q) filtered = filtered.filter(p => p.nom.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    const catalogue = document.getElementById('catalogue');
    if (catalogue) {
      catalogue.innerHTML = filtered.map(prod => `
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
      `).join('') || "<p>Aucun produit trouvé.</p>";
    }
  }
  document.getElementById('catFilter')?.addEventListener('change', render);
  document.getElementById('searchInput')?.addEventListener('input', render);
  render();
});
window.addToCartIndex = async function(id) {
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