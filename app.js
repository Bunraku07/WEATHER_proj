const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";
const STORAGE_KEY = "pogoda-poruch-favorites";
const currentFields = "temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m";
const dailyFields = "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max";

const text = {
  uk: {
    documentTitle: "Погода поруч — прогноз для міст світу", brand: "Погода поруч", homeLabel: "Погода поруч — на початок сторінки",
    topNote: "Прогноз для будь-якого міста", unitsLabel: "Одиниці температури", languageLabel: "Мова інтерфейсу",
    introEyebrow: "ПОГОДА СВІТУ", pageTitle: "Дізнайтеся, що за вікном",
    introCopy: "Знайдіть місто й перегляньте погоду зараз та на найближчі сім днів.",
    searchLabel: "Назва міста українською або англійською", searchPlaceholder: "Наприклад, Київ або London",
    searchButton: "Знайти місто", searchResults: "Результати пошуку", searchMin: "Введіть щонайменше дві літери назви міста.",
    searching: "Шукаю міста…", found: "Знайдено варіантів: {count}. Оберіть своє місто.",
    notFound: "Місто не знайдено. Перевірте точне написання або спробуйте назву англійською.",
    offlineSearch: "Немає з’єднання з інтернетом. Перевірте мережу й повторіть пошук.",
    searchError: "Не вдалося виконати пошук. Спробуйте ще раз трохи пізніше.",
    unknownCountry: "Країну не вказано", unknownRegion: "Регіон не вказано",
    favoritesEyebrow: "ВАШІ МІСЦЯ", favoritesTitle: "Обрані міста",
    favoritesEmpty: "Додайте місто, щоб швидко повернутися до його прогнозу.", savedCities: "Збережені міста",
    storageNote: "Список збережено лише в цьому браузері.", weatherLabel: "Прогноз погоди",
    welcomeTitle: "Оберіть місто", welcomeCopy: "Скористайтеся пошуком вище або виберіть місто зі списку обраного.",
    storageReadError: "Не вдалося прочитати збережені міста. Перевірте налаштування браузера й перезавантажте сторінку.",
    storageReadBlocked: "Не вдалося прочитати сховище браузера, тому зміни не збережено. Перевірте його налаштування й перезавантажте сторінку.",
    storageWriteError: "Браузер не зберіг зміни. Увімкніть локальне сховище або звільніть місце, а тоді спробуйте ще раз.",
    showWeather: "Показати погоду: {city}, {place}", removeCity: "Видалити {city} з обраних міст",
    removed: "{city} видалено з обраних міст.", added: "{city} додано до обраних міст.",
    loading: "Завантажую прогноз для {city}…", forecastErrorTitle: "{city}: прогноз недоступний",
    offlineForecast: "Немає з’єднання з інтернетом. Перевірте мережу й натисніть місто ще раз.",
    forecastError: "Сервіс погоди не відповів. Спробуйте оновити прогноз трохи пізніше.",
    cityTime: "Місцевий час міста: {time}", deviceTime: "Ваш час на пристрої: {time}",
    saveCity: "+ Додати в обране", savedCity: "✓ В обраному", forecastHeading: "Прогноз на 7 днів",
    currentDetails: "Відчувається як {feels}. Вологість {humidity}%. Вітер {wind} км/год.",
    dayLabel: "{weekday}, {date}: {description}; максимум {max}, мінімум {min}; дощ {rain}%.",
    rain: "Дощ", unknownWeather: "Стан погоди не визначено", footerUnits: "Навчальний проєкт · Температура в {unit} · Вітер у км/год",
    attribution: "Дані погоди: Open-Meteo"
  },
  en: {
    documentTitle: "Weather Nearby — city forecasts", brand: "Weather Nearby", homeLabel: "Weather Nearby — back to top",
    topNote: "Forecast for any city", unitsLabel: "Temperature units", languageLabel: "Interface language",
    introEyebrow: "WEATHER AROUND THE WORLD", pageTitle: "See what the weather is like",
    introCopy: "Find a city to see the weather now and for the next seven days.",
    searchLabel: "City name in Ukrainian or English", searchPlaceholder: "For example, Kyiv or London",
    searchButton: "Find a city", searchResults: "Search results", searchMin: "Enter at least two letters of a city name.",
    searching: "Searching for cities…", found: "Found {count} places. Choose your city.",
    notFound: "No city found. Check the spelling or try the name in Ukrainian.",
    offlineSearch: "There is no internet connection. Check your connection and search again.",
    searchError: "Search failed. Please try again in a little while.",
    unknownCountry: "Country not provided", unknownRegion: "Region not provided",
    favoritesEyebrow: "YOUR PLACES", favoritesTitle: "Favorite cities",
    favoritesEmpty: "Add a city to quickly return to its forecast.", savedCities: "Saved cities",
    storageNote: "This list is saved only in this browser.", weatherLabel: "Weather forecast",
    welcomeTitle: "Choose a city", welcomeCopy: "Search above or choose a city from your favorites.",
    storageReadError: "Could not read saved cities. Check your browser storage settings and reload the page.",
    storageReadBlocked: "Browser storage could not be read, so changes were not saved. Check its settings and reload the page.",
    storageWriteError: "The browser could not save changes. Enable local storage or free some space, then try again.",
    showWeather: "Show weather for {city}, {place}", removeCity: "Remove {city} from favorite cities",
    removed: "{city} was removed from favorites.", added: "{city} was added to favorites.",
    loading: "Loading the forecast for {city}…", forecastErrorTitle: "{city}: forecast unavailable",
    offlineForecast: "There is no internet connection. Check your connection and select the city again.",
    forecastError: "The weather service did not respond. Try refreshing the forecast later.",
    cityTime: "City local time: {time}", deviceTime: "Your device time: {time}",
    saveCity: "+ Add to favorites", savedCity: "✓ Saved", forecastHeading: "7-day forecast",
    currentDetails: "Feels like {feels}. Humidity {humidity}%. Wind {wind} km/h.",
    dayLabel: "{weekday}, {date}: {description}; high {max}, low {min}; rain {rain}%.",
    rain: "Rain", unknownWeather: "Weather condition unavailable", footerUnits: "Learning project · Temperature in {unit} · Wind in km/h",
    attribution: "Weather data: Open-Meteo"
  }
};

