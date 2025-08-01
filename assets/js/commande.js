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
document.addEventListener('DOMContentLoaded', async () => {
  const summary = document.getElementById('order-summary');
  const cart = await getCartDetails();
  if (!cart.length) {
    summary.innerHTML = "<p>Votre panier est vide.</p>";
    document.getElementById('order-form').style.display = 'none';
    return;
  }
  let total = 0;
  summary.innerHTML = "<ul>" + cart.map(item => {
    let price = item.promo_active ? item.prix_promo : item.prix_vente;
    total += price * item.qte;
    return `<li>${item.nom} × ${item.qte} : ${(price * item.qte).toFixed(2)} F</li>`;
  }).join('') + `</ul><p><b>Total : ${total.toFixed(2)} F</b></p>`;
  document.getElementById('order-form').onsubmit = async function(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(this));
    // Envoie la commande au backend
    try {
      const resp = await fetch('/api/commandes', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({
          ...data,
          panier: cart,
        })
      });
      if(resp.ok) {
        localStorage.removeItem('panier');
        document.getElementById('confirmation').innerHTML = "<b>Merci pour votre commande ! Un email de confirmation va vous être envoyé.</b>";
        this.style.display = 'none';
        summary.style.display = 'none';
      } else {
        document.getElementById('confirmation').innerHTML = "<b>Erreur lors de la validation. Veuillez réessayer.</b>";
      }
    } catch {
      document.getElementById('confirmation').innerHTML = "<b>Erreur de connexion au serveur.</b>";
    }
  };
});