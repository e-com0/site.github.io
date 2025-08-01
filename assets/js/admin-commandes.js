document.addEventListener('DOMContentLoaded', () => {
  const filtre = document.getElementById('filtre');
  const list = document.getElementById('admin-commandes-list');
  async function chargerCommandes(filtre) {
    let url = '/api/commandes';
    if(filtre && filtre !== "tous") url += "?filtre=" + filtre;
    let data = [];
    try {
      const r = await fetch(url);
      data = await r.json();
    } catch { data = []; }
    if(!data.length) {
      list.innerHTML = "<p>Aucune commande trouvée.</p>";
      return;
    }
    list.innerHTML = `
      <table>
        <thead>
          <tr><th>Date</th><th>Client</th><th>Produits</th><th>Total</th><th>Code promo</th></tr>
        </thead>
        <tbody>
          ${data.map(cmd => `
            <tr>
              <td>${new Date(cmd.date).toLocaleString()}</td>
              <td>${cmd.nom} <br>${cmd.email}</td>
              <td>
                <ul>
                ${cmd.panier.map(item => `<li>${item.nom} × ${item.qte}</li>`).join('')}
                </ul>
              </td>
              <td>${cmd.total.toFixed(2)} F</td>
              <td>${cmd.code_promo || '-'}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  }
  filtre.onchange = () => chargerCommandes(filtre.value);
  chargerCommandes(filtre.value);
});