const weatherCodes = new Map([
  [0, ["Ясно", "Clear", "☀️"]], [1, ["Переважно ясно", "Mainly clear", "🌤️"]], [2, ["Мінлива хмарність", "Partly cloudy", "⛅"]], [3, ["Хмарно", "Overcast", "☁️"]],
  [45, ["Туман", "Fog", "🌫️"]], [48, ["Інійний туман", "Rime fog", "🌫️"]], [51, ["Легка мряка", "Light drizzle", "🌦️"]], [53, ["Мряка", "Drizzle", "🌦️"]], [55, ["Сильна мряка", "Dense drizzle", "🌧️"]],
  [56, ["Крижана мряка", "Freezing drizzle", "🌧️"]], [57, ["Сильна крижана мряка", "Dense freezing drizzle", "🌧️"]], [61, ["Невеликий дощ", "Light rain", "🌦️"]], [63, ["Дощ", "Rain", "🌧️"]], [65, ["Сильний дощ", "Heavy rain", "🌧️"]],
  [66, ["Крижаний дощ", "Freezing rain", "🌧️"]], [67, ["Сильний крижаний дощ", "Heavy freezing rain", "🌧️"]], [71, ["Невеликий сніг", "Light snow", "🌨️"]], [73, ["Сніг", "Snow", "🌨️"]], [75, ["Сильний сніг", "Heavy snow", "❄️"]],
  [77, ["Снігові зерна", "Snow grains", "🌨️"]], [80, ["Короткочасний дощ", "Rain showers", "🌦️"]], [81, ["Зливи", "Rain showers", "🌧️"]], [82, ["Сильні зливи", "Violent rain showers", "⛈️"]], [85, ["Снігові заряди", "Snow showers", "🌨️"]],
  [86, ["Сильні снігові заряди", "Heavy snow showers", "❄️"]], [95, ["Гроза", "Thunderstorm", "⛈️"]], [96, ["Гроза з градом", "Thunderstorm with hail", "⛈️"]], [99, ["Сильна гроза з градом", "Severe thunderstorm with hail", "⛈️"]]
]);

