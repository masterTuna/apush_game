import { PRESIDENTS_DATA, PRESIDENT_ALIASES } from './data/presidents.js';

let current5Presidents = [];
let activeRowNumber = null; // tracks which of the 5 rows the user is currently in

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  generateNew5PresidentsRound();
  setupGame2Actions();
});

// Theme Management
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

// Randomly pick 5 unique presidents
export function generateNew5PresidentsRound() {
  const shuffled = [...PRESIDENTS_DATA].sort(() => 0.5 - Math.random());
  current5Presidents = shuffled.slice(0, 5);

  render5PresidentsTable();
  closeResultsModal();
}
window.generateNew5PresidentsRound = generateNew5PresidentsRound;

// Extract Year from Date String (YYYY-MM-DD)
function getYearFromDate(dateStr) {
  if (!dateStr) return null;
  return parseInt(dateStr.split('-')[0], 10);
}

// Render 5 Rows Table
function render5PresidentsTable() {
  const tbody = document.getElementById('game2TableBody');
  if (!tbody) return;

  tbody.innerHTML = '';

  current5Presidents.forEach((pres, index) => {
    const tr = document.createElement('tr');
    tr.id = `g2-row-${pres.number}`;
    tr.dataset.number = pres.number;

    tr.innerHTML = `
      <td class="col-g2-num">
        <span class="badge-order">#${pres.number}</span>
      </td>

      <!-- Box 1: President Name -->
      <td class="col-g2-name">
        <div class="input-box-wrapper">
          <input 
            type="text" 
            class="box-input" 
            id="g2-name-${pres.number}" 
            placeholder="President Name..." 
            autocomplete="off"
            spellcheck="false"
          >
          <div id="g2-hint-${pres.number}"></div>
          <div id="feedback-name-${pres.number}"></div>
        </div>
      </td>

      <!-- Box 2: Total Terms -->
      <td class="col-g2-terms">
        <div class="input-box-wrapper">
          <input 
            type="number" 
            class="box-input" 
            id="g2-terms-${pres.number}" 
            placeholder="Terms (1-4)" 
            min="1" 
            max="4"
            autocomplete="off"
          >
          <div id="feedback-terms-${pres.number}"></div>
        </div>
      </td>

      <!-- Box 3: From Year -->
      <td class="col-g2-from">
        <div class="input-box-wrapper">
          <input 
            type="number" 
            class="box-input" 
            id="g2-from-${pres.number}" 
            placeholder="e.g. 1789" 
            min="1700" 
            max="2030"
            autocomplete="off"
          >
          <div id="feedback-from-${pres.number}"></div>
        </div>
      </td>

      <!-- Box 4: To Year -->
      <td class="col-g2-to">
        <div class="input-box-wrapper">
          <input 
            type="number" 
            class="box-input" 
            id="g2-to-${pres.number}" 
            placeholder="e.g. 1797" 
            min="1700" 
            max="2030"
            autocomplete="off"
          >
          <div id="feedback-to-${pres.number}"></div>
        </div>
      </td>

      <!-- Row Overall Status -->
      <td class="col-g2-status" id="g2-status-${pres.number}">
        <span class="status-pill" style="opacity:0.3;">—</span>
      </td>
    `;

    tbody.appendChild(tr);
  });

  // After rows are rendered, attach focus tracking and set first row active
  setupRowFocusTracking();
  if (current5Presidents.length > 0) {
    setActiveRow(current5Presidents[0].number);
  }
}

// Track which row the user is focused on
function setupRowFocusTracking() {
  const tbody = document.getElementById('game2TableBody');
  if (!tbody) return;

  tbody.addEventListener('focusin', (e) => {
    const row = e.target.closest('tr');
    if (row && row.dataset.number) {
      setActiveRow(parseInt(row.dataset.number, 10));
    }
  });

  tbody.addEventListener('click', (e) => {
    const row = e.target.closest('tr');
    if (row && row.dataset.number) {
      setActiveRow(parseInt(row.dataset.number, 10));
    }
  });
}

function setActiveRow(num) {
  activeRowNumber = num;
  document.querySelectorAll('#game2TableBody tr').forEach(r => {
    r.classList.toggle('active-row', parseInt(r.dataset.number, 10) === num);
  });
  const badge = document.getElementById('g2ActiveRowBadge');
  if (badge) badge.textContent = `Row #${num}`;
}

