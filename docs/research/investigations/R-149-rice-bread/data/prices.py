"""Read the cached BLS API responses from the repository root. See REPORT.md."""
import csv
import json
from decimal import Decimal
from pathlib import Path

out = Path(__file__).resolve().parent
cache = Path('.cache/research/R-149/bls')
products = {'APU0000701312': 'rice_lb', 'APU0000702111': 'bread_lb', 'APU000072610': 'electricity_kWh'}
with (out / 'annual.csv').open('w') as annual, (out / 'monthly.csv').open('w') as monthly:
    aw, mw = [csv.writer(f, lineterminator='\n') for f in (annual, monthly)]
    aw.writerow(['series', 'unit', 'year', 'months', 'missing_months', 'mean_USD_per_unit'])
    mw.writerow(['series', 'year', 'month', 'USD_per_unit', 'flag'])
    for series, unit in products.items():
        prices = {}
        for start in range(1976, 2026, 10):
            name = series if start == 2016 else f'{series}-{start}'
            result = json.loads((cache / (name + '.json')).read_text())
            assert result['status'] == 'REQUEST_SUCCEEDED'
            record, = result['Results']['series']
            assert record['seriesID'] == series
            for row in record['data']:
                y, m = int(row['year']), int(row['period'][1:])
                assert start <= y <= start+9 and 1 <= m <= 12 and (y,m) not in prices
                if row['value'] == '-':
                    assert row['footnotes'][0]['code'] == 'X'
                    prices[y,m] = None
                else:
                    value = Decimal(row['value'])
                    assert value > 0 and row['footnotes'] == [{}]
                    prices[y,m] = value
        means = {}
        for y in range(min(year for year,m in prices),2026):
            values, gaps = [], []
            for m in range(1,13):
                val = prices.get((y,m))
                if val is None:
                    gaps.append(str(m))
                else:
                    values.append(val)
                mw.writerow([series,y,m,val,'' if val else ('X' if (y,m) in prices else 'absent')])
            if not gaps:
                means[y] = sum(values)/12
            else:
                print(unit,y,'missing',','.join(gaps))
            aw.writerow([series,unit,y,len(values),' '.join(gaps),round(means[y],9) if y in means else ''])
        assert 2025 not in means
        factor = means[2024] / means[1980]
        assert abs(factor * means[1980] / means[2024] - 1) < Decimal('1e-20')
        print(unit, sum(v is not None for v in prices.values()), len(means), means[1980], means[2024], 10*factor)

# Preserve native units and original values. CSV record numbers include the header.
with Path('.cache/sources/allen-unger-commodities.tab').open(encoding='latin-1') as f, (out/'historical.csv').open('w') as dest:
    writer = csv.writer(dest, lineterminator='\n')
    fields = ['Commodity','Variety','Market','Original Measure','Original Currency','Item_Years','Item_Value_Original']
    writer.writerow(['record',*fields])
    years = {}
    for i,row in enumerate(csv.DictReader(f),2):
        if (row['Commodity'],row['Market']) not in [('Rice','Osaka'),('Bread','England')]:
            continue
        key = (row['Commodity'],row['Variety'],row['Original Measure'])
        year = int(row['Item_Years'])
        assert year not in years.setdefault(key,set()) and Decimal(row['Item_Value_Original']) > 0
        years[key].add(year)
        writer.writerow([i,*[row[k] for k in fields]])
    for key, observed in years.items():
        print(key,len(observed),min(observed),max(observed))
