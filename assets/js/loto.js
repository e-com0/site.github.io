document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('pay-btn').onclick = async function() {
    // Simuler paiement (remplace par intégration paiement réel si besoin)
    // Tirage aléatoire
    const rand = Math.random();
    let valeur;
    if (rand < 0.25) valeur = 400;
    else if (rand < 0.85) valeur = 150;
    else valeur = 1000;
    const code = "PROMO" + Math.floor(100000 + Math.random() * 900000);
    // Enregistrer le code promo pour l'utilisateur (backend)
    try {
      await fetch('/api/promos', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ valeur, code })
      });
      document.getElementById('loto-result').innerHTML =
        `Félicitations, vous avez gagné un code promo de <b>${valeur} F</b> : <b>${code}</b><br>Utilisez-le lors de votre prochaine commande !`;
    } catch {
      document.getElementById('loto-result').innerHTML = "Erreur lors de la génération du code promo. Réessayez.";
    }
  };
});