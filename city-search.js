function normalizeCitySearchText(value) {
  return value.normalize("NFC")
    .replace(/[‘’‛ʼʻ`´]/g, "'")
    .replace(/[‐‑‒–—−]/g, "-")
    .toLocaleLowerCase("en-US");
}

function findCityMatches(entries, query, limit = 10) {
  const prefix = normalizeCitySearchText(query.trim());
  if (!prefix) return [];
  const matches = [];
  for (const entry of entries) {
    if (entry.names.some((name) => name.startsWith(prefix))) matches.push(entry.city);
    if (matches.length === limit) break;
  }
  return matches;
}

if (typeof module !== "undefined") module.exports = { findCityMatches, normalizeCitySearchText };
