import {
  getQuote,
  getFilters,
  getExercises,
  getExerciseById,
  updateExerciseRating,
  subscribeEmail,
} from './js/api.js';
import { getSavedQuote, saveQuote, isFavorite, toggleFavorite } from './js/storage.js';

const state = { filter: 'Muscles', category: null, keyword: '', page: 1, activeExerciseId: null };

const quoteTextEl = document.getElementById('quote-text');
const quoteAuthorEl = document.getElementById('quote-author');
const cardsListEl = document.getElementById('cards-list');
const paginationEl = document.getElementById('pagination');
const filterTabsEl = document.getElementById('filter-tabs');
const sectionTitleEl = document.getElementById('section-title');
const searchFormEl = document.getElementById('search-form');
const backBtnEl = document.getElementById('back-btn');
const exerciseModalEl = document.getElementById('exercise-modal');
const exerciseModalContentEl = document.getElementById('exercise-modal-content');
const ratingModalEl = document.getElementById('rating-modal');
const ratingFormEl = document.getElementById('rating-form');
const ratingMsgEl = document.getElementById('rating-msg');
const subscribeFormEl = document.getElementById('subscribe-form');
const subscribeMsgEl = document.getElementById('subscribe-msg');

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

async function loadContent() {
  if (!state.category) {
    sectionTitleEl.textContent = 'Exercises';
    searchFormEl.hidden = true;
    backBtnEl.hidden = true;
    const data = await getFilters(state.filter, state.page, 12);
    cardsListEl.innerHTML = (data.results || []).map((item) => `
      <li class="category-card" data-category="${item.name}">
        <img src="${item.imgURL}" alt="${item.name}" loading="lazy" />
        <div class="category-overlay">
          <h3>${item.name}</h3>
          <span>${item.filter}</span>
        </div>
      </li>`).join('');
    renderPagination(Number(data.totalPages || 1));
  } else {
    sectionTitleEl.textContent = `Exercises / ${state.category}`;
    searchFormEl.hidden = false;
    backBtnEl.hidden = false;
    const keyMap = { Muscles: 'muscles', 'Body parts': 'bodypart', Equipment: 'equipment' };
    const params = { [keyMap[state.filter]]: state.category, page: state.page, limit: 10 };
    if (state.keyword) params.keyword = state.keyword;
    const data = await getExercises(params);
    const items = data.results || [];
    cardsListEl.innerHTML = items.length ? items.map((ex) => `
      <li class="exercise-card">
        <div class="exercise-top">
          <span class="badge">WORKOUT</span>
          <span>⭐ ${ex.rating}</span>
          <button type="button" class="btn-primary start-btn" data-id="${ex._id}">Start →</button>
        </div>
        <h3>${ex.name}</h3>
        <div class="exercise-meta">
          <span>Burned: ${ex.burnedCalories} / ${ex.time} min</span>
          <span>Body part: ${ex.bodyPart}</span>
          <span>Target: ${ex.target}</span>
        </div>
      </li>`).join('') : '<p>No exercises found.</p>';
    renderPagination(Number(data.totalPages || 1));
  }
}

function renderPagination(totalPages) {
  paginationEl.innerHTML = totalPages <= 1 ? '' : Array.from({ length: totalPages }, (_, i) => {
    const p = i + 1;
    return `<button type="button" class="page-btn ${p === state.page ? 'active' : ''}" data-page="${p}">${p}</button>`;
  }).join('');
}

async function openExerciseModal(id) {
  const ex = await getExerciseById(id);
  state.activeExerciseId = ex._id;
  const fav = isFavorite(ex._id);
  exerciseModalContentEl.innerHTML = `
    <h2>${ex.name}</h2>
    <p>Rating: ${ex.rating} | Target: ${ex.target} | Body part: ${ex.bodyPart}</p>
    <p>Equipment: ${ex.equipment} | Burned: ${ex.burnedCalories} / ${ex.time} min</p>
    <p>${ex.description}</p>
    <div style="display:flex;gap:10px;margin-top:16px;">
      <button type="button" class="btn-primary" id="fav-toggle-btn">${fav ? 'Remove from favorites' : 'Add to favorites'}</button>
      <button type="button" class="back-btn" id="open-rating-btn" style="color:#fff;border-color:#fff;">Give a rating</button>
    </div>`;
  exerciseModalEl.hidden = false;

  document.getElementById('fav-toggle-btn').addEventListener('click', (e) => {
    e.currentTarget.textContent = toggleFavorite(ex) ? 'Remove from favorites' : 'Add to favorites';
  });
  document.getElementById('open-rating-btn').addEventListener('click', () => {
    ratingMsgEl.textContent = '';
    ratingModalEl.hidden = false;
  });
}

filterTabsEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.filter-btn');
  if (!btn) return;
  filterTabsEl.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');
  state.filter = btn.dataset.filter;
  state.category = null;
  state.keyword = '';
  state.page = 1;
  searchFormEl.reset();
  loadContent();
});

cardsListEl.addEventListener('click', (e) => {
  const cat = e.target.closest('.category-card');
  if (cat) {
    state.category = cat.dataset.category;
    state.page = 1;
    loadContent();
    return;
  }
  const startBtn = e.target.closest('.start-btn');
  if (startBtn) openExerciseModal(startBtn.dataset.id);
});

backBtnEl.addEventListener('click', () => {
  state.category = null;
  state.keyword = '';
  state.page = 1;
  searchFormEl.reset();
  loadContent();
});

searchFormEl.addEventListener('submit', (e) => {
  e.preventDefault();
  state.keyword = e.target.keyword.value.trim();
  state.page = 1;
  loadContent();
});

paginationEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.page-btn');
  if (!btn) return;
  state.page = Number(btn.dataset.page);
  loadContent();
});

document.getElementById('close-exercise-modal').addEventListener('click', () => { exerciseModalEl.hidden = true; });
document.getElementById('close-rating-modal').addEventListener('click', () => { ratingModalEl.hidden = true; });

ratingFormEl.addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    await updateExerciseRating(state.activeExerciseId, {
      rate: Number(e.target.rate.value),
      email: e.target.email.value.trim(),
      review: e.target.review.value.trim(),
    });
    ratingMsgEl.textContent = 'Thank you for your rating!';
    ratingFormEl.reset();
    setTimeout(() => { ratingModalEl.hidden = true; }, 1000);
  } catch (err) {
    ratingMsgEl.textContent = err.message;
  }
});

subscribeFormEl.addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    const res = await subscribeEmail(e.target.email.value.trim());
    subscribeMsgEl.textContent = res.message || 'Subscribed successfully!';
    subscribeFormEl.reset();
  } catch (err) {
    subscribeMsgEl.textContent = err.message;
  }
});

loadQuote();
loadContent();
