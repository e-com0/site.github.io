// Affiche le panier et permet de modifier/valider
async function getCartDetails() {
  let cart = JSON.parse(localStorage.getItem('panier') || '[]');
  let produits = [];
  try {
    const r = await fetch('/api/produits');
    produits = await r.json();
  } catch { produits = []; }
  return cart.map(item => {
    const prod = produits.find(p => p.id === item.id);
    return prod ? {...prod, qte: item.qte} : null;
  }).filter(Boolean);
}
async function renderCart() {
  const container = document.getElementById('cart-container');
  const cart = await getCartDetails();
  if (!cart.length) {
    container.innerHTML = '<p>Votre panier est vide.</p>';
    return;
  }
  let total = 0;
  container.innerHTML = cart.map(item => {
    let price = item.promo_active ? item.prix_promo : item.prix_vente;
    total += price * item.qte;
    return `
      <div class="product-card" style="flex-direction:row;justify-content:space-between;">
        <img src="${item.image}" alt="${item.nom}" style="width:60px;">
        <span>${item.nom}</span>
        <span>
          <button onclick="updateQte(${item.id},-1)">-</button>
          ${item.qte}
          <button onclick="updateQte(${item.id},1)">+</button>
        </span>
        <span>${(price * item.qte).toFixed(2)} F</span>
        <button onclick="removeItem(${item.id})">Supprimer</button>
      </div>
    `;
  }).join('');
  container.innerHTML += `<hr><p><b>Total : ${total.toFixed(2)} F</b></p>
    <a href="commande.html" class="btn">Valider la commande</a>`;
}
window.updateQte = function(id, delta) {
  let cart = JSON.parse(localStorage.getItem('panier') || '[]');
  const item = cart.find(i => i.id === id);
  if (item) {
    item.qte += delta;
    if (item.qte < 1) cart = cart.filter(i => i.id !== id);
    localStorage.setItem('panier', JSON.stringify(cart));
  }
  renderCart();
};
window.removeItem = function(id) {
  let cart = JSON.parse(localStorage.getItem('panier') || '[]');
  cart = cart.filter(i => i.id !== id);
  localStorage.setItem('panier', JSON.stringify(cart));
  renderCart();
};
document.addEventListener('DOMContentLoaded', renderCart);