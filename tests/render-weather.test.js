const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

class Element {
  constructor() { this.children = []; this.dataset = {}; }
  append(...children) { this.children.push(...children); }
  replaceChildren(...children) { this.children = children; }
  setAttribute() {}
  addEventListener() {}
}

const app = fs.readFileSync("app.js", "utf8");
const start = app.indexOf("function renderWeather(");
const end = app.indexOf("\nfunction updateDisplayedTimes()", start);
assert.notEqual(start, -1, "renderWeather exists");
assert.notEqual(end, -1, "renderWeather has a clear end marker");
const state = { language: "uk", temperatureUnit: "C" };
const weatherContent = new Element();
const renderWeather = vm.runInNewContext(`${app.slice(start, end)}\nrenderWeather`, {
  document: { createElement: () => new Element() },
  weatherContent,
  ...state,
  favorites: [],
  cityName: (city) => city.name,
  placeLabel: (city) => city.country,
  appendText(parent, tag, className, value) {
    const child = new Element();
    child.tagName = tag;
    child.className = className;
    child.textContent = value;
    parent.append(child);
    return child;
  },
  t: (key, values) => key === "currentDetails" ? values.feels : key,
  weatherInfo: () => ({ description: "Ясно", icon: "☀️" }),
  formatTemperature: (value) => `${Math.round(state.temperatureUnit === "C" ? value : value * 9 / 5 + 32)}°${state.temperatureUnit}`,
  updateDisplayedTimes() {}
});

const city = { id: "geonames:1", name: "Київ", country: "Україна", timezone: "Europe/Kyiv" };
const data = {
  timezone: "Europe/Kyiv",
  current: { weather_code: 0, temperature_2m: 10, apparent_temperature: 9, relative_humidity_2m: 50, wind_speed_10m: 5 },
  daily: {
    time: Array.from({ length: 7 }, (_, day) => Date.UTC(2026, 0, day + 1) / 1000),
    weather_code: Array(7).fill(0),
    temperature_2m_max: Array(7).fill(12),
    temperature_2m_min: Array(7).fill(4),
    precipitation_probability_max: Array(7).fill(0)
  }
};

renderWeather(city, data);
const find = (node, className) => [node, ...node.children.flatMap((child) => find(child, className))]
  .filter((child) => child.className === className);
assert.equal(find(weatherContent, "forecast-list")[0].children.length, 7);
assert.equal(find(weatherContent, "current-temp")[0].textContent, "10°C");
assert.equal(find(weatherContent, "current-details")[0].textContent, "9°C");
state.temperatureUnit = "F";
renderWeather(city, data);
assert.equal(find(weatherContent, "forecast-list")[0].children.length, 7);
assert.equal(find(weatherContent, "current-temp")[0].textContent, "50°F");
assert.equal(find(weatherContent, "current-details")[0].textContent, "48°F");
assert.equal(find(weatherContent, "day-temps")[0].children[0].textContent, "54°F");
assert.equal(find(weatherContent, "day-temps")[0].children[1].textContent, "39°F");
const dstData = {
  ...data,
  timezone: "Europe/Warsaw",
  daily: {
    ...data.daily,
    time: [Date.UTC(2026, 2, 28, 23) / 1000, Date.UTC(2026, 2, 29, 22) / 1000,
      ...Array.from({ length: 5 }, (_, day) => Date.UTC(2026, 2, day + 30, 22) / 1000)]
  }
};
renderWeather({ ...city, timezone: "Europe/Warsaw" }, dstData);
assert.equal(find(weatherContent, "day-date")[0].textContent, "29 бер.");
assert.equal(find(weatherContent, "day-date")[1].textContent, "30 бер.");
const errorStart = app.indexOf("function showForecastError(");
const errorEnd = app.indexOf("\nfunction weatherInfo(", errorStart);
assert.notEqual(errorStart, -1, "forecast errors have a dedicated display function");
const showForecastError = vm.runInNewContext(`${app.slice(errorStart, errorEnd)}\nshowForecastError`, {
  weatherContent,
  appendText(parent, tag, className, value) {
    const child = new Element();
    child.tagName = tag;
    child.className = className;
    child.textContent = value;
    parent.append(child);
    return child;
  },
  t: (key) => key,
  cityName: (value) => value.name
});
showForecastError(city, "forecastDisplayError");
assert.equal(find(weatherContent, "weather-error")[0].textContent, "forecastDisplayError");
console.log("seven-day forecast rendering and Celsius/Fahrenheit display passed");