const form = document.querySelector("#search-form");
const queryInput = document.querySelector("#city-query");
const searchButton = document.querySelector("#search-button");
const searchStatus = document.querySelector("#search-status");
const resultsList = document.querySelector("#search-results");
const favoritesList = document.querySelector("#favorites-list");
const favoritesEmpty = document.querySelector("#favorites-empty");
const favoriteCount = document.querySelector("#favorite-count");
const weatherEmpty = document.querySelector("#weather-empty");
const weatherContent = document.querySelector("#weather-content");

let language = "uk";
let temperatureUnit = "C";
let storageReadable = true;
let selectedCity = null;
let currentWeather = null;
let loadingMessage = null;
let loadingCity = null;
let searchMessageKey = "";
let searchMessageValues = {};
let searchMessageError = false;
let resultCities = [];
let activeResult = -1;
let lastSearchQuery = "";
let searchRequest = 0;
let favorites = readFavorites();

function t(key, values = {}) {
  return text[language][key].replace(/\{(\w+)\}/g, (_, name) => values[name] ?? "");
}

function showSearchMessage(key, values = {}, isError = false) {
  searchMessageKey = key;
  searchMessageValues = values;
  searchMessageError = isError;
  searchStatus.textContent = key ? t(key, values) : "";
  searchStatus.classList.toggle("error", isError);
}

function readFavorites() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) throw new Error("Invalid favorites");
    return parsed.filter(isCity);
  } catch {
    storageReadable = false;
    showSearchMessage("storageReadError", {}, true);
    return [];
  }
}

function isCity(city) {
  return city && Number.isFinite(Number(city.id)) && typeof city.name === "string" &&
    Number.isFinite(city.latitude) && Number.isFinite(city.longitude) && typeof city.timezone === "string";
}

function saveFavorites() {
  if (!storageReadable) {
    showSearchMessage("storageReadBlocked", {}, true);
    return false;
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    renderFavorites();
    return true;
  } catch {
    showSearchMessage("storageWriteError", {}, true);
    return false;
  }
}

function appendText(parent, tag, className, value) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.textContent = value;
  parent.append(element);
  return element;
}

function placeLabel(city) {
  return [city.admin1, city.country].filter(Boolean).join(", ");
}

function normalizeCity(result) {
  return {
    id: Number(result.id), name: result.name, country: result.country || "",
    admin1: result.admin1 || "", country_code: result.country_code || "",
    latitude: Number(result.latitude), longitude: Number(result.longitude), timezone: result.timezone || "UTC"
  };
}

function closeResults() {
  resultCities = [];
  activeResult = -1;
  resultsList.replaceChildren();
  resultsList.hidden = true;
  queryInput.setAttribute("aria-expanded", "false");
  queryInput.removeAttribute("aria-activedescendant");
}

function setActiveResult(index) {
  activeResult = (index + resultCities.length) % resultCities.length;
  [...resultsList.children].forEach((item, itemIndex) => {
    item.setAttribute("aria-selected", String(itemIndex === activeResult));
  });
  resultsList.children[activeResult].scrollIntoView({ block: "nearest" });
  queryInput.setAttribute("aria-activedescendant", `search-option-${activeResult}`);
}

