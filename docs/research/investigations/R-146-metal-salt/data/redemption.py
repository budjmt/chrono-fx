"""Compare the secondary model with the announcement OCR. Never publish as a verified Gazette schedule."""
import csv
from datetime import date
from pathlib import Path

lots = {"okpoho": 4, "okombo": 12, "abi": 24}


def shillings(day, kind, pieces, approved_counter):
    if not approved_counter or not date(1948,10,1) <= day <= date(1949,3,31):
        return None
    if kind not in lots or type(pieces) is not int or pieces <= 0 or pieces % lots[kind]:
        return None
    return pieces // lots[kind]


for kind, expected in [("okpoho",6), ("okombo",2), ("abi",1)]:
    for d in [date(1948,10,1),date(1949,3,31)]:
        assert shillings(d,kind,24,True) == expected
        assert shillings(d,kind,24,False) is None
        assert shillings(d,kind,lots[kind],True) == 1
        for n in [0,1,2.5,lots[kind]-1,lots[kind]+1]:
            assert shillings(d,kind,n,True) is None
    for d in [date(1948,9,30),date(1949,4,1)]:
        assert shillings(d,kind,24,True) is None
assert shillings(date(1949,1,1),"mixed",24,True) is None
with Path(__file__).with_name("announcement.csv").open(encoding="utf-8") as stream:
    schedule = list(csv.DictReader(stream))
assert len(schedule) == len(lots)
assert {row["type"]: int(row["per_shilling"]) for row in schedule} == lots
for row in schedule:
    assert int(row["multiple"]) == lots[row["type"]]
    assert (row["first"], row["last"]) == ("1948-10-01", "1949-03-31")
print("Announcement OCR agrees with the secondary model. Page image still required.")