// Clean string for fuzzy name matching
function cleanString(str) {
  return (str || '')
    .toLowerCase()
    .replace(/[.,\/'#!$%\^&\*;:{}=\-_`~()]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function isPresidentNameMatch(inputName, pres) {
  const cleaned = cleanString(inputName);
  if (!cleaned) return false;

  const targetClean = cleanString(pres.president_name);
  if (cleaned === targetClean) return true;

  const aliases = PRESIDENT_ALIASES[pres.number] || [];
  return aliases.some(alias => cleanString(alias) === cleaned);
}

// Check Answers with Individual Box Level Indicators
export function checkGame2Answers() {
  let totalBoxesCorrect = 0;
  let totalPresidentsPerfect = 0;
  const totalBoxes = current5Presidents.length * 4; // 20 boxes

  current5Presidents.forEach(pres => {
    const nameInput = document.getElementById(`g2-name-${pres.number}`);
    const termsInput = document.getElementById(`g2-terms-${pres.number}`);
    const fromInput = document.getElementById(`g2-from-${pres.number}`);
    const toInput = document.getElementById(`g2-to-${pres.number}`);

    const feedbackName = document.getElementById(`feedback-name-${pres.number}`);
    const feedbackTerms = document.getElementById(`feedback-terms-${pres.number}`);
    const feedbackFrom = document.getElementById(`feedback-from-${pres.number}`);
    const feedbackTo = document.getElementById(`feedback-to-${pres.number}`);
    const statusCell = document.getElementById(`g2-status-${pres.number}`);

    const rawName = nameInput ? nameInput.value.trim() : '';
    const rawTerms = termsInput ? parseInt(termsInput.value.trim(), 10) : null;
    const rawFrom = fromInput ? parseInt(fromInput.value.trim(), 10) : null;
    const rawTo = toInput ? parseInt(toInput.value.trim(), 10) : null;

    const expectedFromYear = getYearFromDate(pres.presidency_start_time);
    const expectedToYear = getYearFromDate(pres.presidency_end_time);

    let rowScore = 0;

    // 1. Check President Name
    const nameOk = isPresidentNameMatch(rawName, pres);
    updateBoxValidation(nameInput, feedbackName, nameOk, pres.president_name);
    if (nameOk) rowScore++;

    // 2. Check Total Terms
    const termsOk = rawTerms === pres.total_terms;
    updateBoxValidation(termsInput, feedbackTerms, termsOk, `${pres.total_terms}`);
    if (termsOk) rowScore++;

    // 3. Check From Year
    const fromOk = rawFrom === expectedFromYear;
    updateBoxValidation(fromInput, feedbackFrom, fromOk, `${expectedFromYear}`);
    if (fromOk) rowScore++;

    // 4. Check To Year
    const toOk = rawTo === expectedToYear;
    updateBoxValidation(toInput, feedbackTo, toOk, `${expectedToYear}`);
    if (toOk) rowScore++;

    totalBoxesCorrect += rowScore;

    // Update row status badge
    if (statusCell) {
      if (rowScore === 4) {
        totalPresidentsPerfect++;
        statusCell.innerHTML = `<span class="status-pill status-correct">✓ 4/4 Full</span>`;
      } else {
        statusCell.innerHTML = `<span class="status-pill status-wrong">${rowScore}/4 Correct</span>`;
      }
    }
  });

  displayGame2ResultsModal(totalBoxesCorrect, totalBoxes, totalPresidentsPerfect);
}

// Helper to set individual box state & feedback text
function updateBoxValidation(inputEl, feedbackEl, isCorrect, correctValue) {
  if (!inputEl) return;

  inputEl.classList.remove('box-correct', 'box-wrong');

  if (isCorrect) {
    inputEl.classList.add('box-correct');
    if (feedbackEl) {
      feedbackEl.innerHTML = `<span class="box-feedback feedback-correct">✓ Correct</span>`;
    }
  } else {
    inputEl.classList.add('box-wrong');
    if (feedbackEl) {
      feedbackEl.innerHTML = `<span class="box-feedback feedback-wrong">✗ Answer: ${correctValue}</span>`;
    }
  }
}

// Score Popup Modal
function displayGame2ResultsModal(boxesCorrect, totalBoxes, perfectPresidents) {
  const backdrop = document.getElementById('resultsModalBackdrop');
  const countBoxesEl = document.getElementById('modalBoxesCorrect');
  const countPerfectEl = document.getElementById('modalPerfectPresidents');
  const scorePillEl = document.getElementById('modalScorePill');
  const titleEl = document.getElementById('modalResultsTitle');
  const iconEl = document.getElementById('modalResultsIcon');

  if (countBoxesEl) countBoxesEl.textContent = `${boxesCorrect} / ${totalBoxes}`;
  if (countPerfectEl) countPerfectEl.textContent = `${perfectPresidents} / 5`;

  const percent = Math.round((boxesCorrect / totalBoxes) * 100);

  if (scorePillEl) {
    scorePillEl.textContent = `Score: ${percent}% Accuracy (${boxesCorrect} of ${totalBoxes} boxes correct)`;
  }

  if (titleEl && iconEl) {
    if (perfectPresidents === 5) {
      iconEl.textContent = '🏆';
      titleEl.textContent = 'Perfect 5/5 Score!';
    } else if (boxesCorrect >= 14) {
      iconEl.textContent = '🌟';
      titleEl.textContent = 'Impressive Knowledge!';
    } else {
      iconEl.textContent = '📚';
      titleEl.textContent = 'Keep Practicing!';
    }
  }

  if (backdrop) {
    backdrop.classList.add('open');
  }
}

window.closeResultsModal = function() {
  const backdrop = document.getElementById('resultsModalBackdrop');
  if (backdrop) backdrop.classList.remove('open');
};

// ── Hint & Show Me ──────────────────────────────────────────

// Build "G. W." style initials from full name
function getInitialsHint(name) {
  if (!name) return '';
  const parts = name.trim().split(/\s+/);
  return parts.map(p => p[0].toUpperCase() + '.').join(' ');
}

function triggerHintForRow(rowNum) {
  const pres = current5Presidents.find(p => p.number === rowNum);
  if (!pres) return;

  const hintContainer = document.getElementById(`g2-hint-${rowNum}`);
  if (hintContainer) {
    hintContainer.innerHTML = `
      <div class="row-hint-badge">
        <span>💡 Initials:</span>
        <strong>${getInitialsHint(pres.president_name)}</strong>
      </div>`;
  }

  // Focus name input to help user
  const nameInput = document.getElementById(`g2-name-${rowNum}`);
  if (nameInput) nameInput.focus();
}

function triggerShowMeForRow(rowNum) {
  const pres = current5Presidents.find(p => p.number === rowNum);
  if (!pres) return;

  const nameInput  = document.getElementById(`g2-name-${rowNum}`);
  const termsInput = document.getElementById(`g2-terms-${rowNum}`);
  const fromInput  = document.getElementById(`g2-from-${rowNum}`);
  const toInput    = document.getElementById(`g2-to-${rowNum}`);
  const statusCell = document.getElementById(`g2-status-${rowNum}`);
  const tr         = document.getElementById(`g2-row-${rowNum}`);

  if (nameInput)  nameInput.value  = pres.president_name;
  if (termsInput) termsInput.value = pres.total_terms;
  if (fromInput)  fromInput.value  = getYearFromDate(pres.presidency_start_time);
  if (toInput)    toInput.value    = getYearFromDate(pres.presidency_end_time);

  // Clear old feedback, mark as revealed
  ['name','terms','from','to'].forEach(field => {
    const fb = document.getElementById(`feedback-${field}-${rowNum}`);
    if (fb) fb.innerHTML = '';
    const input = document.getElementById(`g2-${field}-${rowNum}`);
    if (input) input.classList.remove('box-correct', 'box-wrong');
  });

  if (statusCell) statusCell.innerHTML = `<span class="status-pill status-revealed">👁️ Revealed</span>`;
  if (tr) tr.classList.remove('row-wrong', 'row-correct');
}

// ── Event Setup ─────────────────────────────────────────────

function setupGame2Actions() {
  const checkTop    = document.getElementById('btnCheckTop');
  const checkBottom = document.getElementById('btnCheckBottom');
  const newRoundTop    = document.getElementById('btnNewRoundTop');
  const newRoundBottom = document.getElementById('btnNewRoundBottom');
  const hintBtn = document.getElementById('g2BtnHint');
  const showBtn = document.getElementById('g2BtnShow');

  if (checkTop)    checkTop.addEventListener('click', checkGame2Answers);
  if (checkBottom) checkBottom.addEventListener('click', checkGame2Answers);
  if (newRoundTop)    newRoundTop.addEventListener('click', generateNew5PresidentsRound);
  if (newRoundBottom) newRoundBottom.addEventListener('click', generateNew5PresidentsRound);

  if (hintBtn) hintBtn.addEventListener('click', () => {
    if (activeRowNumber != null) triggerHintForRow(activeRowNumber);
  });
  if (showBtn) showBtn.addEventListener('click', () => {
    if (activeRowNumber != null) triggerShowMeForRow(activeRowNumber);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeResultsModal();
  });
}