function renderResults(cities) {
  closeResults();
  resultCities = cities;
  cities.forEach((city, index) => {
    const item = document.createElement("li");
    item.id = `search-option-${index}`;
    item.className = "result-option";
    item.setAttribute("role", "option");
    item.setAttribute("aria-selected", "false");
    item.addEventListener("click", () => selectCity(city));
    appendText(item, "span", "result-name", city.name);
    appendText(item, "span", "result-place", placeLabel(city) || t("unknownRegion"));
    resultsList.append(item);
  });
  resultsList.hidden = cities.length === 0;
  queryInput.setAttribute("aria-expanded", String(cities.length > 0));
}

async function searchCities(query) {
  const request = ++searchRequest;
  lastSearchQuery = query;
  closeResults();
  if (query.length < 2) {
    searchButton.disabled = false;
    showSearchMessage("searchMin", {}, true);
    queryInput.focus();
    return;
  }

  searchButton.disabled = true;
  showSearchMessage("searching");
  try {
    const url = new URL(GEOCODING_URL);
    url.search = new URLSearchParams({ name: query, count: "10", language, format: "json" });
    const response = await fetch(url);
    if (!response.ok) throw new Error("Search request failed");
    const data = await response.json();
    if (request !== searchRequest) return;
    const cities = (data.results || []).map(normalizeCity).filter(isCity);
    renderResults(cities);
    showSearchMessage(cities.length ? "found" : "notFound", { count: cities.length });
  } catch {
    if (request === searchRequest) showSearchMessage(navigator.onLine === false ? "offlineSearch" : "searchError", {}, true);
  } finally {
    if (request === searchRequest) searchButton.disabled = false;
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  searchCities(queryInput.value.trim());
});

queryInput.addEventListener("keydown", (event) => {
  if (!resultCities.length) return;
  if (event.key === "ArrowDown") {
    event.preventDefault();
    setActiveResult(activeResult + 1);
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    setActiveResult(activeResult < 0 ? resultCities.length - 1 : activeResult - 1);
  } else if (event.key === "Enter" && activeResult >= 0) {
    event.preventDefault();
    selectCity(resultCities[activeResult]);
  } else if (event.key === "Escape") {
    closeResults();
    showSearchMessage("");
  }
});

function renderFavorites() {
  favoritesList.replaceChildren();
  favoriteCount.textContent = String(favorites.length);
  favoritesEmpty.hidden = favorites.length > 0;
  for (const city of favorites) {
    const item = document.createElement("li");
    item.className = "favorite-row";
    const open = document.createElement("button");
    open.type = "button";
    open.className = "favorite-open";
    open.setAttribute("aria-current", selectedCity?.id === city.id ? "true" : "false");
    open.setAttribute("aria-label", t("showWeather", { city: city.name, place: placeLabel(city) }));
    appendText(open, "strong", "", city.name);
    appendText(open, "span", "", placeLabel(city));
    open.addEventListener("click", () => selectCity(city));
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove-button";
    remove.textContent = "×";
    remove.setAttribute("aria-label", t("removeCity", { city: city.name }));
    remove.addEventListener("click", () => removeFavorite(city));
    item.append(open, remove);
    favoritesList.append(item);
  }
}

function removeFavorite(city) {
  const previous = favorites;
  favorites = favorites.filter((item) => item.id !== city.id);
  if (!saveFavorites()) favorites = previous;
  else {
    if (currentWeather?.city.id === city.id) renderWeather(currentWeather.city, currentWeather.data);
    showSearchMessage("removed", { city: city.name });
  }
}

