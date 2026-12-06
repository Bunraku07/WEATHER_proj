# GeoNames language index implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox syntax.

**Goal:** Keep the broadest useful city coverage where GeoNames supplies English or Ukrainian names, and serve only those language-tagged names from a reproducible local index.

**Architecture:** A small Python standard-library script streams the official `cities500` and alternate-name ZIPs, joins by GeoNames ID, and writes a compact positional JSON file. The browser loads that file on first search, searches all `en`/`eng`/`uk`/`ukr` aliases locally, and keeps the existing Open-Meteo forecast request unchanged.

**Tech Stack:** Existing HTML/CSS/JavaScript; Python standard library for index generation and tests.

**Spec:** `docs/PRD.md`; user decision: only English and Ukrainian name variants are valid, with long-term reliability prioritized.

## Global Constraints

- Search names are only language-tagged English (`en`, `eng`) and Ukrainian (`uk`, `ukr`), including `-variant` suffixes.
- Keep all variants, including historic and colloquial aliases; do not add untagged `name`, `asciiname`, or `alternatenames` as search fallbacks.
- Forecast endpoint remains `https://api.open-meteo.com/v1/forecast`.
- No dependencies; raw GeoNames archives stay out of the repository.
- Preserve country/region disambiguation, keyboard selection, saved city behavior, and access to forecasts.

## Review Focus

- Unsupported or malformed language codes must not enter the search index.
- Cities with no supported-language aliases must be omitted rather than shown under an unverified language.
- Names must be joined to the correct city ID and duplicate aliases must not duplicate results.
- An unavailable or invalid local index must produce an understandable search error.
- Legacy browser favorites must remain readable and must not collide with GeoNames IDs.

---

### Task 1: Reproducible GeoNames index builder

**Files:** Create `scripts/build-geonames-index.py`; create `tests/test_build_geonames_index.py`.

**Interfaces:** CLI takes paths for a GeoNames `cities*.zip`, `alternateNamesV2.zip`, and `admin1CodesASCII.txt`, plus output JSON path. It writes only records with at least one supported-language alias; rows are ordered by population descending, then GeoNames ID ascending. The single `fields` array defines each positional row; names preserve all distinct aliases per `en`/`uk` bucket.

- [x] Test language buckets: `en`, `eng`, `en-US`, `uk`, `ukr`, `uk-Latn` accepted; `ru`, `fr`, `enx`, malformed suffixes and empty rejected.
- [x] Test a temporary mini-archive: join by GeoNames ID, keep every supported alias including historic, omit unsupported and unmatched cities, deduplicate exact repeated spellings, and preserve coordinates/region/timezone plus population order.
- [x] Run tests and confirm they fail before implementation.
- [x] Implement the streaming builder and run the tests to green.
- [x] Generate the data file from the downloaded official archives and measure raw/gzip size, matched/unmatched city counts, and Kyiv aliases.

**Ruling:** Use `cities500` instead of the initially selected `cities1000`: it adds 9,841 supported city entries for about 0.32 MB more gzip output; its 2.11 MB gzip estimate is a modest increase for better coverage. Cost if wrong: more small localities in the source and about 1 MB more raw JSON.

### Task 2: Local search and attribution

**Files:** Modify `app.js`, `index.html`, `README.md`, `docs/PRD.md`.

- [x] Lazy-load the generated JSON once on first query; debounce input search; prefix-match English and Ukrainian aliases and return up to 10 cities in population order.
- [x] Select the UI-language preferred alias, falling back only to the other supported language; localize country names, show English region names, preserve country/region disambiguation.
- [x] Keep forecast API request parameters unchanged and namespace GeoNames IDs so existing Open-Meteo favorites stay distinct.
- [x] Add GeoNames CC BY 4.0 attribution and document how to regenerate the index without checking in source archives.

### Task 3: Verification and project record

**Files:** Update `docs/PROJECT_LOG.md` and `docs/STATUS.md`.

- [x] Run the Python unit test, `node --check app.js`, and a focused data assertion for Kyiv/English-Ukrainian variants and the zero-alias exclusion count.
- [x] Verify the forecast URL/parameters remain intact and the external geocoding endpoint is no longer called.
- [x] Record exact files, commands, results, index sizes, coverage limit, and next step.
