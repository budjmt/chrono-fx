"""Check transcription against cached journal text, separately from image review."""
import csv
from html import unescape
from pathlib import Path
import re

folder = Path(__file__).resolve().parents[2]
cache = folder.parents[2] / ".cache/research/R-150/extended"


def page(name):
    raw = (cache / (name + ".html")).read_text(encoding="utf-8")
    body = re.sub(r"<(script|style).*?</\1>", "", raw, flags=re.S)
    return " ".join(unescape(re.sub("<[^>]*>", " ", body)).split())


with (folder / "R-146-metal-salt/data/amole.csv").open() as stream:
    records = list(csv.DictReader(stream))

# The tables on 226–228 run in print order. Advance after every match
# to distinguish neighbouring accounts reporting the same market.
tables = " ".join(page(f"salt{n}") for n in range(226,229))
tables = tables.replace(" .' ", " ").replace(" 1 /2", ".5").replace(" 1/2", ".5")
count = 0
for row in records:
    if row["page"] == "229" or row["period"] == "turn of century":
        continue  # narrative evidence
    low, high = row["bars_min"], row["bars_max"]
    phrase = re.escape(row["place"] + " " + low)
    if high != low:
        phrase += "(?: to |-)" + re.escape(high)
    match = re.search(phrase + r"(?![\d.])", tables)
    assert match, row
    tables = tables[match.end():]
    count += 1
assert count == 45
assert "1910, avec une pièce de 5 fr" in page("guinze98")
assert "50 à 60 guinze" in page("guinze100")
assert "233 thé" in page("salt234") and "234 SOCIÉTÉ" in page("salt233")
print(count, "salt table rows checked in sequence, Guinea continuation and page order verified")
