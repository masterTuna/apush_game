import { PRESIDENTS_DATA, getInitialsHint, PRESIDENT_ALIASES } from './data/presidents.js';

let activeRowNumber = 1;
let revealedRows = new Set();

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderQuizTable();
  setupRowSelection();
  setupToolbarActions();
  setupCheckAnswerButtons();
  setupKeyboardShortcuts();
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

// Render 46 Rows
function renderQuizTable() {
  const tbody = document.getElementById('quizTableBody');
  if (!tbody) return;

  tbody.innerHTML = '';

  PRESIDENTS_DATA.forEach((pres) => {
    const tr = document.createElement('tr');
    tr.id = `row-${pres.number}`;
    tr.dataset.number = pres.number;
    if (pres.number === 1) tr.classList.add('active-row');

    tr.innerHTML = `
      <td class="col-num">
        <span class="badge-order">#${pres.number}</span>
      </td>
      <td class="col-name">
        <input 
          type="text" 
          class="table-input name-input" 
          id="name-${pres.number}" 
          data-number="${pres.number}" 
          placeholder="President Name..." 
          autocomplete="off"
          spellcheck="false"
        >
        <div id="hint-container-${pres.number}"></div>
        <div id="correction-container-${pres.number}"></div>
      </td>
      <td class="col-terms">
        <input 
          type="number" 
          class="table-input terms-input" 
          id="terms-${pres.number}" 
          data-number="${pres.number}" 
          placeholder="Terms" 
          min="1" 
          max="4"
          autocomplete="off"
        >
      </td>
      <td class="col-status" id="status-cell-${pres.number}">
        <span class="status-pill" style="opacity:0.3;">—</span>
      </td>
    `;

    tbody.appendChild(tr);
  });

  updateToolbarActiveRow(1);
}

// Setup Focus & Active Row Tracking
function setupRowSelection() {
  const tbody = document.getElementById('quizTableBody');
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
  if (num < 1 || num > PRESIDENTS_DATA.length) return;
  activeRowNumber = num;

  document.querySelectorAll('.quiz-table tbody tr').forEach(r => {
    r.classList.toggle('active-row', parseInt(r.dataset.number, 10) === num);
  });

  updateToolbarActiveRow(num);
}

function updateToolbarActiveRow(num) {
  const badge = document.getElementById('activeRowBadge');
  if (badge) {
    badge.textContent = `Row #${num}`;
  }
}

// Floating Action Toolbar (Hint & Show Me)
function setupToolbarActions() {
  const hintBtn = document.getElementById('btnToolbarHint');
  const showBtn = document.getElementById('btnToolbarShow');

  if (hintBtn) {
    hintBtn.addEventListener('click', () => {
      triggerHintForRow(activeRowNumber);
    });
  }

  if (showBtn) {
    showBtn.addEventListener('click', () => {
      triggerShowMeForRow(activeRowNumber);
    });
  }
}

// Provide Initials Hint
export function triggerHintForRow(rowNum) {
  const pres = PRESIDENTS_DATA.find(p => p.number === rowNum);
  if (!pres) return;

  const hintContainer = document.getElementById(`hint-container-${rowNum}`);
  if (!hintContainer) return;

  const initials = getInitialsHint(pres.president_name);
  hintContainer.innerHTML = `
    <div class="row-hint-badge">
      <span>💡 Initials Hint:</span>
      <strong>${initials}</strong>
    </div>
  `;

  // Focus the name input
  const nameInput = document.getElementById(`name-${rowNum}`);
  if (nameInput) nameInput.focus();
}

// Reveal Answer
export function triggerShowMeForRow(rowNum) {
  const pres = PRESIDENTS_DATA.find(p => p.number === rowNum);
  if (!pres) return;

  const nameInput = document.getElementById(`name-${rowNum}`);
  const termsInput = document.getElementById(`terms-${rowNum}`);
  const statusCell = document.getElementById(`status-cell-${rowNum}`);
  const tr = document.getElementById(`row-${rowNum}`);

  if (nameInput) nameInput.value = pres.president_name;
  if (termsInput) termsInput.value = pres.total_terms;

  revealedRows.add(rowNum);

  if (statusCell) {
    statusCell.innerHTML = `<span class="status-pill status-revealed">👁️ Revealed</span>`;
  }
  if (tr) {
    tr.classList.remove('row-wrong', 'row-correct');
  }

  // Clear any existing correction display
  const corrContainer = document.getElementById(`correction-container-${rowNum}`);
  if (corrContainer) corrContainer.innerHTML = '';
}

// Validation & Checking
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

  // Check alias dictionary
  const aliases = PRESIDENT_ALIASES[pres.number] || [];
  return aliases.some(alias => cleanString(alias) === cleaned);
}

// Check Answers Logic
function setupCheckAnswerButtons() {
  const topBtn = document.getElementById('btnCheckTop');
  const bottomBtn = document.getElementById('btnCheckBottom');
  const resetBtn = document.getElementById('btnResetTable');

  if (topBtn) topBtn.addEventListener('click', checkAnswers);
  if (bottomBtn) bottomBtn.addEventListener('click', checkAnswers);
  if (resetBtn) resetBtn.addEventListener('click', resetQuizTable);
}

