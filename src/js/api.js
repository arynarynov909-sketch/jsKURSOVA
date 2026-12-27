const BASE_URL = 'https://your-energy.b.goit.study/api';

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || `Request failed (${res.status})`);
  }
  return data;
}

export const getQuote = () => request('/quote');

export const getFilters = (filter, page = 1, limit = 12) => {
  const params = new URLSearchParams({ filter, page, limit });
  return request(`/filters?${params}`);
};

export const getExercises = (paramsObj) => {
  const params = new URLSearchParams(paramsObj);
  return request(`/exercises?${params}`);
};

export const getExerciseById = (id) => request(`/exercises/${id}`);

export const updateExerciseRating = (id, payload) =>
  request(`/exercises/${id}/rating`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });

export const subscribeEmail = (email) =>
  request('/subscription', {
    method: 'POST',
    body: JSON.stringify({ email }),
  });