async function selectCity(city) {
  selectedCity = city;
  currentWeather = null;
  renderFavorites();
  closeResults();
  showSearchMessage("");
  weatherEmpty.hidden = true;
  weatherContent.hidden = false;
  weatherContent.replaceChildren();
  loadingCity = city;
  const loading = appendText(weatherContent, "p", "muted", t("loading", { city: city.name }));
  loadingMessage = loading;

  try {
    const url = new URL(FORECAST_URL);
    url.search = new URLSearchParams({
      latitude: String(city.latitude), longitude: String(city.longitude), current: currentFields,
      daily: dailyFields, forecast_days: "7", timezone: "auto", timeformat: "unixtime",
      temperature_unit: "celsius", wind_speed_unit: "kmh"
    });
    const response = await fetch(url);
    if (!response.ok) throw new Error("Forecast request failed");
    const data = await response.json();
    if (!data.current || !data.daily?.time?.length) throw new Error("Incomplete forecast");
    if (selectedCity?.id !== city.id) return;
    currentWeather = { city, data };
    renderWeather(city, data);
  } catch {
    if (selectedCity?.id !== city.id) return;
    weatherContent.replaceChildren();
    appendText(weatherContent, "h2", "", t("forecastErrorTitle", { city: city.name }));
    appendText(weatherContent, "p", "weather-error", t(navigator.onLine === false ? "offlineForecast" : "forecastError"));
  } finally {
    loading.remove();
    if (loadingMessage === loading) {
      loadingMessage = null;
      loadingCity = null;
    }
  }
}

function weatherInfo(code) {
  const item = weatherCodes.get(Number(code));
  return item ? { description: item[language === "uk" ? 0 : 1], icon: item[2] } : { description: t("unknownWeather"), icon: "🌡️" };
}

function formatTemperature(celsius) {
  const value = temperatureUnit === "C" ? celsius : celsius * 9 / 5 + 32;
  return `${Math.round(value)}°${temperatureUnit}`;
}

function renderWeather(city, data) {
  weatherContent.replaceChildren();
  const header = document.createElement("div");
  header.className = "weather-header";
  const titleBlock = document.createElement("div");
  appendText(titleBlock, "h2", "", city.name);
  appendText(titleBlock, "p", "weather-location", placeLabel(city));
  const cityClock = appendText(titleBlock, "p", "updated-at city-time", "");
  const deviceClock = appendText(titleBlock, "p", "device-time", "");
  cityClock.dataset.timeZone = data.timezone || city.timezone;
  const saved = favorites.some((item) => item.id === city.id);
  const save = document.createElement("button");
  save.type = "button";
  save.className = "save-button";
  save.textContent = t(saved ? "savedCity" : "saveCity");
  save.disabled = saved;
  save.addEventListener("click", () => addFavorite(city, save));
  header.append(titleBlock, save);
  weatherContent.append(header);
  updateDisplayedTimes();

  const currentInfo = weatherInfo(data.current.weather_code);
  const current = document.createElement("div");
  current.className = "current-weather";
  appendText(current, "span", "current-icon", currentInfo.icon).setAttribute("aria-hidden", "true");
  const temperature = document.createElement("div");
  appendText(temperature, "div", "current-temp", formatTemperature(data.current.temperature_2m));
  appendText(temperature, "div", "current-description", currentInfo.description);
  current.append(temperature);
  const details = document.createElement("p");
  details.className = "current-details";
  details.textContent = t("currentDetails", {
    feels: formatTemperature(data.current.apparent_temperature),
    humidity: data.current.relative_humidity_2m, wind: Math.round(data.current.wind_speed_10m)
  });
  current.append(details);
  weatherContent.append(current);
  appendText(weatherContent, "h3", "forecast-heading", t("forecastHeading"));

  const days = document.createElement("div");
  days.className = "forecast-list";
  days.setAttribute("aria-label", t("forecastHeading"));
  data.daily.time.forEach((timestampSeconds, index) => {
    const date = new Date(timestampSeconds * 1000);
    const weekday = new Intl.DateTimeFormat(locale, { timeZone: data.timezone, weekday: "short" }).format(date);
    const dayNumber = new Intl.DateTimeFormat(locale, { timeZone: data.timezone, day: "numeric", month: "short" }).format(date);
    const info = weatherInfo(data.daily.weather_code[index]);
    const max = formatTemperature(data.daily.temperature_2m_max[index]);
    const min = formatTemperature(data.daily.temperature_2m_min[index]);
    const rain = data.daily.precipitation_probability_max[index];
    const day = document.createElement("article");
    day.className = "day-card";
    day.setAttribute("aria-label", t("dayLabel", { weekday, date: dayNumber, description: info.description, max, min, rain: rain ?? "—" }));
    appendText(day, "span", "day-name", weekday);
    appendText(day, "span", "day-icon", info.icon).setAttribute("aria-hidden", "true");
    appendText(day, "span", "day-date", dayNumber);
    const temps = document.createElement("span");
    temps.className = "day-temps";
    appendText(temps, "strong", "", max);
    appendText(temps, "span", "", min);
    day.append(temps);
    appendText(day, "span", "day-rain", rain == null ? "" : `${t("rain")} ${rain}%`);
    days.append(day);
  });
  weatherContent.append(days);
}

