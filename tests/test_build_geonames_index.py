import tempfile
import unittest
import zipfile
from pathlib import Path

from scripts.build_geonames_index import build_index, language_bucket


class GeoNamesIndexTests(unittest.TestCase):
    def test_language_bucket_accepts_only_english_and_ukrainian_tags(self):
        for code, expected in (
            ("en", "en"), ("eng", "en"), ("en-US", "en"),
            ("uk", "uk"), ("ukr", "uk"), ("uk-Latn", "uk"),
        ):
            with self.subTest(code=code):
                self.assertEqual(language_bucket(code), expected)
        for code in ("ru", "fr", "enx", "", "-US", "en-", "uk-", "en--US", "en_US"):
            with self.subTest(code=code):
                self.assertIsNone(language_bucket(code))

    def test_build_index_keeps_supported_aliases_and_omits_unlabeled_names(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            cities_zip = root / "cities.zip"
            names_zip = root / "names.zip"
            admin_file = root / "admin1CodesASCII.txt"

            city = [""] * 19
            city[0], city[1], city[2] = "10", "Not-a-fallback", "Not-a-fallback"
            city[4], city[5], city[6], city[7], city[8], city[10] = "50.45", "30.52", "P", "PPL", "UA", "32"
            zywiec = city.copy()
            zywiec[0], zywiec[1], zywiec[4], zywiec[5], zywiec[8], zywiec[10] = "11", "Zywiec", "49.68", "19.19", "PL", "83"
            city[14], city[17] = "1000", "Europe/Kyiv"
            unmatched = city.copy()
            unmatched[0], unmatched[1], unmatched[14] = "20", "Local-only", "500"
            smaller = city.copy()
            smaller[0], smaller[1], smaller[14] = "30", "Small City", "700"
            section = city.copy()
            section[0], section[1], section[7], section[14] = "40", "Kamyanobridskyi", "PPLX", "42396"
            with zipfile.ZipFile(cities_zip, "w") as archive:
                archive.writestr("cities500.txt", "\n".join("\t".join(row) for row in (city, zywiec, unmatched, smaller, section)))

            aliases = [
                ["1", "10", "en", "Kyiv", "1", "0", "0", "0", "", ""],
                ["2", "10", "en-US", "Kiev", "0", "0", "0", "1", "", ""],
                ["3", "10", "ukr", "Київ", "1", "0", "0", "0", "", ""],
                ["4", "10", "ru", "Киев", "1", "0", "0", "0", "", ""],
                ["5", "10", "en", "Kyiv", "0", "0", "0", "0", "", ""],
                ["6", "999", "en", "Unmatched", "1", "0", "0", "0", "", ""],
                ["7", "30", "en", "Small City", "1", "0", "0", "0", "", ""],
                ["8", "40", "uk", "Cambridge", "0", "0", "1", "0", "", ""],
                ["9", "123", "en", "Khmelnytskyi Oblast", "1", "0", "0", "0", "", ""],
                ["10", "123", "uk", "Хмельницька область", "1", "0", "0", "0", "", ""],
                ["11", "11", "en", "Zywiec", "1", "0", "0", "0", "", ""],
            ]
            with zipfile.ZipFile(names_zip, "w") as archive:
                archive.writestr("alternateNamesV2.txt", "\n".join("\t".join(row) for row in aliases))
            admin_file.write_text(
                "UA.32\tKhmelnytskyi Oblast\tKhmelnytskyi Oblast\t123\n"
                "PL.73\tKuyavian-Pomeranian\tKuyavian-Pomeranian\t3337490\n"
                "PL.78\tMasovian\tMasovian\t3337491\n"
                "PL.79\tOpole\tOpole\t3337492\n"
                "PL.81\tPodlachian\tPodlachian\t3337493\n"
                "PL.82\tPomerania\tPomerania\t3337494\n"
                "PL.83\tSilesia\tSilesia\t3337497\n"
                "PL.84\tSwietokrzyskie\tSwietokrzyskie\t3337498\n",
                encoding="utf-8",
            )

            result = build_index(cities_zip, names_zip, admin_file)

        self.assertEqual(result["dataset"], "cities500")
        self.assertEqual(result["stats"], {
            "sourceCities": 5, "excludedNonCityFeatures": 1,
            "includedCities": 3, "omittedWithoutSupportedName": 1,
        })
        self.assertEqual(result["fields"], ["id", "latitude", "longitude", "country_code", "admin1", "timezone", "en", "uk"])
        self.assertEqual([row[0] for row in result["cities"]], ["geonames:10", "geonames:30", "geonames:11"])
        kyiv = dict(zip(result["fields"], result["cities"][0]))
        self.assertEqual(kyiv["id"], "geonames:10")
        self.assertEqual((kyiv["en"], kyiv["uk"]), (["Kyiv", "Kiev"], ["Київ"]))
        self.assertEqual(kyiv["admin1"], "UA.32")
        self.assertEqual(result["regions"]["UA.32"], {"en": ["Khmelnytskyi Oblast"], "uk": ["Хмельницька область"]})
        self.assertEqual(
            {code: result["regions"][code]["uk"][0] for code in ("PL.73", "PL.78", "PL.79", "PL.81", "PL.82", "PL.83", "PL.84")},
            {
                "PL.73": "Куявсько-Поморське воєводство",
                "PL.78": "Мазовецьке воєводство",
                "PL.79": "Опольське воєводство",
                "PL.81": "Підляське воєводство",
                "PL.82": "Поморське воєводство",
                "PL.83": "Сілезьке воєводство",
                "PL.84": "Свентокшиське воєводство",
            },
        )
        self.assertEqual((kyiv["latitude"], kyiv["longitude"], kyiv["timezone"]), (50.45, 30.52, "Europe/Kyiv"))
        self.assertNotIn("geonames:40", [row[0] for row in result["cities"]])


if __name__ == "__main__":
    unittest.main()
