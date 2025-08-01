document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.onsubmit = async function(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify(data)
      });
      document.getElementById('contact-confirmation').innerHTML = "<b>Merci pour votre message ! Nous vous répondrons rapidement.</b>";
      form.style.display = 'none';
    } catch {
      document.getElementById('contact-confirmation').innerHTML = "<b>Erreur lors de l'envoi. Veuillez réessayer.</b>";
    }
  }
});