export function checkAnswers() {
  let correctCount = 0;
  let wrongCount = 0;
  let blankCount = 0;

  PRESIDENTS_DATA.forEach(pres => {
    const nameInput = document.getElementById(`name-${pres.number}`);
    const termsInput = document.getElementById(`terms-${pres.number}`);
    const statusCell = document.getElementById(`status-cell-${pres.number}`);
    const corrContainer = document.getElementById(`correction-container-${pres.number}`);
    const tr = document.getElementById(`row-${pres.number}`);

    const rawName = nameInput ? nameInput.value.trim() : '';
    const rawTerms = termsInput ? termsInput.value.trim() : '';

    // Check if row is completely blank
    if (!rawName && !rawTerms) {
      blankCount++;
      if (tr) tr.classList.remove('row-correct', 'row-wrong');
      if (statusCell && !revealedRows.has(pres.number)) {
        statusCell.innerHTML = `<span class="status-pill" style="opacity:0.3;">—</span>`;
      }
      if (corrContainer) corrContainer.innerHTML = '';
      return;
    }

    const nameCorrect = isPresidentNameMatch(rawName, pres);
    const termsCorrect = parseInt(rawTerms, 10) === pres.total_terms;

    if (nameCorrect && termsCorrect) {
      correctCount++;
      if (tr) {
        tr.classList.add('row-correct');
        tr.classList.remove('row-wrong');
      }
      if (statusCell) {
        statusCell.innerHTML = `<span class="status-pill status-correct">✓ Correct</span>`;
      }
      if (corrContainer) corrContainer.innerHTML = '';
    } else {
      wrongCount++;
      if (tr) {
        tr.classList.add('row-wrong');
        tr.classList.remove('row-correct');
      }
      if (statusCell) {
        statusCell.innerHTML = `<span class="status-pill status-wrong">✗ Incorrect</span>`;
      }
      if (corrContainer) {
        corrContainer.innerHTML = `
          <div class="row-answer-correction">
            Correct: ${pres.president_name} (${pres.total_terms} ${pres.total_terms === 1 ? 'Term' : 'Terms'})
          </div>
        `;
      }
    }
  });

  displayResultsModal(correctCount, wrongCount, blankCount, revealedRows.size);
}

// Display Floating Results Square Popup
function displayResultsModal(correct, wrong, blank, showMeCount = 0) {
  const backdrop = document.getElementById('resultsModalBackdrop');
  const countCorrectEl = document.getElementById('modalCountCorrect');
  const countWrongEl = document.getElementById('modalCountWrong');
  const countBlankEl = document.getElementById('modalCountBlank');
  const countShowMeEl = document.getElementById('modalCountShowMe');
  const scorePillEl = document.getElementById('modalScorePill');
  const titleEl = document.getElementById('modalResultsTitle');
  const iconEl = document.getElementById('modalResultsIcon');

  if (countCorrectEl) countCorrectEl.textContent = correct;
  if (countWrongEl) countWrongEl.textContent = wrong;
  if (countBlankEl) countBlankEl.textContent = blank;
  if (countShowMeEl) countShowMeEl.textContent = showMeCount;

  const attempted = correct + wrong;
  const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;

  if (scorePillEl) {
    scorePillEl.textContent = `Attempted: ${attempted} / 46 (${accuracy}% Accuracy) • 👁️ ${showMeCount} Revealed`;
  }

  if (titleEl && iconEl) {
    if (correct >= 40) {
      iconEl.textContent = '🏆';
      titleEl.textContent = 'Presidential Scholar!';
    } else if (correct >= 20) {
      iconEl.textContent = '🌟';
      titleEl.textContent = 'Great Effort!';
    } else if (attempted === 0) {
      iconEl.textContent = '📝';
      titleEl.textContent = 'Table is Blank';
    } else {
      iconEl.textContent = '📚';
      titleEl.textContent = 'Good Practice!';
    }
  }

  if (backdrop) {
    backdrop.classList.add('open');
  }
}

// Global modal functions accessible from window
window.closeResultsModal = function() {
  const backdrop = document.getElementById('resultsModalBackdrop');
  if (backdrop) backdrop.classList.remove('open');
};

export function resetQuizTable() {
  if (!confirm('Are you sure you want to reset all answers?')) return;

  revealedRows.clear();
  PRESIDENTS_DATA.forEach(pres => {
    const nameInput = document.getElementById(`name-${pres.number}`);
    const termsInput = document.getElementById(`terms-${pres.number}`);
    const statusCell = document.getElementById(`status-cell-${pres.number}`);
    const hintContainer = document.getElementById(`hint-container-${pres.number}`);
    const corrContainer = document.getElementById(`correction-container-${pres.number}`);
    const tr = document.getElementById(`row-${pres.number}`);

    if (nameInput) nameInput.value = '';
    if (termsInput) termsInput.value = '';
    if (statusCell) statusCell.innerHTML = `<span class="status-pill" style="opacity:0.3;">—</span>`;
    if (hintContainer) hintContainer.innerHTML = '';
    if (corrContainer) corrContainer.innerHTML = '';
    if (tr) tr.classList.remove('row-correct', 'row-wrong');
  });

  closeResultsModal();
  setActiveRow(1);
}

// Arrow key navigation between rows
function setupKeyboardShortcuts() {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeResultsModal();
    }
  });
}
