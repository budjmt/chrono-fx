"""Exercise the narrow historical operations and unavailable routes. Run from root."""
import csv
from fractions import Fraction as F
from pathlib import Path

root = Path(__file__).resolve().parents[2]


def calculate(task, row):
    # None means no supported operation. Explicit examples never create graph edges.
    if task == 142:
        key, place, period, method, pounds, code, expected, _ = row
        if not pounds:
            return
        n = F(pounds)
        if (key, place, period, method, code, n) == ("va-act", "Virginia", "1758-10-12", "discharge", "X-VAC", 120):
            return n * (16 * 12 + 8) / 100
        if (key, place, period, method, code, n) == ("md-lot", "Rock Creek", "1761", "sale", "X-MDC", 100):
            return 13 * 12 + 3
        if (key, place, period, method, code) == ("md-book", "Rock Creek", "1764-1769", "account", "X-MDC"):
            return n * F(3, 2)
    elif task == 144:
        standard, obj, n, unit, _, reason = row
        if (standard, obj, n) == ("Albany-1733", "standard-pelt", "1"):
            return {"combs": 2, "fish-hooks": 20, "red-feathers": 2}.get(unit)
        if (standard, obj, unit) == ("Gragas", "accepted-2x6-ell-piece", "cloth-aurar"):
            return int(n)
    elif task == 145:
        authority, period, action, src, dst, n, _ = row
        if authority != "SBP" or period not in ("manual-before-suspension", "2016-07-28"):
            return
        allowed = [("USD", "ACUD")]
        if period == "manual-before-suspension":
            allowed.append(("EUR", "ACUE"))
        if action == "fund-eligible-nostro" and (src, dst) in allowed:
            return F(n)
        if action == "repatriate-eligible-nostro" and (dst, src) in allowed:
            return F(n)
    elif task == 146:
        if row[:-1] == ["Wollo-Argobba-frontier", "1841-1842", "purchase", "black-salt-bar", "25", "X-ATT"]:
            return 1
    elif task == 147:
        issuer, period, op, n, src, dst, _ = row
        if (issuer, period, op, src, dst, n) == ("Stadt-Worms", "1923-10-15", "face", "voucher", "X-DEP", "1"):
            return 200_000_000
        if (issuer, period, src) == ("London-exchange", "1832-09", "note-hour"):
            if (op, dst) == ("assess", "goods-pence"):
                return F(n) * 6
            if (op, dst) == ("fee", "commission-pence"):
                return F(n) * 6 / 24
        if (issuer, period) == ("Timebanking-UK", "2026-12-22") and (op, src, dst) in (
            ("earn", "accepted-hour", "credit"), ("spend", "credit", "offered-hour")
        ):
            return F(n)


for task, col in [(142, -2), (144, -2), (145, -1), (146, -1), (147, -1)]:
    accepted = rejected = 0
    path, = root.glob(f"R-{task}-*/data/cases.csv")
    with path.open() as f:
        header, *records = csv.reader(f)
    for row in records:
        assert len(row) == len(header)
        want = F(row[col]) if row[col] else None
        assert calculate(task, row) == want, row
        if want is None:
            rejected += 1
        else:
            accepted += 1
        # A changed jurisdiction, post, scheme or example identifier blocks every operation.
        assert calculate(task, ["unknown", *row[1:]]) is None
    assert accepted and rejected
    print(f"R-{task}: {accepted} examples, {rejected} refusals, {len(records)} unknown scopes")
