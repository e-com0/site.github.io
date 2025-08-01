document.addEventListener('DOMContentLoaded', () => {
  // Navbar
  const navbar = document.getElementById('navbar');
  if (navbar) {
    navbar.innerHTML = `
      <a href="index.html">Accueil</a>
      <a href="catalogue.html">Catalogue</a>
      <a href="panier.html">Panier</a>
      <a href="contact.html">Contact</a>
      <a href="a-propos.html">À propos</a>
    `;
  }
  // Footer
  const footer = document.getElementById('footer');
  if (footer) {
    footer.innerHTML = `
      © ${new Date().getFullYear()} Ma Boutique — <a href="cgv.html">CGV</a> |
      <a href="mentions-legales.html">Mentions légales</a> |
      <a href="politique-confidentialite.html">Confidentialité</a>
    `;
  }
});