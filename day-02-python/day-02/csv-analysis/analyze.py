"""Report on a CSV or JSON file.
Run: python3 analyze.py data/sales.csv --category region --value amount
"""
import argparse
import csv
import json
import math


def read_records(path):
    with open(path, encoding="utf-8-sig", newline="") as file:
        if path.lower().endswith(".json"):
            rows = json.load(file)
            if not isinstance(rows, list) or not all(isinstance(r, dict) for r in rows):
                raise ValueError("JSON must be a list of objects")
        elif path.lower().endswith(".csv"):
            rows = list(csv.DictReader(file))
        else:
            raise ValueError("file must end in .csv or .json")
    columns = list(dict.fromkeys(key for row in rows for key in row if key is not None))
    # Every value becomes trimmed text so CSV and JSON behave the same
    return columns, [{c: str("" if r.get(c) is None else r[c]).strip() for c in columns} for r in rows]


def to_number(text):
    try:
        number = float(text)
    except ValueError:
        return None
    return number if math.isfinite(number) else None


def summary(numbers):
    return {"average": round(sum(numbers) / len(numbers), 2),
            "minimum": min(numbers), "maximum": max(numbers)}


def analyze(columns, rows, category=None, value=None):
    """Duplicates are exact repeated rows; statistics ignore the repeats."""
    unique = list({tuple(r.values()): r for r in rows}.values())
    report = {"records": len(rows), "duplicates": len(rows) - len(unique),
              "missing": {c: sum(not r[c] for r in rows) for c in columns},
              "numeric": {}, "invalid": {}}
    for column in columns:
        if column.lower() == "id" or column.lower().endswith("_id"):
            continue  # averaging IDs is meaningless
        filled = [r[column] for r in unique if r[column]]
        numbers = [n for n in map(to_number, filled) if n is not None]
        if filled and len(numbers) > len(filled) / 2:  # mostly numbers
            report["numeric"][column] = summary(numbers)
            if len(numbers) < len(filled):
                report["invalid"][column] = len(filled) - len(numbers)
    if category or value:
        if category not in columns or value not in columns:
            raise ValueError(f"--category and --value must both be columns: {columns}")
        groups = {}
        for row in unique:
            number = to_number(row[value])
            if number is not None:
                groups.setdefault(row[category] or "(missing)", []).append(number)
        report["by_category"] = {k: {"count": len(v), **summary(v)} for k, v in groups.items()}
    return report


def main():
    parser = argparse.ArgumentParser(description="Analyse a CSV or JSON file")
    parser.add_argument("file")
    parser.add_argument("--category")
    parser.add_argument("--value")
    args = parser.parse_args()
    try:
        columns, rows = read_records(args.file)
        print(json.dumps(analyze(columns, rows, args.category, args.value), indent=2))
    except (OSError, ValueError, csv.Error) as error:
        parser.exit(1, f"Error: {error}\n")


if __name__ == "__main__":
    main()
