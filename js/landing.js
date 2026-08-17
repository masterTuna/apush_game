// Landing Page Interactions & Theme Management

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  setupCardTiltEffects();
});

// Theme Management
function initTheme() {
  const savedTheme = localStorage.getItem('presidents_theme') || 'dark';
  applyTheme(savedTheme);

  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(newTheme);
      localStorage.setItem('presidents_theme', newTheme);
    });
  }
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const themeIcon = document.getElementById('theme-icon');
  if (themeIcon) {
    themeIcon.textContent = theme === 'dark' ? '🌙' : '☀️';
  }
}

// 3D Card Hover Tilt Micro-Interactions
function setupCardTiltEffects() {
  const cards = document.querySelectorAll('.game-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// Preview Modal Functions
function showPreviewModal(title, desc) {
  const backdrop = document.getElementById('previewModalBackdrop');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');

  if (backdrop && modalTitle && modalDesc) {
    modalTitle.textContent = title;
    modalDesc.textContent = desc;
    backdrop.classList.add('open');
  }
}

function closePreviewModal(e) {
  if (e && e.target && e.target.id !== 'previewModalBackdrop') {
    // clicked inside modal directly
    return;
  }
  const backdrop = document.getElementById('previewModalBackdrop');
  if (backdrop) {
    backdrop.classList.remove('open');
  }
}

// Close on ESC key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const backdrop = document.getElementById('previewModalBackdrop');
    if (backdrop && backdrop.classList.contains('open')) {
      backdrop.classList.remove('open');
    }
  }
});
