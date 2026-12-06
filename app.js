const CITY_INDEX_URL = "./data/cities-en-uk.json";
const CITY_INDEX_FIELDS = ["id", "latitude", "longitude", "country_code", "admin1", "timezone", "en", "uk"];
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
    showForecast: "Показати погоду", searchResults: "Результати пошуку", searchMin: "Введіть назву міста.",
    citySelected: "Обрано: {city}, {place}. Натисніть «Показати погоду».",
    searching: "Шукаю міста…", found: "Знайдено варіантів: {count}. Оберіть своє місто.",
    notFound: "Не знайшла такої англійської чи української назви. Перевірте написання або спробуйте назву більшого міста поруч.",
    offlineSearch: "Немає з’єднання з інтернетом. Перевірте мережу й повторіть пошук.",
    searchError: "Не вдалося завантажити довідник міст. Перевірте з’єднання й перезавантажте сторінку.",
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
    forecastDisplayError: "Отриманий прогноз не вдалося показати. Перезавантажте сторінку й спробуйте ще раз.",
    offlineForecast: "Немає з’єднання з інтернетом. Перевірте мережу й натисніть «Показати погоду» ще раз.",
    forecastError: "Не вдалося завантажити прогноз. Перевірте з’єднання й натисніть «Показати погоду» ще раз.",
    cityTime: "Місцевий час міста: {time}", deviceTime: "Ваш час на пристрої: {time}",
    saveCity: "+ Додати в обране", savedCity: "✓ В обраному", forecastHeading: "Прогноз на 7 днів",
    currentDetails: "Відчувається як {feels}. Вологість {humidity}%. Вітер {wind} км/год.",
    dayLabel: "{weekday}, {date}: {description}; максимум {max}, мінімум {min}; дощ {rain}%.",
    rain: "Дощ", unknownWeather: "Стан погоди не визначено", footerUnits: "Температура в {unit} · Вітер у км/год",
    attribution: "Дані погоди: Open-Meteo", cityAttribution: "Назви міст: GeoNames (CC BY 4.0)"
  },
  en: {
    documentTitle: "Weather Nearby — city forecasts", brand: "Weather Nearby", homeLabel: "Weather Nearby — back to top",
    topNote: "Forecast for any city", unitsLabel: "Temperature units", languageLabel: "Interface language",
    introEyebrow: "WEATHER AROUND THE WORLD", pageTitle: "See what the weather is like",
    introCopy: "Find a city to see the weather now and for the next seven days.",
    searchLabel: "City name in Ukrainian or English", searchPlaceholder: "For example, Kyiv or London",
    showForecast: "Show weather", searchResults: "Search results", searchMin: "Enter a city name.",
    citySelected: "Selected: {city}, {place}. Press “Show weather”.",
    searching: "Searching for cities…", found: "Found {count} places. Choose your city.",
    notFound: "No English or Ukrainian name was found. Check the spelling or try a nearby larger city.",
    offlineSearch: "There is no internet connection. Check your connection and search again.",
    searchError: "Could not load the city list. Check your connection and reload the page.",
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
    forecastDisplayError: "The forecast loaded but could not be displayed. Reload the page and try again.",
    offlineForecast: "There is no internet connection. Check your connection and press “Show weather” again.",
    forecastError: "Could not load the forecast. Check your connection and press “Show weather” again.",
    cityTime: "City local time: {time}", deviceTime: "Your device time: {time}",
    saveCity: "+ Add to favorites", savedCity: "✓ Saved", forecastHeading: "7-day forecast",
    currentDetails: "Feels like {feels}. Humidity {humidity}%. Wind {wind} km/h.",
    dayLabel: "{weekday}, {date}: {description}; high {max}, low {min}; rain {rain}%.",
    rain: "Rain", unknownWeather: "Weather condition unavailable", footerUnits: "Temperature in {unit} · Wind in km/h",
    attribution: "Weather data: Open-Meteo", cityAttribution: "City names: GeoNames (CC BY 4.0)"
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
const showWeatherButton = document.querySelector("#show-weather-button");
const searchArea = document.querySelector(".search-area");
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
let pendingCity = null;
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
let searchTimer;
let cityIndexPromise;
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
  const validId = city && ((typeof city.id === "number" && Number.isFinite(city.id)) ||
    (typeof city.id === "string" && (/^\d+$/.test(city.id) || /^geonames:\d+$/.test(city.id))));
  const hasName = city && (typeof city.name === "string" || city.names?.en?.length || city.names?.uk?.length);
  return validId && hasName &&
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

function cityName(city) {
  return city.names?.[language]?.[0] || city.names?.en?.[0] || city.names?.uk?.[0] || city.name;
}

function placeLabel(city) {
  let country = city.country || "";
  if (!country && city.country_code) {
    try { country = new Intl.DisplayNames([language], { type: "region" }).of(city.country_code) || city.country_code; }
    catch { country = city.country_code; }
  }
  return [city.admin1, country].filter(Boolean).join(", ");
}

async function getCitySearchEntries() {
  if (!cityIndexPromise) {
    cityIndexPromise = fetch(CITY_INDEX_URL).then(async (response) => {
      if (!response.ok) throw new Error("City index request failed");
      const index = await response.json();
      if (JSON.stringify(index.fields) !== JSON.stringify(CITY_INDEX_FIELDS) || !Array.isArray(index.cities)) {
        throw new Error("City index is invalid");
      }
      return index.cities.map((row) => {
        const [id, latitude, longitude, country_code, admin1, timezone, en, uk] = row;
        const city = { id, latitude, longitude, country_code, admin1, timezone, names: { en, uk } };
        if (!isCity(city) || !Array.isArray(en) || !Array.isArray(uk)) throw new Error("City index row is invalid");
        return {
          city,
          names: [...en, ...uk].map(normalizeCitySearchText)
        };
      });
    }).catch((error) => {
      cityIndexPromise = null;
      throw error;
    });
  }
  return cityIndexPromise;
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
    item.addEventListener("click", () => chooseCity(city));
    appendText(item, "span", "result-name", cityName(city));
    appendText(item, "span", "result-place", placeLabel(city) || t("unknownRegion"));
    resultsList.append(item);
  });
  resultsList.hidden = cities.length === 0;
  queryInput.setAttribute("aria-expanded", String(cities.length > 0));
}