function updateDisplayedTimes() {
  if (!currentWeather) return;
  const now = new Date();
  const locale = language === "uk" ? "uk-UA" : "en-GB";
  const cityClock = weatherContent.querySelector(".city-time");
  const deviceClock = weatherContent.querySelector(".device-time");
  if (!cityClock || !deviceClock) return;
  cityClock.textContent = t("cityTime", { time: new Intl.DateTimeFormat(locale, {
    timeZone: cityClock.dataset.timeZone, day: "numeric", month: "short", hour: "2-digit", minute: "2-digit"
  }).format(now) });
  deviceClock.textContent = t("deviceTime", { time: new Intl.DateTimeFormat(locale, {
    dateStyle: "medium", timeStyle: "short"
  }).format(now) });
}

function addFavorite(city, button) {
  if (favorites.some((item) => item.id === city.id)) return;
  const previous = favorites;
  favorites = [...favorites, city];
  if (!saveFavorites()) favorites = previous;
  else {
    showSearchMessage("added", { city: city.name });
    button.textContent = t("savedCity");
    button.disabled = true;
  }
}

function applyLanguage() {
  const locale = language === "uk" ? "uk-UA" : "en";
  document.documentElement.lang = language;
  document.title = t("documentTitle");
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n, { unit: `°${temperatureUnit}` });
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAria));
  });
  document.querySelector(".brand").setAttribute("aria-label", t("homeLabel"));
  document.querySelectorAll("[data-language]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  });
  document.querySelectorAll("[data-unit]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.unit === temperatureUnit));
  });
  if (searchMessageKey) {
    searchStatus.textContent = t(searchMessageKey, searchMessageValues);
    searchStatus.classList.toggle("error", searchMessageError);
  }
  if (loadingMessage && loadingCity) loadingMessage.textContent = t("loading", { city: loadingCity.name });
  renderFavorites();
  if (currentWeather) renderWeather(currentWeather.city, currentWeather.data);
  if (lastSearchQuery.length >= 2 && (searchButton.disabled || resultCities.length)) searchCities(lastSearchQuery);
}

document.querySelectorAll("[data-language]").forEach((button) => {
  button.addEventListener("click", () => {
    if (language === button.dataset.language) return;
    language = button.dataset.language;
    applyLanguage();
  });
});

document.querySelectorAll("[data-unit]").forEach((button) => {
  button.addEventListener("click", () => {
    temperatureUnit = button.dataset.unit;
    document.querySelectorAll("[data-unit]").forEach((choice) => {
      choice.setAttribute("aria-pressed", String(choice.dataset.unit === temperatureUnit));
    });
    document.querySelectorAll("[data-i18n='footerUnits']").forEach((element) => {
      element.textContent = t("footerUnits", { unit: `°${temperatureUnit}` });
    });
    if (currentWeather) renderWeather(currentWeather.city, currentWeather.data);
  });
});

setInterval(updateDisplayedTimes, 60_000);
applyLanguage();
if (favorites.length) selectCity(favorites[0]);
