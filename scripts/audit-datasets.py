"""Verify the six checked-in snapshot files and their release manifest."""

import argparse
import hashlib
import json
import math
import re
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATASETS = (
    "bd-divisions.json", "bd-districts.json", "bd-upazilas.json",
    "unions.json", "bd-postcodes.json", "bd-places.json",
)
PLACE_TYPES = {"VILLAGE", "TOWN", "MARKET", "ISLAND", "BEACH", "AREA"}
BANGLA = re.compile(r"[\u0980-\u09ff]")


def load(path):
    return json.loads(path.read_text(encoding="utf-8"))


def audit(data, manifest):
    errors = []

    def unique(rows, key, label):
        values = Counter(row[key] for row in rows)
        errors.extend(f"{label}: duplicate {key} {value}" for value, count in values.items() if count > 1)
        return set(values)

    def coordinate(lat, lon):
        return (
            math.isfinite(lat) and math.isfinite(lon)
            and 20.3 <= lat <= 26.7 and 87.9 <= lon <= 92.8
        )

    divisions = data["bd-divisions.json"]["divisions"]
    districts = data["bd-districts.json"]["districts"]
    by_district = data["bd-upazilas.json"]
    by_upazila = data["unions.json"]
    postcodes = data["bd-postcodes.json"]["postcodes"]
    places = data["bd-places.json"]
    upazilas = [row for rows in by_district.values() for row in rows]
    unions = [row for rows in by_upazila.values() for row in rows]
    place_count = 0

    division_ids = unique(divisions, "id", "divisions")
    district_ids = unique(districts, "id", "districts")
    upazila_ids = unique(upazilas, "id", "subdistricts")
    unique(unions, "id", "unions")
    unique(postcodes, "postCode", "postal lookup")
    district_divisions = {row["id"]: row["division_id"] for row in districts}

    for row in divisions + districts + upazilas + unions:
        if not row["name"].strip() or not BANGLA.search(row["bn_name"]):
            errors.append(f"Administrative row {row['id']}: missing a name")
    for row in divisions + districts:
        if not coordinate(float(row["lat"]), float(row["long"])):
            errors.append(f"Administrative row {row['id']}: invalid coordinates")
    for row in districts:
        if row["division_id"] not in division_ids:
            errors.append(f"District {row['id']}: invalid division")
    for group, rows in by_district.items():
        if group not in district_ids or any(row["district_id"] != group for row in rows):
            errors.append(f"Subdistrict group {group}: invalid or inconsistent district")
    for group, rows in by_upazila.items():
        if group not in upazila_ids or any(row["upazilla_id"] != group for row in rows):
            errors.append(f"Union group {group}: invalid or inconsistent upazila")
    for row in postcodes:
        if (
            not re.fullmatch(r"[0-9]{4}", row["postCode"])
            or not row["postOffice"].strip() or not row["upazila"].strip()
            or district_divisions.get(row["district_id"]) != row["division_id"]
        ):
            errors.append(f"Postcode {row['postCode']}: invalid row")
    for group, valid in (("byUpazila", upazila_ids), ("byDistrict", district_ids)):
        for parent, rows in places[group].items():
            if parent not in valid:
                errors.append(f"Places group {group}/{parent}: unknown parent")
            existing = set()
            for row in rows:
                name, bangla, kind, lat, lon = row
                if not name.strip() or not BANGLA.search(bangla) or kind not in PLACE_TYPES or not coordinate(lat, lon):
                    errors.append(f"Place {group}/{parent}/{name}: invalid row")
                if tuple(row) in existing:
                    errors.append(f"Place {group}/{parent}/{name}: duplicate row")
                existing.add(tuple(row))
                place_count += 1

    expected_official = set(manifest["official_upazila_ids"])
    if len(expected_official) != len(manifest["official_upazila_ids"]) or not expected_official <= upazila_ids:
        errors.append("The official upazila crosswalk contains duplicate or unknown IDs")
    upazila_websites = {row["id"]: row["url"] for row in upazilas}
    for entry, website in manifest["upazila_websites"].items():
        if upazila_websites.get(entry) != website:
            errors.append(f"Upazila {entry}: government website differs from the audited source")
    counts = {
        "divisions": len(divisions), "districts": len(districts),
        "subdistrict_records": len(upazilas), "official_upazilas": len(expected_official),
        "unions": len(unions), "postal_codes": len(postcodes), "places": place_count,
    }
    if counts != manifest["counts"]:
        errors.append(f"Counts differ from manifest: {counts}")
    for target, expected_ids in manifest["gazetted_union_ids"].items():
        actual_ids = {row["id"] for row in by_upazila.get(target, [])}
        if actual_ids != set(expected_ids):
            errors.append(f"Gazetted upazila {target}: union membership differs from the audited list")
    return errors, counts


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--data", type=Path, default=ROOT / "src" / "data")
    parser.add_argument("--manifest", type=Path, default=ROOT / "audit" / "snapshot.json")
    args = parser.parse_args()
    manifest = load(args.manifest)
    datasets = {name: load(args.data / name) for name in DATASETS}
    errors, counts = audit(datasets, manifest)
    for name in DATASETS:
        digest = hashlib.sha256((args.data / name).read_bytes()).hexdigest()
        if digest != manifest["datasets"][name]:
            errors.append(f"{name}: SHA-256 differs from the audited release")
    if errors:
        parser.exit(1, "\n".join(errors) + "\n")
    print(json.dumps(counts, ensure_ascii=False))


if __name__ == "__main__":
    main()