async function searchCities(query) {
  clearTimeout(searchTimer);
  const request = ++searchRequest;
  lastSearchQuery = query.trim();
  closeResults();
  if (!lastSearchQuery) {
    showSearchMessage("searchMin", {}, true);
    return;
  }

  showSearchMessage("searching");
  try {
    const entries = await getCitySearchEntries();
    if (request !== searchRequest) return;
    const cities = findCityMatches(entries, lastSearchQuery);
    renderResults(cities);
    showSearchMessage(cities.length ? "found" : "notFound", { count: cities.length });
  } catch {
    if (request === searchRequest) showSearchMessage(navigator.onLine === false ? "offlineSearch" : "searchError", {}, true);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (pendingCity) selectCity(pendingCity);
});

queryInput.addEventListener("input", () => {
  clearTimeout(searchTimer);
  searchRequest++;
  pendingCity = null;
  showWeatherButton.disabled = true;
  const query = queryInput.value.trim();
  if (!query) {
    closeResults();
    showSearchMessage("");
    return;
  }
  closeResults();
  showSearchMessage("");
  searchTimer = setTimeout(() => searchCities(query), 180);
});

queryInput.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeResults();
    showSearchMessage("");
    return;
  }
  if (!resultCities.length) return;
  if (event.key === "ArrowDown") {
    event.preventDefault();
    setActiveResult(activeResult + 1);
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    setActiveResult(activeResult < 0 ? resultCities.length - 1 : activeResult - 1);
  } else if (event.key === "Enter" && activeResult >= 0) {
    event.preventDefault();
    chooseCity(resultCities[activeResult]);
  }
});

document.addEventListener("pointerdown", (event) => {
  if (!searchArea.contains(event.target)) {
    clearTimeout(searchTimer);
    searchRequest++;
    closeResults();
    if (searchStatus.textContent === t("searching")) showSearchMessage("");
  }
});

function chooseCity(city) {
  pendingCity = city;
  queryInput.value = cityName(city);
  showWeatherButton.disabled = false;
  closeResults();
  showSearchMessage("citySelected", { city: cityName(city), place: placeLabel(city) || t("unknownRegion") });
}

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
    open.setAttribute("aria-label", t("showWeather", { city: cityName(city), place: placeLabel(city) }));
    appendText(open, "strong", "", cityName(city));
    appendText(open, "span", "", placeLabel(city));
    open.addEventListener("click", () => selectCity(city));
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove-button";
    remove.textContent = "×";
    remove.setAttribute("aria-label", t("removeCity", { city: cityName(city) }));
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
    showSearchMessage("removed", { city: cityName(city) });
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
  const loading = appendText(weatherContent, "p", "muted", t("loading", { city: cityName(city) }));
  loadingMessage = loading;

  let data;
  try {
    const url = new URL(FORECAST_URL);
    url.search = new URLSearchParams({
      latitude: String(city.latitude), longitude: String(city.longitude), current: currentFields,
      daily: dailyFields, forecast_days: "7", timezone: "auto", timeformat: "unixtime",
      temperature_unit: "celsius", wind_speed_unit: "kmh"
    });
    const response = await fetch(url);
    if (!response.ok) throw new Error("Forecast request failed");
    data = await response.json();
    if (!data.current || data.daily?.time?.length !== 7) throw new Error("Incomplete forecast");
  } catch {
    if (selectedCity?.id !== city.id) return;
    showForecastError(city, navigator.onLine === false ? "offlineForecast" : "forecastError");
    return;
  } finally {
    loading.remove();
    if (loadingMessage === loading) {
      loadingMessage = null;
      loadingCity = null;
    }
  }
  if (selectedCity?.id !== city.id) return;
  currentWeather = { city, data };
  try {
    renderWeather(city, data);
  } catch {
    currentWeather = null;
    showForecastError(city, "forecastDisplayError");
  }
}

function showForecastError(city, key) {
  weatherContent.replaceChildren();
  appendText(weatherContent, "h2", "", t("forecastErrorTitle", { city: cityName(city) }));
  appendText(weatherContent, "p", "weather-error", t(key));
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
  const locale = language === "uk" ? "uk-UA" : "en-GB";
  weatherContent.replaceChildren();
  const header = document.createElement("div");
  header.className = "weather-header";
  const titleBlock = document.createElement("div");
  appendText(titleBlock, "h2", "", cityName(city));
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
    showSearchMessage("added", { city: cityName(city) });
    button.textContent = t("savedCity");
    button.disabled = true;
  }
}

function applyLanguage() {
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
  if (pendingCity) {
    queryInput.value = cityName(pendingCity);
    searchMessageValues = { city: cityName(pendingCity), place: placeLabel(pendingCity) || t("unknownRegion") };
  }
  if (searchMessageKey) {
    searchStatus.textContent = t(searchMessageKey, searchMessageValues);
    searchStatus.classList.toggle("error", searchMessageError);
  }
  if (loadingMessage && loadingCity) loadingMessage.textContent = t("loading", { city: cityName(loadingCity) });
  renderFavorites();
  if (currentWeather) renderWeather(currentWeather.city, currentWeather.data);
  if (!pendingCity && !resultsList.hidden) searchCities(queryInput.value.trim());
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
