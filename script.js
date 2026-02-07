/**
 * Propose Day - For Jaan 💕
 * Interactive proposal & wish page
 */

(function () {
  'use strict';

  const hearts = ['💕', '💖', '💗', '💓', '💝', '❤️', '🌸'];
  const confettiColors = ['#e8a0bf', '#c75d7a', '#ffb6c1', '#d4a574', '#f8d7e8'];

  const hero = document.getElementById('hero');
  const letterSection = document.getElementById('letterSection');
  const proposalSection = document.getElementById('proposalSection');
  const yesSection = document.getElementById('yesSection');
  const noSection = document.getElementById('noSection');

  const openLetterBtn = document.getElementById('openLetterBtn');
  const proposeBtn = document.getElementById('proposeBtn');
  const yesBtn = document.getElementById('yesBtn');
  const noBtn = document.getElementById('noBtn');
  const tryAgainBtn = document.getElementById('tryAgainBtn');

  const heartsBg = document.getElementById('heartsBg');
  const floatingHearts = document.getElementById('floatingHearts');
  const confetti = document.getElementById('confetti');
  const heartBurst = document.getElementById('heartBurst');

  // Create background hearts
  function createBgHearts() {
    for (let i = 0; i < 20; i++) {
      const heart = document.createElement('span');
      heart.className = 'heart-bg';
      heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
      heart.style.left = Math.random() * 100 + '%';
      heart.style.animationDelay = Math.random() * 15 + 's';
      heart.style.animationDuration = 12 + Math.random() * 8 + 's';
      heartsBg.appendChild(heart);
    }
  }

  // Floating hearts in hero
  function createFloatingHearts() {
    const container = document.querySelector('.hero');
    if (!container) return;
    for (let i = 0; i < 12; i++) {
      const h = document.createElement('span');
      h.className = 'float-heart';
      h.textContent = hearts[Math.floor(Math.random() * hearts.length)];
      h.style.left = Math.random() * 100 + '%';
      h.style.top = Math.random() * 100 + '%';
      h.style.animationDelay = Math.random() * 4 + 's';
      h.style.animationDuration = 5 + Math.random() * 4 + 's';
      floatingHearts.appendChild(h);
    }
  }

  // Show section helper
  function show(section) {
    [hero, letterSection, proposalSection, yesSection, noSection].forEach(el => el.classList.add('hidden'));
    if (section) section.classList.remove('hidden');
  }

  // Open letter
  openLetterBtn.addEventListener('click', function () {
    show(letterSection);
    letterSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  // Show proposal question
  proposeBtn.addEventListener('click', function () {
    show(proposalSection);
    proposalSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  // Yes - celebration
  yesBtn.addEventListener('click', function () {
    show(yesSection);
    yesSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
    spawnConfetti();
    spawnHeartBurst();
  });

  function spawnConfetti() {
    if (!confetti) return;
    for (let i = 0; i < 50; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = Math.random() * 100 + '%';
      piece.style.top = '-10px';
      piece.style.background = confettiColors[Math.floor(Math.random() * confettiColors.length)];
      piece.style.animationDelay = Math.random() * 0.5 + 's';
      piece.style.animationDuration = 2 + Math.random() * 2 + 's';
      confetti.appendChild(piece);
      setTimeout(() => piece.remove(), 4000);
    }
  }

  function spawnHeartBurst() {
    if (!heartBurst) return;
    heartBurst.innerHTML = '';
    const burstHearts = ['💕', '💖', '💗', '💝', '❤️'];
    for (let i = 0; i < 15; i++) {
      const span = document.createElement('span');
      span.textContent = burstHearts[Math.floor(Math.random() * burstHearts.length)];
      span.style.animationDelay = i * 0.05 + 's';
      heartBurst.appendChild(span);
    }
  }

  // No - tease and try again
  noBtn.addEventListener('click', function () {
    show(noSection);
    noSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  tryAgainBtn.addEventListener('click', function () {
    show(proposalSection);
    proposalSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  // Init
  createBgHearts();
  createFloatingHearts();
})();
