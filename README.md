# Atmo

Atmo — адаптивний застосунок для пошуку міст і перегляду погоди зараз та на сім днів. Він підтримує українську й англійську, місцевий час міста, °C/°F та обране в поточному браузері.

## Запуск локально

У теці проєкту виконайте команду:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Відкрийте `http://127.0.0.1:8000/`; сервер зупиняється через `Ctrl+C` у тому самому вікні термінала.

## Чому обрано ці технології

- **Мова:** HTML, CSS і JavaScript — браузерні технології для невеликого адаптивного сайту
- **Фреймворк:** не використовується, щоб не додавати збирач і залежності для статичної сторінки
- **Архітектура:** браузер читає локальний GeoNames індекс, запитує погоду в Open-Meteo і зберігає обране у `localStorage`
- **Хостинг:** GitHub Pages розміщує статичні файли з `main` і кореня репозиторію без окремого сервера
- **Додаткова можливість:** перемикач UA/EN робить застосунок зручним для обох аудиторій; також є °C/°F

## Публічне посилання

Застосунок опублікований і відкритий за адресою [bunraku07.github.io/WEATHER_proj](https://bunraku07.github.io/WEATHER_proj/).

## Обмеження

Для прогнозу потрібен інтернет; обране зберігається лише в поточному браузері й не синхронізується між пристроями.

<details>
<summary>Для подальшої розробки: оновлення індексу міст</summary>

GeoNames поширюється за [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Для перебудови індексу завантажте `cities500.zip`, `alternateNamesV2.zip` і `admin1CodesASCII.txt` з [офіційного сервера GeoNames](https://download.geonames.org/export/dump/) у тимчасову теку та виконайте:

```sh
python3 scripts/build_geonames_index.py --cities /tmp/weather-geonames/cities500.zip --alternate-names /tmp/weather-geonames/alternateNamesV2.zip --admin1 /tmp/weather-geonames/admin1CodesASCII.txt --output data/cities-en-uk.json
```

</details>
