const platformButtons = document.querySelectorAll('.platform-btn');
const connectPanel = document.getElementById('connect-panel');
const connectMessage = document.getElementById('connect-message');
const connectAccount = document.getElementById('connect-account');
const connectFeedback = document.getElementById('connect-feedback');
const analysisPanel = document.getElementById('analysis-panel');
const resultsPanel = document.getElementById('results-panel');
const videoUrl = document.getElementById('video-url');
const videoGoal = document.getElementById('video-goal');
const analyzeVideo = document.getElementById('analyze-video');
const resultPlatform = document.getElementById('result-platform');
const resultAccount = document.getElementById('result-account');
const resultFollowers = document.getElementById('result-followers');
const resultScore = document.getElementById('result-score');
const hashtagsList = document.getElementById('hashtags-list');
const improvementList = document.getElementById('improvement-list');
const analysisLoader = document.getElementById('analysis-loader');

let selectedPlatform = '';
let accountConnected = false;
let accountFollowers = 0;

function resetConnection() {
  connectFeedback.textContent = '';
  analysisPanel.classList.add('hidden');
  resultsPanel.classList.add('hidden');
}

platformButtons.forEach((button) => {
  button.addEventListener('click', () => {
    selectedPlatform = button.dataset.platform;
    connectPanel.classList.remove('hidden');
    connectMessage.textContent = `Connecte ton compte ${selectedPlatform} pour démarrer l'analyse.`;
    resetConnection();
    platformButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');
  });
});

connectAccount.addEventListener('click', () => {
  const accountName = document.getElementById('account-name').value.trim();
  const followers = Number(document.getElementById('follower-count').value);

  if (!selectedPlatform) {
    connectFeedback.textContent = 'Sélectionne d’abord une plateforme.';
    return;
  }

  if (!accountName) {
    connectFeedback.textContent = 'Saisis le nom du compte.';
    return;
  }

  if (!followers || followers < 20) {
    connectFeedback.textContent = 'Le compte doit avoir au moins 20 abonnés.';
    return;
  }

  accountConnected = true;
  accountFollowers = followers;
  connectFeedback.textContent = '';
  analysisPanel.classList.remove('hidden');
  resultsPanel.classList.add('hidden');
  connectMessage.textContent = `Compte ${selectedPlatform} connecté : ${accountName} (${followers} abonnés).`;
});

function generateHashtags(goal, platform) {
  const base = ['#BoomUp', '#MIKO', '#Créateur', '#Viral'];
  const platformTags = {
    TikTok: ['#TikTokFrance', '#ForYou', '#FYP'],
    Instagram: ['#InstagramReel', '#InstaBoost', '#InstaViral'],
    Facebook: ['#FacebookVideo', '#BuzzFacebook', '#FacebookReel']
  };

  const goalTags = {
    viral: ['#Viral', '#Tendance', '#BoosteTonPost'],
    vente: ['#Achat', '#Produit', '#Clients'],
    engagement: ['#Like', '#Partage', '#Commentaire']
  };

  return [...new Set([...(platformTags[platform] || []), ...(goalTags[goal] || []), ...base])].slice(0, 7);
}

function generateSuggestions(goal) {
  const suggestions = {
    viral: [
      'Raccourcis à 30 secondes pour capter l’attention.',
      'Ajoute un texte accrocheur dès les premières secondes.',
      'Utilise une musique tendance en lien avec ton message.'
    ],
    vente: [
      'Présente clairement le bénéfice du produit.',
      'Ajoute un appel à l’action pour acheter maintenant.',
      'Rappelle la valeur et les témoignages clients.'
    ],
    engagement: [
      'Pose une question ouverte en fin de vidéo.',
      'Encourage les commentaires avec un sondage.',
      'Utilise un format interactif et dynamique.'
    ]
  };
  return suggestions[goal] || [];
}

function computeScore(followers, goal) {
  let score = Math.min(100, Math.max(40, Math.round((followers / 1000) * 20 + (goal === 'viral' ? 20 : goal === 'vente' ? 10 : 15))));
  return score;
}

analyzeVideo.addEventListener('click', () => {
  const url = videoUrl.value.trim();
  const goal = videoGoal.value;

  if (!accountConnected) {
    document.getElementById('analysis-feedback').textContent = 'Connecte d’abord un compte.';
    return;
  }

  if (!url) {
    document.getElementById('analysis-feedback').textContent = 'Entre l’URL de la vidéo.';
    return;
  }

  document.getElementById('analysis-feedback').textContent = '';
  analyzeVideo.disabled = true;
  analysisLoader.classList.remove('hidden');
  resultsPanel.classList.add('hidden');

  setTimeout(() => {
    analysisLoader.classList.add('hidden');
    analyzeVideo.disabled = false;

    const hashtags = generateHashtags(goal, selectedPlatform);
    const suggestions = generateSuggestions(goal);
    const score = computeScore(accountFollowers, goal);

    resultPlatform.textContent = selectedPlatform;
    resultAccount.textContent = document.getElementById('account-name').value.trim();
    resultFollowers.textContent = accountFollowers;
    resultScore.textContent = score;

    hashtagsList.innerHTML = hashtags.map((tag) => `<li>${tag}</li>`).join('');
    improvementList.innerHTML = suggestions.map((item) => `<li>${item}</li>`).join('');

    resultsPanel.classList.remove('hidden');
    resultsPanel.classList.add('fade-in');
    setTimeout(() => resultsPanel.classList.remove('fade-in'), 700);
  }, 1200);
});
