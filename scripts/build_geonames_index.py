#!/usr/bin/env python3
"""Build the app's small English/Ukrainian GeoNames search index."""

import argparse
import csv
import io
import json
import os
import tempfile
import zipfile
from pathlib import Path

INDEX_FIELDS = ["id", "latitude", "longitude", "country_code", "admin1", "timezone", "en", "uk"]
# GeoNames has no Ukrainian aliases for these Polish regions; keep the app's
# two-language place labels complete for Poland when rebuilding its index.
UKRAINIAN_REGION_FALLBACKS = {
    "PL.73": "Куявсько-Поморське воєводство",
    "PL.78": "Мазовецьке воєводство",
    "PL.79": "Опольське воєводство",
    "PL.81": "Підляське воєводство",
    "PL.82": "Поморське воєводство",
    "PL.83": "Сілезьке воєводство",
    "PL.84": "Свентокшиське воєводство",
}


def language_bucket(code):
    parts = code.lower().split("-")
    if any(not part.isalnum() for part in parts):
        return None
    base = parts[0]
    if base in ("en", "eng"):
        return "en"
    if base in ("uk", "ukr"):
        return "uk"
    return None


def _member(archive, suffix):
    matches = [name for name in archive.namelist() if name.endswith(suffix)]
    if len(matches) != 1:
        raise ValueError(f"Expected one {suffix} file in {archive.filename}")
    return matches[0]


def _city_member(archive):
    matches = [name for name in archive.namelist() if Path(name).name.startswith("cities") and name.endswith(".txt")]
    if len(matches) != 1:
        raise ValueError(f"Expected one cities*.txt file in {archive.filename}")
    return matches[0]


def _regions(path):
    result = {}
    with path.open(encoding="utf-8", newline="") as source:
        for row in csv.reader(source, delimiter="\t"):
            if len(row) >= 4:
                result[row[0]] = {"id": row[3], "en": {row[2]: False}, "uk": {}}
    return result


def build_index(cities_zip, alternate_names_zip, admin1_path):
    regions = _regions(Path(admin1_path))
    cities = {}
    region_ids = {region["id"]: region for region in regions.values()}
    source_cities = 0
    excluded_non_city_features = 0
    with zipfile.ZipFile(cities_zip) as archive:
        member = _city_member(archive)
        dataset = Path(member).stem
        with archive.open(member) as source:
            for row in csv.reader(io.TextIOWrapper(source, encoding="utf-8", newline=""), delimiter="\t"):
                if len(row) < 18:
                    raise ValueError("Invalid row in cities*.txt")
                source_cities += 1
                if row[6] != "P" or row[7] == "PPLX":
                    excluded_non_city_features += 1
                    continue
                geoname_id = row[0]
                if geoname_id in cities:
                    raise ValueError(f"Duplicate GeoNames ID: {geoname_id}")
                try:
                    population = int(row[14] or 0)
                    latitude, longitude = float(row[4]), float(row[5])
                except ValueError as error:
                    raise ValueError(f"Invalid coordinates or population for GeoNames ID {geoname_id}") from error
                cities[geoname_id] = {
                    "population": population,
                    "latitude": latitude,
                    "longitude": longitude,
                    "country_code": row[8],
                    "admin1": f"{row[8]}.{row[10]}" if f"{row[8]}.{row[10]}" in regions else "",
                    "timezone": row[17] or "UTC",
                    "names": {"en": {}, "uk": {}},
                }

    with zipfile.ZipFile(alternate_names_zip) as archive:
        member = _member(archive, "alternateNamesV2.txt")
        with archive.open(member) as source:
            for row in csv.reader(io.TextIOWrapper(source, encoding="utf-8", newline=""), delimiter="\t"):
                if len(row) < 4 or not row[3]:
                    continue
                language = language_bucket(row[2])
                if not language:
                    continue
                if row[1] in cities:
                    aliases = cities[row[1]]["names"][language]
                elif row[1] in region_ids:
                    aliases = region_ids[row[1]][language]
                else:
                    continue
                aliases[row[3]] = aliases.get(row[3], False) or (len(row) > 4 and row[4] == "1")

    localized_regions = {
        code: {
            language: sorted(region[language], key=lambda name: (not region[language][name], name.casefold(), name))
            for language in ("en", "uk")
        }
        for code, region in regions.items()
    }
    for code, name in UKRAINIAN_REGION_FALLBACKS.items():
        if code in localized_regions and not localized_regions[code]["uk"]:
            localized_regions[code]["uk"] = [name]
    records = []
    for geoname_id, city in cities.items():
        names = {
            language: sorted(aliases, key=lambda name: (not aliases[name], name.casefold(), name))
            for language, aliases in city["names"].items()
        }
        if not names["en"] and not names["uk"]:
            continue
        records.append({
            "id": f"geonames:{geoname_id}",
            "latitude": city["latitude"],
            "longitude": city["longitude"],
            "country_code": city["country_code"],
            "admin1": city["admin1"],
            "timezone": city["timezone"],
            "names": names,
            "population": city["population"],
        })
    records.sort(key=lambda city: (-city["population"], city["id"]))
    rows = [[
        city["id"], city["latitude"], city["longitude"], city["country_code"], city["admin1"],
        city["timezone"], city["names"]["en"], city["names"]["uk"],
    ] for city in records]

    return {
        "source": "GeoNames",
        "dataset": dataset,
        "license": "CC BY 4.0",
        "sourceUrl": "https://www.geonames.org/",
        "fields": INDEX_FIELDS,
        "regions": localized_regions,
        "stats": {
            "sourceCities": source_cities,
            "excludedNonCityFeatures": excluded_non_city_features,
            "includedCities": len(records),
            "omittedWithoutSupportedName": len(cities) - len(records),
        },
        "cities": rows,
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--cities", required=True, type=Path)
    parser.add_argument("--alternate-names", required=True, type=Path)
    parser.add_argument("--admin1", required=True, type=Path)
    parser.add_argument("--output", required=True, type=Path)
    args = parser.parse_args()

    result = build_index(args.cities, args.alternate_names, args.admin1)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    temporary = None
    try:
        with tempfile.NamedTemporaryFile("w", encoding="utf-8", newline="", dir=args.output.parent, delete=False) as out:
            temporary = out.name
            json.dump(result, out, ensure_ascii=False, separators=(",", ":"))
            out.write("\n")
        os.replace(temporary, args.output)
    finally:
        if temporary and os.path.exists(temporary):
            os.unlink(temporary)
    print(json.dumps(result["stats"], ensure_ascii=False))


if __name__ == "__main__":
    main()
