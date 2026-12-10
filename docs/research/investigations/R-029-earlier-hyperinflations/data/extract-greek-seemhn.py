"""Extract the 1941–44 Greece packet from a publisher's SEEMHN workbook."""

import argparse
import csv
import hashlib
import xml.etree.ElementTree as ET
import zipfile
from pathlib import Path


NS = {"m": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}
SHA256 = "448c742483a65bbd9a4be1fc666c345e2ca695b4ed25519b5daf1585db27b903"
OUTPUT = Path(__file__).with_name("greece-seemhn-months.csv")
HEADER = [
    "economy", "month", "currency", "price_measure", "price_base", "price_index",
    "sovereign_price_drachmas", "sovereign_basis", "official_drachmas_per_usd",
    "price_locator", "sovereign_locator", "usd_locator",
]


def contents(path):
    if hashlib.sha256(path.read_bytes()).hexdigest() != SHA256:
        raise ValueError("Workbook differs from the checked National Bank of Serbia and Bank of Albania copy")
    with zipfile.ZipFile(path) as archive:
        strings = ["".join(item.itertext()) for item in ET.fromstring(archive.read("xl/sharedStrings.xml"))]
        sheet = ET.fromstring(archive.read("xl/worksheets/sheet3.xml"))
    cells = {}
    for cell in sheet.findall("m:sheetData/m:row/m:c", NS):
        value = cell.findtext("m:v", namespaces=NS)
        if value is not None:
            cells[cell.attrib["r"]] = strings[int(value)] if cell.get("t") == "s" else value
    return cells


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("workbook", type=Path, help="The checked SEEMHN Data_3_GREECE workbook")
    cells = contents(parser.parse_args().workbook)
    assert [cells[key] for key in ("CK4", "CL4", "BN4")] == ["GR7B_M_I", "GR7C_M", "GR3C_M"]
    assert [cells[f"CG{row}"] for row in (29, 41, 53, 65)] == ["1941", "1942", "1943", "1944"]
    assert [cells[f"CH{row}"] for row in range(75, 80)] == [
        "10 November", "11 November", "30 November", "November", "December"
    ]
    assert cells["BJ773"] == "1941"
    rows = []
    for i, row in enumerate([*range(29, 75), 78, 79]):
        year, month = 1941 + i // 12, 1 + i % 12
        successor = year == 1944 and month >= 11
        currency = "X-GRC" if successor else "X-GRR"
        basis = "1938 = 100" if successor else "September 1938–August 1939 = 100"
        sovereign_basis = (
            "November period from the 11th" if row == 78 else
            "unavailable" if row == 79 else
            "Athens month-end fixing"
        )
        usd_cell = f"BN{772 + month}" if year == 1941 else ""
        usd = cells.get(usd_cell, "")
        rows.append([
            "GR", f"{year}-{month:02d}", currency, "Athens cost of living", basis,
            cells[f"CK{row}"] if cells[f"CK{row}"] != "." else "",
            cells[f"CL{row}"] if cells[f"CL{row}"] != "." else "",
            sovereign_basis, usd if usd != "." else "",
            f"GR data tables M!CK{row}", f"GR data tables M!CL{row}",
            f"GR data tables M!{usd_cell}" if usd_cell else "",
        ])
    assert len(rows) == 48 and sum(bool(row[5]) for row in rows) == 47
    assert sum(bool(row[6]) for row in rows) == 47
    assert sum(bool(row[8]) for row in rows) == 9
    with OUTPUT.open("w", newline="") as file:
        csv.writer(file, lineterminator="\n").writerows([HEADER, *rows])


if __name__ == "__main__":
    main()
