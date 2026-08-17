import { PRESIDENTS_DATA } from './data/presidents.js';

const avatars = ['🎩', '📜', '🦅', '🏛️', '⭐', '🗽', '🦁', '🦉', '🛡️', '🦊', '🪶', '🦌'];
const state = { phase: 'idle', deck: [], dealt: [], hand: Array(5).fill(null), selectedSlot: null, hinted: new Set() };
const $ = (id) => document.getElementById(id);

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderHand();
  $('dealButton').addEventListener('click', advanceGame);
  $('playAgainButton').addEventListener('click', resetGame);
  $('hintButton').addEventListener('click', showHint);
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

function advanceGame() {
  if (state.phase === 'idle') {
    state.deck = [...PRESIDENTS_DATA].sort(() => Math.random() - .5).slice(0, 5);
    state.phase = 'dealing';
    dealCard();
  } else if (state.phase === 'dealing') dealCard();
  else if (state.phase === 'full') evaluateHand();
}

function dealCard() {
  if (state.dealt.length >= 5) return;
  const president = state.deck[state.dealt.length];
  state.dealt.push(president);
  const openSlot = state.hand.findIndex(card => !card);
  state.hand[openSlot] = president;
  renderDealtCard(president); renderFacts(president); renderHand(); updateControls();
  if (state.dealt.length === 5) state.phase = 'full';
  updateControls();
}

function updateControls() {
  const count = state.dealt.length;
  $('dealCounter').textContent = `${count} / 5 dealt`;
  $('gameStatus').textContent = count === 5 ? 'Hand ready' : count ? 'Place or swap cards' : 'Ready to deal';
  const button = $('dealButton');
  button.classList.toggle('phase-showhand', state.phase === 'full');
  button.textContent = state.phase === 'idle' ? '▶ Start' : state.phase === 'full' ? '✓ Show Hand' : '🃏 Next Card';
  $('hintButton').disabled = count === 0 || state.phase === 'result';
}

function avatar(president) { return avatars[(president.number - 1) % avatars.length]; }
function year(date) { return date.slice(0, 4); }
function renderDealtCard(p) {
  $('dealtZone').innerHTML = `<div class="pres-card dealing" aria-label="${p.president_name}"><div class="pres-card-inner"><div class="pres-card-back">🇺🇸</div><div class="pres-card-face"><span class="pres-card-number-badge">President #${p.number}</span><span class="pres-card-avatar">${avatar(p)}</span><strong class="pres-card-name">${p.president_name}</strong><span class="pres-card-year">${year(p.presidency_start_time)}–${year(p.presidency_end_time)}</span></div></div></div>`;
  requestAnimationFrame(() => document.querySelector('.pres-card')?.classList.add('flipped'));
}

function renderHand() {
  $('handGrid').innerHTML = state.hand.map((p, index) => {
    const classes = ['g3-slot'];
    if (!p && state.phase === 'dealing') classes.push('selectable');
    if (p) classes.push('filled');
    if (state.selectedSlot === index) classes.push('slot-selected-first');
    const hintNumber = p && state.hinted.has(p.number) ? `<span class="g3-slot-mini-num">#${p.number}</span>` : '';
    return `<button class="${classes.join(' ')}" data-slot="${index}" aria-label="Timeline position ${index + 1}${p ? `, ${p.president_name}` : ', empty'}">${p ? `<span class="g3-slot-order-badge">${index + 1}</span><span class="g3-slot-card-mini">${hintNumber}<span class="g3-slot-mini-avatar">${avatar(p)}</span><span class="g3-slot-mini-name">${p.president_name}</span><span class="g3-slot-mini-year">${year(p.presidency_start_time)}</span></span>` : `<span class="g3-slot-num">Slot ${index + 1}</span><span class="g3-slot-empty-icon">＋</span>`}</button>`;
  }).join('');
  document.querySelectorAll('.g3-slot').forEach(slot => slot.addEventListener('click', () => clickSlot(Number(slot.dataset.slot))));
  $('swapBanner').classList.toggle('visible', state.selectedSlot !== null);
}

function clickSlot(index) {
  if (!state.hand[index] || state.phase === 'idle') return;
  if (state.selectedSlot === null) state.selectedSlot = index;
  else if (state.selectedSlot === index) state.selectedSlot = null;
  else { [state.hand[state.selectedSlot], state.hand[index]] = [state.hand[index], state.hand[state.selectedSlot]]; state.selectedSlot = null; }
  renderHand();
}

function renderFacts(p) {
  const facts = p.ap_facts;
  const section = (label, key, className) => `<section class="g3-facts-section ${className}"><h3 class="g3-facts-section-title">${label}</h3><ul class="g3-facts-list">${facts[key].map(item => `<li>${item}</li>`).join('')}</ul></section>`;
  $('factsContent').innerHTML = `<div class="g3-facts-panel-header"><div><h2 class="g3-facts-pres-name">${p.president_name}</h2><p class="g3-facts-pres-meta">President #${p.number} · ${year(p.presidency_start_time)}–${year(p.presidency_end_time)}</p></div><span class="g3-facts-avatar">${avatar(p)}</span></div>${section('Legislation & government', 'legislative', 'legislative')}${section('Foreign policy', 'foreign', 'foreign')}${section('Turning points', 'turning_points', 'turning')}${p.unexpected_event ? `<p class="g3-facts-unexpected">⚡ ${p.unexpected_event}</p>` : ''}`;
  $('factsPanel').classList.add('visible');
}

function evaluateHand() {
  const ordered = state.hand.every((p, i) => i === 0 || state.hand[i - 1].number < p.number);
  state.hand.forEach((p, i) => document.querySelector(`[data-slot="${i}"]`)?.classList.add(ordered ? 'slot-result-correct' : 'slot-result-wrong'));
  $('resultIcon').textContent = ordered ? '🎉' : '❌';
  $('resultTitle').textContent = ordered ? 'Congratulations!' : 'Not quite in order';
  $('resultTitle').className = `g3-result-title ${ordered ? 'win' : 'lose'}`;
  $('resultSubtitle').textContent = ordered ? 'Your presidential timeline is in chronological order.' : 'Review the terms and try arranging the five cards again.';
  $('resultSequence').innerHTML = state.hand.map(p => `<div class="g3-result-seq-item ${ordered ? 'correct' : 'wrong'}"><span class="seq-avatar">${avatar(p)}</span><span>#${p.number}</span><span>${p.president_name.split(' ').at(-1)}</span></div>`).join('');
  $('resultModal').classList.add('open'); state.phase = 'result'; $('dealButton').disabled = true;
}

function showHint() {
  const president = state.dealt.at(-1);
  if (!president) return;
  state.hinted.add(president.number);
  renderHand();
  const toast = $('hintToast');
  toast.textContent = `Hint: ${president.president_name} is President #${president.number}.`;
  toast.classList.add('visible');
  clearTimeout(showHint.timeout);
  showHint.timeout = setTimeout(() => toast.classList.remove('visible'), 4200);
}

function resetGame() {
  state.phase = 'idle'; state.deck = []; state.dealt = []; state.hand = Array(5).fill(null); state.selectedSlot = null; state.hinted = new Set();
  $('resultModal').classList.remove('open'); $('dealButton').disabled = false; $('dealtZone').innerHTML = '<div class="g3-dealt-empty">Your next presidential card will appear here.</div>';
  $('factsPanel').classList.remove('visible'); $('factsContent').innerHTML = ''; $('hintToast').classList.remove('visible'); renderHand(); updateControls();
}
