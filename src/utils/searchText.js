export const normalizeSearch = value => value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('đ', 'd');

export function matchesSearch(query, parts) {
  const searchable = normalizeSearch(parts.filter(Boolean).join(' '));
  return normalizeSearch(query.trim()).split(/\s+/).every(word => searchable.includes(word));
}
