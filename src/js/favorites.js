import { getQuote } from './api.js';
import { getSavedQuote, saveQuote, getFavorites, removeFavorite } from './storage.js';

const quoteTextEl = document.getElementById('quote-text');
const quoteAuthorEl = document.getElementById('quote-author');
const listEl = document.getElementById('favorites-list');
const emptyEl = document.getElementById('favorites-empty');
const modalEl = document.getElementById('exercise-modal');
const modalContentEl = document.getElementById('exercise-modal-content');

async function loadQuote() {
  const cached = getSavedQuote();
  if (cached) {
    quoteTextEl.textContent = cached.quote;
    quoteAuthorEl.textContent = cached.author;
    return;
  }
  try {
    const data = await getQuote();
    saveQuote(data.quote, data.author);
    quoteTextEl.textContent = data.quote;
    quoteAuthorEl.textContent = data.author;
  } catch {
    quoteTextEl.textContent = 'Stay consistent and keep moving forward.';
  }
}

function renderFavorites() {
  const items = getFavorites();
  if (!items.length) {
    listEl.innerHTML = '';
    emptyEl.hidden = false;
    return;
  }
  emptyEl.hidden = true;
  listEl.innerHTML = items.map((ex) => `
    <li class="exercise-card">
      <div class="exercise-top">
        <span class="badge">WORKOUT</span>
        <button type="button" class="back-btn remove-btn" data-id="${ex._id}" style="margin:0;">🗑</button>
        <button type="button" class="btn-primary start-btn" data-id="${ex._id}">Start →</button>
      </div>
      <h3>${ex.name}</h3>
      <div class="exercise-meta">
        <span>Burned: ${ex.burnedCalories} / ${ex.time} min</span>
        <span>Body part: ${ex.bodyPart}</span>
        <span>Target: ${ex.target}</span>
      </div>
    </li>`).join('');
}

listEl.addEventListener('click', (e) => {
  const removeBtn = e.target.closest('.remove-btn');
  if (removeBtn) {
    removeFavorite(removeBtn.dataset.id);
    renderFavorites();
    return;
  }
  const startBtn = e.target.closest('.start-btn');
  if (startBtn) {
    const ex = getFavorites().find((item) => item._id === startBtn.dataset.id);
    if (!ex) return;
    modalContentEl.innerHTML = `
      <h2>${ex.name}</h2>
      <p>Rating: ${ex.rating} | Target: ${ex.target} | Body part: ${ex.bodyPart}</p>
      <p>Equipment: ${ex.equipment} | Burned: ${ex.burnedCalories} / ${ex.time} min</p>
      <p>${ex.description}</p>`;
    modalEl.hidden = false;
  }
});

document.getElementById('close-exercise-modal').addEventListener('click', () => {
  modalEl.hidden = true;
});

loadQuote();
renderFavorites();
