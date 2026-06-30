const params = new URLSearchParams(window.location.search);
const selectedEmail = params.get('email');
const emailLabel = document.getElementById('selected-email');
const signupForm = document.getElementById('signup-form');
const feedback = document.getElementById('signup-feedback');

emailLabel.textContent = selectedEmail || 'Aucun email sélectionné';

signupForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const fullName = document.getElementById('full-name').value.trim();
  const password = document.getElementById('signup-password').value;

  if (!fullName || !password) {
    feedback.textContent = 'Merci de remplir tous les champs.';
    return;
  }

  if (password.length < 6) {
    feedback.textContent = 'Le mot de passe doit contenir au moins 6 caractères.';
    return;
  }

  feedback.textContent = '';
  window.location.href = 'dashboard.html';
});
