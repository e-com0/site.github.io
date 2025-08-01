// admin-ajout-produit.js
// Pour la page d'ajout/édition de produit, accès protégé

const CODE_ADMIN = "3465";

document.addEventListener('DOMContentLoaded', () => {
  // Gestion accès
  document.getElementById('codeForm').onsubmit = function(e) {
    e.preventDefault();
    const val = document.getElementById('codeInput').value.trim();
    if(val === CODE_ADMIN) {
      document.getElementById('code-check').style.display = "none";
      document.getElementById('add-product-form').classList.remove('hidden');
    } else {
      document.getElementById('code-error').style.display = "block";
    }
  };

  // Soumission du formulaire d'ajout produit
  document.getElementById('productForm').onsubmit = async function(e) {
    e.preventDefault();
    // Récupère les valeurs du formulaire
    const nom = document.getElementById('nom').value.trim();
    const description = document.getElementById('description').value.trim();
    const prix_achat = parseFloat(document.getElementById('prix_achat').value);
    const prix_vente = parseFloat(document.getElementById('prix_vente').value);
    const categorie = document.getElementById('categorie').value.trim();
    const stock = parseInt(document.getElementById('stock').value);
    const image = document.getElementById('image').value.trim();
    const codes_promo = document.getElementById('codes_promo').value.trim();

    // Prépare l'objet produit
    const produit = {
      nom,
      description,
      prix_achat,
      prix_vente,
      categorie,
      stock,
      image,
      codes_promo: codes_promo
        ? codes_promo.split(',').map(c => c.trim()).filter(c => c.length > 0)
        : []
    };

    // Envoi à l'API backend (POST /api/produits)
    try {
      const resp = await fetch('/api/produits', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(produit)
      });
      if(resp.ok) {
        document.getElementById('productForm').reset();
        document.getElementById('add-success').innerText = "Produit ajouté avec succès !";
        document.getElementById('add-success').style.color = "green";
      } else {
        const err = await resp.json();
        document.getElementById('add-success').innerText = "Erreur : " + (err.message || "Ajout impossible.");
        document.getElementById('add-success').style.color = "red";
      }
    } catch (err) {
      document.getElementById('add-success').innerText = "Erreur de connexion au serveur.";
      document.getElementById('add-success').style.color = "red";
    }
  };
});