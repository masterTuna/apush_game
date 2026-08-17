import { PRESIDENTS_DATA } from './data/presidents.js';

const $ = (id) => document.getElementById(id);
const state = { active: false, revealed: false, selected: null, picks: [], timer: null, seconds: 60 };

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  $('startButton').addEventListener('click', startGame);
  $('escapeButton').addEventListener('click', escapeGame);
  $('tellButton').addEventListener('click', tellAnswers);
  $('resetButton').addEventListener('click', startGame);
  $('playAgainButton').addEventListener('click', startGame);
  $('closeTellModal').addEventListener('click', () => $('tellModal').classList.remove('open'));
  $('tellNewRoomButton').addEventListener('click', startGame);
});

function initTheme() {
  const saved = localStorage.getItem('presidents_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  $('theme-icon').textContent = saved === 'dark' ? '🌙' : '☀️';
  $('theme-toggle').addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next); localStorage.setItem('presidents_theme', next);
    $('theme-icon').textContent = next === 'dark' ? '🌙' : '☀️';
  });
}

function shuffle(items) { return [...items].sort(() => Math.random() - 0.5); }
function term(p) { return `${p.presidency_start_time.slice(0, 4)}–${p.presidency_end_time.slice(0, 4)} · ${p.total_terms} ${p.total_terms === 1 ? 'term' : 'terms'}`; }
function years(p) { return `${p.presidency_start_time.slice(0, 4)}–${p.presidency_end_time.slice(0, 4)}`; }
function startGame() {
  clearInterval(state.timer); state.active = true; state.revealed = false; state.selected = null; state.seconds = 60;
  state.picks = shuffle(PRESIDENTS_DATA).slice(0, 4).map(p => ({ ...p, event: p.historical_events[Math.floor(Math.random() * p.historical_events.length)], termCard: null, eventCard: null }));
  $('resultModal').classList.remove('open'); $('tellModal').classList.remove('open'); $('startButton').hidden = true; $('escapeButton').hidden = false; $('resetButton').hidden = false; $('tellButton').hidden = false; $('feedback').textContent = '';
  render(); tick(); state.timer = setInterval(() => { state.seconds--; tick(); if (state.seconds <= 0) finish(false); }, 1000);
}
function tick() {
  const min = String(Math.floor(state.seconds / 60)).padStart(2, '0'); const sec = String(state.seconds % 60).padStart(2, '0');
  $('timer').classList.toggle('urgent', state.seconds <= 10); $('timer').querySelector('strong').textContent = `${min}:${sec}`;
}
function cardLabel(type, number) { const card = state.picks.find(p => p.number === number); return type === 'term' ? term(card) : card.event; }
function render() {
  $('board').innerHTML = state.picks.map(p => `<article class="g4-dossier" data-president="${p.number}"><div class="g4-dossier-num">Presidential dossier</div><h2>${p.president_name}</h2><div class="g4-drop ${p.termCard ? 'filled' : ''}" data-drop="term" data-president="${p.number}"><span>${p.termCard ? cardLabel('term', p.termCard) : 'Drop term card here'}</span></div><div class="g4-drop event ${p.eventCard ? 'filled' : ''}" data-drop="event" data-president="${p.number}"><span>${p.eventCard ? cardLabel('event', p.eventCard) : 'Drop key event here'}</span></div></article>`).join('');
  const cards = (type) => {
    const assigned = new Set(state.picks.map(p => p[`${type}Card`]).filter(Boolean));
    return shuffle(state.picks.filter(p => !assigned.has(p.number))).map(p => `<button class="g4-match-card ${type} ${state.selected?.number === p.number && state.selected?.type === type ? 'selected' : ''}" draggable="true" data-type="${type}" data-president="${p.number}">${type === 'term' ? term(p) : p.event}</button>`).join('');
  };
  $('termCards').innerHTML = cards('term') || '<p class="g4-cleared">All term cards placed.</p>';
  $('eventCards').innerHTML = cards('event') || '<p class="g4-cleared">All event cards placed.</p>';
  document.querySelectorAll('.g4-match-card').forEach(card => {
    card.addEventListener('click', () => selectCard(card));
    card.addEventListener('dragstart', () => { state.selected = { number: Number(card.dataset.president), type: card.dataset.type }; });
  });
  document.querySelectorAll('.g4-drop').forEach(drop => {
    drop.addEventListener('click', () => state.selected ? place(drop) : removeCard(drop));
    drop.addEventListener('dragover', e => e.preventDefault());
    drop.addEventListener('drop', e => { e.preventDefault(); place(drop); });
  });
  $('escapeButton').disabled = state.revealed || !state.picks.every(p => p.termCard && p.eventCard);
}
function selectCard(card) {
  const selection = { number: Number(card.dataset.president), type: card.dataset.type };
  state.selected = state.selected?.number === selection.number && state.selected?.type === selection.type ? null : selection;
  render();
}
function place(drop) {
  if (!state.active || !state.selected || state.selected.type !== drop.dataset.drop) return;
  const target = state.picks.find(p => p.number === Number(drop.dataset.president));
  target[`${state.selected.type}Card`] = state.selected.number; state.selected = null; $('feedback').textContent = ''; render();
}
function removeCard(drop) {
  if (!state.active) return;
  const target = state.picks.find(p => p.number === Number(drop.dataset.president));
  if (!target[`${drop.dataset.drop}Card`]) return;
  target[`${drop.dataset.drop}Card`] = null; $('feedback').textContent = ''; render();
}
function escapeGame() {
  const correct = state.picks.every(p => p.termCard === p.number && p.eventCard === p.number);
  if (correct) finish(true);
  else $('feedback').textContent = 'The archive is still locked — some cards are in the wrong dossiers. Rearrange them and try Escape again.';
}
function tellAnswers() {
  if (!state.picks.length) startGame();
  const termSelections = state.picks.map(p => ({ president: p, selectedCard: p.termCard }));
  clearInterval(state.timer); state.active = false; state.revealed = true; state.selected = null;
  state.picks.forEach(p => { p.termCard = p.number; p.eventCard = p.number; });
  $('feedback').textContent = 'Answers revealed. Start a new room whenever you are ready to play again.';
  render(); showTellMessage(termSelections);
}
function showTellMessage(selections) {
  $('tellResults').innerHTML = selections.map(({ president, selectedCard }) => {
    const selectedPresident = state.picks.find(p => p.number === selectedCard);
    const correct = selectedCard === president.number;
    return `<div class="g4-tell-row"><strong>${president.president_name}</strong><span>${selectedPresident ? years(selectedPresident) : 'No selection'}</span><span>${years(president)}</span><b class="${correct ? 'right' : 'wrong'}">${correct ? '✓ Right' : '✕ Wrong'}</b></div>`;
  }).join('');
  $('tellModal').classList.add('open');
}
function finish(won) {
  if (!state.active) return; state.active = false; clearInterval(state.timer);
  const placed = state.picks.reduce((count, p) => count + Boolean(p.termCard) + Boolean(p.eventCard), 0);
  $('resultIcon').textContent = won ? '🏆' : '🔒'; $('resultTitle').textContent = won ? 'Archive unlocked!' : 'Time ran out';
  $('resultText').textContent = won ? `You escaped with ${state.seconds} seconds remaining.` : 'The archive locked before every dossier was complete.';
  $('resultScore').textContent = `${placed} of 8 matches secured`; $('resultModal').classList.add('open');
}
