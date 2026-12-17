"""Builds findings.json from events.tsv and compares each record with the events in
scripts/data/currency-events.ts (exported to JSON by the caller: see REPORT.md, "Method").

Usage: python3 -I build_findings.py events.tsv existing.json findings.json
"""
import csv, json, sys

tsv, existing_path, out = sys.argv[1:4]
existing = json.load(open(existing_path))
rows = list(csv.DictReader(open(tsv), delimiter='\t'))
SAME = {'float': {'float', 'inconvertible'}, 'inconvertible': {'float', 'inconvertible'}}

def year(d): return int(d[:4])

def compare(r):
    best = None
    for e in existing:
        if e['currency'] != r['currency']: continue
        if abs(year(e['date']) - year(r['date'])) > 1: continue
        kinds = SAME.get(r['kind'], {r['kind']})
        if e['kind'] not in kinds and not (r['kind'] in ('devaluation', 'revaluation', 'peg') and e['kind'] in ('devaluation', 'revaluation', 'peg')):
            continue
        rate_ok = None
        if r['rate'] and e.get('rate') is not None and r['against'] == e.get('against'):
            rate_ok = abs(float(r['rate']) / e['rate'] - 1) < 0.005
        same_date = e['date'] == r['date'][:len(e['date'])] if len(e['date']) == 4 else e['date'] == r['date']
        if same_date and rate_ok is not False:
            status = 'confirms' if len(e['date']) == len(r['date']) else 'dates'
        else:
            status = 'differs'
        cand = (status, e)
        if best is None or (best[0] == 'differs' and status != 'differs'): best = cand
    if not best: return 'new', None
    return best

recs = []
for r in rows:
    status, e = compare(r)
    r['existing'] = 'new' if e is None else f"{status}: {e['currency']} {e['date']} {e['kind']}" + (f" {e['rate']:.6g} {e['against']}" if e.get('rate') is not None else '')
    r['status'] = status
    recs.append(r)
with open(tsv, 'w', newline='') as f:
    w = csv.DictWriter(f, fieldnames=list(rows[0].keys())[:16], delimiter='\t', lineterminator='\n', extrasaction='ignore')
    w.writeheader(); w.writerows(recs)
json.dump(recs, open(out, 'w'), ensure_ascii=False, indent=1)
from collections import Counter
print(len(recs), Counter(r['status'] for r in recs), Counter(r['tier'] for r in recs))
