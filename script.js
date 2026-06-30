const loginEmailForm = document.getElementById('login-form');
const feedback = document.getElementById('feedback');
const googleButton = document.getElementById('google-button');
const appleButton = document.getElementById('apple-button');
const tiktokButton = document.getElementById('tiktok-button');
const emailButton = document.getElementById('email-button');
const forgotPasswordLink = document.getElementById('forgot-password');
const auth = firebase.auth();

function showLoginForm() {
  loginEmailForm.classList.remove('hidden');
  feedback.textContent = '';
  document.getElementById('email').focus();
}

function showError(message) {
  feedback.textContent = message;
  feedback.classList.remove('success');
}

function showSuccess(message) {
  feedback.textContent = message;
  feedback.classList.add('success');
}

if (googleButton) {
  googleButton.addEventListener('click', async () => {
    const provider = new firebase.auth.GoogleAuthProvider();
    try {
      await auth.signInWithPopup(provider);
      window.location.href = 'dashboard.html';
    } catch (error) {
      showError(error.message || 'Impossible de se connecter avec Google.');
    }
  });
}

if (appleButton) {
  appleButton.addEventListener('click', async () => {
    const provider = new firebase.auth.OAuthProvider('apple.com');
    provider.addScope('email');
    provider.addScope('name');
    try {
      await auth.signInWithPopup(provider);
      window.location.href = 'dashboard.html';
    } catch (error) {
      showError(error.message || 'Impossible de se connecter avec Apple.');
    }
  });
}

if (tiktokButton) {
  tiktokButton.addEventListener('click', () => {
    const clientId = 'YOUR_TIKTOK_CLIENT_ID';
    const redirectUri = encodeURIComponent(window.location.origin + '/tiktok-callback.html');
    const state = encodeURIComponent('boomup_' + Date.now());
    const scope = encodeURIComponent('user.info.basic,video.list');
    const authUrl = `https://open-api.tiktok.com/platform/oauth/connect/?client_key=${clientId}&redirect_uri=${redirectUri}&response_type=code&scope=${scope}&state=${state}`;
    window.location.href = authUrl;
  });
}

if (emailButton) {
  emailButton.addEventListener('click', () => {
    showLoginForm();
  });
}

if (forgotPasswordLink) {
  forgotPasswordLink.addEventListener('click', async () => {
    const email = document.getElementById('email').value.trim();
    if (!email) {
      showError('Entrez votre adresse email pour réinitialiser le mot de passe.');
      return;
    }
    try {
      await auth.sendPasswordResetEmail(email);
      showSuccess('Email de réinitialisation envoyé. Vérifiez votre boîte de réception.');
    } catch (error) {
      showError(error.message || 'Impossible d’envoyer le mail de réinitialisation.');
    }
  });
}

if (loginEmailForm) {
  loginEmailForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    if (!email || !password) {
      showError('Merci de remplir tous les champs.');
      return;
    }

    if (password.length < 6) {
      showError('Le mot de passe doit contenir au moins 6 caractères.');
      return;
    }

    try {
      await auth.signInWithEmailAndPassword(email, password);
      window.location.href = 'dashboard.html';
    } catch (error) {
      if (error.code === 'auth/user-not-found') {
        try {
          await auth.createUserWithEmailAndPassword(email, password);
          window.location.href = 'dashboard.html';
          return;
        } catch (signUpError) {
          showError(signUpError.message || 'Erreur lors de la création du compte.');
          return;
        }
      }
      showError(error.message || 'Impossible de se connecter avec cet email.');
    }
  });
}
