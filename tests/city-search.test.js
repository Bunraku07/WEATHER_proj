const assert = require("node:assert/strict");
const fs = require("node:fs");
const { findCityMatches, normalizeCitySearchText, localizedName } = require("../city-search.js");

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
assert.equal(localizedName({ en: ["Khmelnytskyi Oblast"], uk: ["Хмельницька область"] }, "uk"), "Хмельницька область");
assert.equal(localizedName({ en: ["Khmelnytskyi Oblast"], uk: ["Хмельницька область"] }, "en"), "Khmelnytskyi Oblast");
assert.equal(localizedName("Legacy English region", "uk"), "Legacy English region");
assert.equal(localizedName({ en: [], uk: ["Kamianka-Buzka", "Кам’янка-Бузька"] }, "uk"), "Кам’янка-Бузька");
assert.equal(localizedName({ en: [], uk: ["Kamianka-Buzka", "Кам’янка-Бузька"] }, "en"), "Kamianka-Buzka");
assert.equal(localizedName({ en: [], uk: ["Lvivska Oblast", "Львівська Область"] }, "uk"), "Львівська Область");
assert.equal(localizedName({ en: ["Lviv Oblast"], uk: ["Львівська Область"] }, "en"), "Lviv Oblast");

const punctuationCity = { id: "geonames:706950" };
const punctuationEntries = [{ city: punctuationCity, names: [normalizeCitySearchText("Кам’янець‑Подільський")] }];
assert.deepEqual(findCityMatches(punctuationEntries, "Кам'янець-Подільський"), [punctuationCity]);

const dataset = JSON.parse(fs.readFileSync("data/cities-en-uk.json", "utf8"));
const field = Object.fromEntries(dataset.fields.map((name, index) => [name, index]));
const cityIndex = dataset.cities.map((row) => ({
  city: { id: row[field.id], country_code: row[field.country_code], admin1: dataset.regions[row[field.admin1]] },
  names: [...row[field.en], ...row[field.uk]].map(normalizeCitySearchText)
}));
assert.deepEqual(findCityMatches(cityIndex, "Кам'янець-Подільський").map((item) => item.id), ["geonames:706950"]);
assert.deepEqual(findCityMatches(cityIndex, "Kamianets-Podilskyi").map((item) => item.id), ["geonames:706950"]);
const kamianetsRow = dataset.cities.find((row) => row[field.id] === "geonames:706950");
const regionNames = dataset.regions[kamianetsRow[field.admin1]];
assert.equal(regionNames.uk[0], "Хмельницька область");
assert.equal(regionNames.en[0], "Khmelnytskyi Oblast");
const kamiankaRow = dataset.cities.find((row) => row[field.id] === "geonames:707027");
assert.equal(localizedName({ en: kamiankaRow[field.en], uk: kamiankaRow[field.uk] }, "uk"), "Кам’янка-Бузька");
assert.equal(localizedName(dataset.regions[kamiankaRow[field.admin1]], "uk"), "Львівська Область");
const zywiecRow = dataset.cities.find((row) => row[field.id] === "geonames:3079855");
assert.equal(localizedName({ en: zywiecRow[field.en], uk: zywiecRow[field.uk] }, "uk"), "Живець");
assert.equal(localizedName(dataset.regions[zywiecRow[field.admin1]], "uk"), "Сілезьке воєводство");
assert.equal(localizedName(dataset.regions[zywiecRow[field.admin1]], "en"), "Silesia");
assert.equal(zywiecRow[field.country_code], "PL");
const cambridges = findCityMatches(cityIndex, "Cambridge", 20);
assert(cambridges.length > 1, "duplicate city names remain selectable by location");
assert(cambridges.every((city) => city.country_code && city.admin1), "duplicate results include country and region metadata");
assert.equal(cityIndex.some((item) => item.city.id === "geonames:13607662"), false);
assert(findCityMatches(cityIndex, "Cambridge").some((city) => city.id === "geonames:2653941"));
console.log("city-search checks passed");
