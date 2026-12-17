"""Builds data/proposed-events.tsv from findings.json: one row per record, with the action proposed.

Usage (from the investigation folder): python3 -I data/build_proposals.py
"""
import csv, json
from collections import Counter

recs = json.load(open('findings.json'))
EXCLUDE = {
    'IMF51-X-GRC': 'tier C; no change in the effective rate',
    'IMF49-THB': 'tier C; official rate applied only to surrendered export proceeds',
    'IMF49-X-FRR': 'the reform announcement; the rate record IMF49-X-FRR-350 is the event',
    'IMF56-ITL': 'corroboration of the existing event only',
    'IMF49-JOD': "Jordan used the Palestine pound until July 1950; the catalog's JOD starts 1950 and X-PAP ends 1949: decide which line, or leave out",
    'IMF57-X-FRR': 'duplicate of BMS-X-FRR-1957, which dates it',
    'IMF58-X-FRR': 'BMS-X-FRR-1958 gives the effective date; this record dates the agreement',
    'IMF49-GBP': 'keep the existing 1949-09-19 (effective); the press release is dated the 18th, the evening before',
    'IMF61-DEM': 'already the existing date; cite it to raise the tier',
    'BMS-DEM-1961': 'the IMF (tier A) gives March 6, as the existing event does',
    'BMS-DEM-1969': 'keep the existing 1969-10-24 (decision) or move to 1969-10-26 (effective): decision needed',
    'BMS-CAD-1950': 'duplicate of IMF50-CAD',
    'IMF71-PKR': 'the existing event already has the date and rate; cite it to raise the tier',
    'IMF66-INR': 'existing event matches; cite it to raise the tier to A',
    'IMF67-GBP': 'existing event matches; cite it to raise the tier to A',
    'LON-GBP': 'existing event matches (kind float)',
    'LON-X-UYN': "month only, and the table's columns are hard to read for this row",
}

def rate_of(r):
    if r['id'] == 'IMF49-XPF': return '0.181818'  # derived: 1 / 5.50
    if r['rate'] == '0.357': return '0.357143'  # derived: 1 / 2.80
    return r['rate']

def text(r):
    k, rs = r['kind'], r['rate_as_stated']
    if k == 'peg': return f'Par value set at {rs}.' if r['source'].startswith('imf') else f'Pegged: {rs}.'
    if k == 'devaluation': return f'Devalued to {rs}.'
    if k == 'revaluation': return f'Revalued to {rs}.'
    if k == 'float': return 'Rate left to float.' if not rs else f'Rate left to float ({rs}).'
    if k == 'inconvertible': return 'Gold standard suspended.'
    return rs

out = []
for r in recs:
    if r['id'] in EXCLUDE: action, why = 'do not add', EXCLUDE[r['id']]
    elif r['status'] == 'new': action, why = 'add', ''
    elif r['status'] == 'dates': action, why = 'change existing (date to the day, source, tier)', r['existing']
    elif r['status'] == 'confirms': action, why = 'change existing (source and tier only)', r['existing']
    else: action, why = 'review (differs)', r['existing']
    rate = rate_of(r)
    out.append({'action': action, 'currency': r['currency'],
                'date': r['date'] if len(r['date']) in (4, 10) else r['date'][:4],
                'kind': r['kind'], 'rate': rate, 'against': r['against'] if rate else '', 'tier': r['tier'],
                'record': r['id'], 'source': r['source'], 'page': r['printed_page'], 'text': text(r), 'note': why})
with open('data/proposed-events.tsv', 'w', newline='') as f:
    w = csv.DictWriter(f, fieldnames=list(out[0].keys()), delimiter='\t', lineterminator='\n')
    w.writeheader(); w.writerows(out)
print(Counter(o['action'] for o in out))
