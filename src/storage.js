export function saveToLS(key, value) {
  const zip = JSON.stringify(value);
  localStorage.setItem(key, zip);
}

export function loadFromLS(key) {
  const zip = localStorage.getItem(key);
  if (!zip) return null;
  return JSON.parse(zip);
}
