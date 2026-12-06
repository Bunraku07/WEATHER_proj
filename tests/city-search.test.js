const assert = require("node:assert/strict");
const fs = require("node:fs");
const { findCityMatches, normalizeCitySearchText } = require("../city-search.js");

const kyiv = { id: "geonames:703448", names: { en: ["Kyiv", "Kiev"], uk: ["Київ"] } };
const london = { id: "geonames:2643743", names: { en: ["London"], uk: [] } };
const entries = [
  { city: kyiv, names: ["kyiv", "kiev", "київ"] },
  { city: london, names: ["london"] }
];

assert.deepEqual(findCityMatches(entries, "КИЇ"), [kyiv]);
assert.deepEqual(findCityMatches(entries, "kiev"), [kyiv]);
assert.deepEqual(findCityMatches(entries, "don"), []);
assert.deepEqual(findCityMatches(entries, "l", 1), [london]);

const punctuationCity = { id: "geonames:706950" };
const punctuationEntries = [{ city: punctuationCity, names: [normalizeCitySearchText("Кам’янець‑Подільський")] }];
assert.deepEqual(findCityMatches(punctuationEntries, "Кам'янець-Подільський"), [punctuationCity]);

const dataset = JSON.parse(fs.readFileSync("data/cities-en-uk.json", "utf8"));
const field = Object.fromEntries(dataset.fields.map((name, index) => [name, index]));
const cityIndex = dataset.cities.map((row) => ({
  city: { id: row[field.id] },
  names: [...row[field.en], ...row[field.uk]].map(normalizeCitySearchText)
}));
assert.deepEqual(findCityMatches(cityIndex, "Кам'янець-Подільський").map((item) => item.id), ["geonames:706950"]);
assert.deepEqual(findCityMatches(cityIndex, "Kamianets-Podilskyi").map((item) => item.id), ["geonames:706950"]);
assert.equal(cityIndex.some((item) => item.city.id === "geonames:13607662"), false);
assert(findCityMatches(cityIndex, "Cambridge").some((city) => city.id === "geonames:2653941"));
console.log("city-search checks passed");
