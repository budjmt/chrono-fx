"""Offline checks for the four priority research notes."""
import csv
from fractions import Fraction as F
from pathlib import Path

base = Path(__file__).resolve().parents[2]


def rows(task, filename):
    path, = base.glob(f"R-{task}-*/data/{filename}.csv")
    with path.open(encoding="utf-8") as stream:
        return list(csv.DictReader(stream))


prices = rows(150, "kyoto")
results = {}
for record in rows(150, "mon"):
    year = int(record["year"])
    period, = [p for p in prices if p["selected_first"]
               and int(p["selected_first"]) <= year <= int(p["selected_last"])]
    kg = F(record["carpenter_mon"]) * F("0.97375") / F(period["composite_mon_per_sho"])
    results[year, record["place"]] = round(kg, 3)
assert results == {(1309, "Nara"): F("8.115"), (1419, "Chiba"): F("9.547")}

posts = rows(144, "posts")
assert [(r["article"], int(r["quantity"]), F(r["york_factory_1740_mb"]),
         F(r["fort_albany_1733_mb"])) for r in posts] == [
    ("fish hooks", 20, 2, 1), ("file", 1, 1, 1),
    ("kettle", 1, 2, 1), ("ice chisel", 1, 1, F("0.5"))]
assert [F(r["york_factory_1740_mb"]) / F(r["fort_albany_1733_mb"])
        for r in posts] == [2, 1, 2, 2]

salt = rows(146, "seasonal")
assert all(r["market"] == "Aliu Amba" and r["per_unit"] == "preferred Austrian dollar"
           for r in salt)
cost = {r["season"]: (1 / F(r["new_bars_max"]), 1 / F(r["new_bars_min"])) for r in salt}
assert cost["dry"] == (F(1, 20), F(1, 20))
assert [price / cost["dry"][0] - 1 for price in cost["August–November"]] == [F(1, 9), F(1, 4)]

# Icelandic accounting hundred, R-144 FOLLOWUP, note 1.
aurar, ells, valid_fish = 20, 120, 240
assert (F(ells, aurar), F(valid_fish, aurar)) == (6, 12)

# Date roles prevent a report or proclamation from becoming annual prices.
heart, cloth = rows(144, "valuations")
assert heart["date_role"] == "report" and heart["earliest"] == heart["latest"] == "1889-06-30"
assert F(heart["counter_quantity"]) / F(heart["quantity"]) == F(1, 2)
assert (cloth["date_role"], cloth["earliest"], cloth["latest"]) == ("proclamation", "1413", "1426")
assert F(cloth["counter_quantity"]) / F(cloth["quantity"]) == F(5, 2)
assert all(int(p["selected_last"]) < 1522 for p in prices if p["selected_last"])

pay = rows(150, "mon-pay")
assert len(pay) == 23 and len({r["year"] for r in pay}) == 21
assert [r["year"] for r in pay if r["additional_rice_sho"]] == ["1545", "1566", "1568"]
assert all(F(r["min_mon"]) <= F(r["max_mon"]) for r in pay)
assert [(int(p["first"]), int(p["last"])) for p in prices] == [
    (y, y+19) for y in range(1240, 1600, 20)]
official = rows(150, "edo")
assert [y for r in official for y in range(int(r["start"]), int(r["last_label"])+1)] == list(range(1609, 1871))
assert [F(r["mon_per_ryo"])/F(r["silver_monme_per_ryo"]) for r in official] == [
    80, F(200, 3), F(325, 3)]
tariffs = rows(144, "extra-tariffs")
assert len(tariffs) == 9
assert [(r["date"], r["scope"]) for r in tariffs if r["article"] == "fish hooks"] == [
    ("1706", "Fort Albany"), ("circa 1809", "North West Company")]
early = rows(146, "early-salt")
assert len(early) == 7 and all(r["per_unit"] == "gold dram" for r in early)
assert all(0 < int(r["bars_min"]) <= int(r["bars_max"]) for r in early)
tax = rows(146, "ukana")
assert [int(r["year"]) for r in tax] == list(range(1928, 1932))
for r in tax:
    assert int(r["manillas_per_shilling"]) * int(r["tax_shillings"]) == int(r["tax_manillas"])
markets = {r["period"]: F(r["manillas_per_shilling"]) for r in rows(146, "markets")}
assert markets["1934"] / markets["1936"] == 4
assert "1935" not in markets and markets["1944-03"] == 6

iron = rows(146, "iron")
assert len(iron) == 4
assert [(r["date"], F(r["rods"])/F(r["min"])) for r in iron
        if r["unit"].endswith("shilling")] == [("1891", 12), ("1923", 10)]
assert not any(r["date_role"] == "reference date" and r["unit"] == "shilling" for r in iron)
route = rows(146, "route")
assert [int(r["bars"]) for r in route if r["year"] == "1805"] == [30, 28]
assert [F(r["bars"])*cost["dry"][0]-1 for r in route if r["place"] == "Giddem"] == [F(2, 5), F(1, 2)]
fabric = rows(144, "cloth")
assert len(fabric) == 8
assert F(fabric[0]["amount_min"])*F(fabric[1]["amount_min"]) == 12
assert F(fabric[4]["amount_min"])*8 == 400
assert fabric[5]["region"].startswith(route[0]["place"])
assert fabric[5]["amount_min"] == route[0]["bars"] == "30"
assert (fabric[-1]["amount_min"], fabric[-1]["amount_max"]) == ("13", "15")
