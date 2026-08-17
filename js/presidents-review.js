import { PRESIDENTS_DATA } from './data/presidents.js';

let currentFilter = 'all';
let searchQuery = '';

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderPresidentsCards();
  setupSearchAndFilters();
});

function initTheme() {
  const savedTheme = localStorage.getItem('presidents_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  const themeIcon = document.getElementById('theme-icon');
  if (themeIcon) {
    themeIcon.textContent = savedTheme === 'dark' ? '🌙' : '☀️';
  }

  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('presidents_theme', next);
      if (themeIcon) themeIcon.textContent = next === 'dark' ? '🌙' : '☀️';
    });
  }
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  const parts = dateStr.split('-');
  if (parts.length < 3) return dateStr;
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function renderPresidentsCards() {
  const grid = document.getElementById('presidentsGrid');
  const countBadge = document.getElementById('visibleCountBadge');
  if (!grid) return;

  const filtered = PRESIDENTS_DATA.filter(pres => {
    if (currentFilter === 'unexpected' && !pres.unexpected_event) {
      return false;
    }
    if (currentFilter === 'multi-term' && pres.total_terms < 2) {
      return false;
    }
    if (currentFilter === 'single-term' && pres.total_terms !== 1) {
      return false;
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const nameMatch = pres.president_name.toLowerCase().includes(q);
      const numberMatch = pres.number.toString() === q || `#${pres.number}` === q;
      const unexpMatch = pres.unexpected_event && pres.unexpected_event.toLowerCase().includes(q);
      const eventMatch = pres.historical_events.some(e => e.toLowerCase().includes(q));

      if (!nameMatch && !numberMatch && !unexpMatch && !eventMatch) {
        return false;
      }
    }

    return true;
  });

  if (countBadge) {
    countBadge.textContent = `Showing ${filtered.length} of ${PRESIDENTS_DATA.length}`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="no-results-msg">
        <div style="font-size: 2.5rem; margin-bottom: 0.5rem;">🔍</div>
        <p>No presidents found matching "<strong>${searchQuery}</strong>".</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(pres => {
    const startDate = formatDate(pres.presidency_start_time);
    const endDate = formatDate(pres.presidency_end_time);

    const unexpectedHtml = pres.unexpected_event ? `
      <div class="pres-unexpected-box">
        <span class="pres-unexpected-icon">⚡</span>
        <div>
          <strong>Notable Event:</strong> ${pres.unexpected_event}
        </div>
      </div>
    ` : '';

    const eventsHtml = pres.historical_events && pres.historical_events.length > 0 ? `
      <div class="pres-events-header">Key Historical Events</div>
      <ul class="pres-events-list">
        ${pres.historical_events.map(ev => `<li class="pres-event-item">${ev}</li>`).join('')}
      </ul>
    ` : '';

    return `
      <div class="pres-card" id="card-${pres.number}">
        <div class="pres-card-top">
          <span class="pres-badge-num">President #${pres.number}</span>
          <span class="pres-terms-badge">${pres.total_terms} ${pres.total_terms === 1 ? 'Term' : 'Terms'}</span>
        </div>

        <h3 class="pres-name">${pres.president_name}</h3>
        <div class="pres-dates">
          <span>📅</span>
          <span>${startDate} – ${endDate}</span>
        </div>

        ${unexpectedHtml}
        ${eventsHtml}
      </div>
    `;
  }).join('');
}

function setupSearchAndFilters() {
  const searchInput = document.getElementById('searchPresidents');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim();
      renderPresidentsCards();
    });
  }

  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter || 'all';
      renderPresidentsCards();
    });
  });
}
