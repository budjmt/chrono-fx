"""Chains readings.csv into one index per country (1939 = 100) and compares every overlap."""
import csv, pathlib

here = pathlib.Path(__file__).parent
R = {}
for r in csv.DictReader(open(here / "readings.csv")):
    R[r["area"], r["source"].split()[0]] = {
        int(r["first_year"]) + i: float(v) for i, v in enumerate(r["values"].split())
    }

# country: [(source, year it is joined at, last year taken)]
CHAIN = {
    "CV": [("INE-1953", None, 1953), ("UN-1961", 1953, 1958), ("UN-1968", 1958, 1963),
           ("UN-1974", 1963, 1969), ("UN-1979-80", 1969, 1978)],
    "MZ": [("INE-1953", None, 1953), ("UN-1961", 1953, 1958), ("UN-1964", 1958, 1963),
           ("UN-1974", 1963, 1969), ("UN-1979-80", 1969, 1976)],
    "AO": [("INE-1949", None, 1940), ("INE-1953", None, 1953), ("UN-1961", 1953, 1958), ("UN-1964", 1958, 1962)],
    "GW": [("INE-1950-51", None, 1940), ("INE-1953", None, 1952)],
    "ST": [("INE-1950-51", None, 1940), ("INE-1953", None, 1953)],
}
out = {}
for area, steps in CHAIN.items():
    s, src = {1939: 100.0}, {1939: "base"}
    for name, at, last in steps:
        v = R[area, name]
        k = 1 if at is None else s[at] / v[at]
        for y, x in v.items():
            if y <= last and y not in s:
                s[y], src[y] = x * k, name
    out[area] = (s, src)
with open(here / "chained.csv", "w") as f:
    f.write("area,year,index_1939_100,source\n")
    for a, (s, src) in out.items():
        for y in sorted(s):
            f.write(f"{a},{y},{s[y]:.1f},{src[y]}\n")

worst = []
for (a, n), v in R.items():
    s = out[a][0]
    ys = [y for y in v if y in s]
    for y0, y1 in zip(ys, ys[1:]):
        worst.append((abs((v[y1] / v[y0]) / (s[y1] / s[y0]) - 1), a, n, y0, y1, v[y1] / v[y0], s[y1] / s[y0]))
worst.sort(reverse=True)
print(len(worst), "year-on-year changes compared; largest differences:")
for w in worst[:12]:
    print(f"{w[0]:.1%}", *w[1:5], f"{w[5]:.3f} against {w[6]:.3f}")
for a, (s, _) in out.items():
    print(a, min(s), max(s), {y: round(s[y]) for y in (1953, 1960, 1970, max(s)) if y in s})
