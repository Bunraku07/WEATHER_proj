function normalizeCitySearchText(value) {
  return value.normalize("NFC")
    .replace(/[‘’‛ʼʻ`´]/g, "'")
    .replace(/[‐‑‒–—−]/g, "-")
    .toLocaleLowerCase("en-US");
}

function localizedName(names, language) {
  if (typeof names === "string") return names;
  const preferred = names?.[language] || [];
  const fallback = names?.[language === "uk" ? "en" : "uk"] || [];
  const script = language === "uk" ? /\p{Script=Cyrillic}/u : /\p{Script=Latin}/u;
  return preferred.find((name) => script.test(name)) || fallback.find((name) => script.test(name)) || preferred[0] || fallback[0] || "";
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

if (typeof module !== "undefined") module.exports = { findCityMatches, normalizeCitySearchText, localizedName };
