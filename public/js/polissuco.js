/* ════════════════════════════
   SECRET PAGE FLOW LOGIC
   Poção Polissuco — polissuco.js
════════════════════════════ */

// Generate CSS sparkles in the Polissuco hero
(function generateSparkles() {
  const container = document.getElementById('poly-sparkles');
  if (!container) return;
  const colors = ['#7ee87a', '#00e5ff', '#9b3dff', '#ffdf88', '#a0f0a0'];
  for (let i = 0; i < 50; i++) {
    const el = document.createElement('div');
    el.className = 'sparkle-dot';
    const size  = [3, 4, 5, 6, 8][Math.floor(Math.random() * 5)];
    const color = colors[Math.floor(Math.random() * colors.length)];
    const dur   = (2.5 + Math.random() * 4).toFixed(1);
    const delay = (Math.random() * 6).toFixed(1);
    el.style.cssText = `
      width:${size}px; height:${size}px;
      background:${color};
      left:${Math.random() * 100}%;
      top:${Math.random() * 100}%;
      box-shadow: 0 0 ${size * 3}px ${color};
      animation: twinkle ${dur}s ${delay}s ease-in-out infinite;
      opacity: 0;
    `;
    container.appendChild(el);
  }
})();

// ─── STEP 1: Ministry popup ───────────────────────────────────
function ministryYes() {
  const overlay = document.getElementById('ministry-overlay');
  overlay.classList.add('hidden');
  setTimeout(() => { window.location.href = '/'; }, 400);
}

function ministryNo() {
  const overlay = document.getElementById('ministry-overlay');
  overlay.classList.add('hidden');
  setTimeout(() => {
    overlay.style.display = 'none';
    const passOverlay = document.getElementById('password-overlay');
    passOverlay.classList.add('active');
    document.getElementById('secret-password-input').focus();
  }, 400);
}

// ─── STEP 2: Password check ───────────────────────────────────
function checkPassword() {
  const input    = document.getElementById('secret-password-input');
  const errorEl  = document.getElementById('password-error');
  const normalized = input.value.trim().toLowerCase().replace(/\s+/g, ' ');

  const accepted = [
    'juro solenemente não fazer nada de bom',
    'juro solenemente n fazer nada de bom',
    'juro solenemente nao fazer nada de bom',
  ];

  if (accepted.includes(normalized)) {
    input.classList.remove('error');
    errorEl.classList.remove('visible');

    const passOverlay = document.getElementById('password-overlay');
    passOverlay.style.opacity    = '0';
    passOverlay.style.transition = 'opacity 0.5s ease';

    setTimeout(() => {
      passOverlay.style.display = 'none';
      const potionPage = document.getElementById('potion-page');
      potionPage.classList.add('active');
      document.title = 'Poção Polissuco | Poções e Soluções';
      window.scrollTo(0, 0);
    }, 500);
  } else {
    input.classList.add('error');
    errorEl.classList.add('visible');
    input.value = '';
    setTimeout(() => {
      input.classList.remove('error');
      input.focus();
    }, 600);
  }
}

// ─── STEP 3: Purchase modal ───────────────────────────────────
function buyPolissuco() {
  document.getElementById('poly-checkout-modal').classList.add('active');
}

function closePolyModal() {
  document.getElementById('poly-checkout-modal').classList.remove('active');
}

document.getElementById('poly-checkout-modal').addEventListener('click', function (e) {
  if (e.target === this) closePolyModal();
});

// Allow Enter key on password input
document.getElementById('secret-password-input').addEventListener('keydown', function (e) {
  if (e.key === 'Enter') checkPassword();
});
