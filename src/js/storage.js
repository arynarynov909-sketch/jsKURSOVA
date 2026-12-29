const QUOTE_KEY = 'your_energy_quote';
const FAV_KEY = 'your_energy_favorites';

export function getSavedQuote() {
  try {
    const raw = localStorage.getItem(QUOTE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    return data.date === new Date().toISOString().slice(0, 10) ? data : null;
  } catch {
    return null;
  }
}

export function saveQuote(quote, author) {
  localStorage.setItem(QUOTE_KEY, JSON.stringify({ quote, author, date: new Date().toISOString().slice(0, 10) }));
}

export function getFavorites() {
  try {
    return JSON.parse(localStorage.getItem(FAV_KEY) || '[]');
  } catch {
    return [];
  }
}

export const isFavorite = (id) => getFavorites().some((item) => item._id === id);

export function toggleFavorite(exercise) {
  const list = getFavorites();
  const exists = list.some((item) => item._id === exercise._id);
  const updated = exists ? list.filter((item) => item._id !== exercise._id) : [...list, exercise];
  localStorage.setItem(FAV_KEY, JSON.stringify(updated));
  return !exists;
}

export function removeFavorite(id) {
  const updated = getFavorites().filter((item) => item._id !== id);
  localStorage.setItem(FAV_KEY, JSON.stringify(updated));
  return updated;
}
