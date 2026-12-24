"""CDLI, CDLJ 2017:2, appendix. Internal checks or --write from cached HTML."""
import csv
import html
from pathlib import Path
import re
import statistics
import sys
from collections import Counter

dest=Path(__file__).with_name('barley.csv')
header=['appendix_row','regnal_label','place','text','also_listed','unit','sila_per_shekel','account_table']
if __name__=='__main__':
    source=Path('.cache/research/R-143/article.html').read_text()
    table,=[t for t in re.findall(r'<table\b.*?</table>',source,re.I|re.S)
            if 'Text ID' in t and 'Account Type' in t]
    def clean(c):
        return ' '.join(html.unescape(re.sub('<[^>]*>','',c)).split())
    out=[header]
    for i,tr in enumerate(re.findall(r'<tr\b.*?</tr>',table,re.I|re.S)[1:],1):
        text,unit,ratio,account=[clean(c) for c in re.findall(r'<td\b[^>]*>(.*?)</td>',tr,re.I|re.S)]
        if i in (11,115,116):
            text=text.replace(' Umma)',' (Umma)')
        if i==26:
            text=text.removesuffix('</td>')
        date,place,siglum=re.fullmatch(r'([^()]+)\(([^)]+)\) (.+)',text).groups()
        out.append([str(i),date.strip(),place,siglum.removesuffix('***').strip(),
                    str(int(siglum.endswith('***'))),unit,ratio,re.match(r'Table ([1-7])\.',account)[1]])
    if '--write' in sys.argv:
        with dest.open('w') as f:
            csv.writer(f,lineterminator='\n').writerows(out)
    with dest.open() as f:
        assert list(csv.reader(f))==out

with dest.open() as f:
    rows=list(csv.DictReader(f))
assert [int(r['appendix_row']) for r in rows]==list(range(1,158))
assert Counter(r['place'] for r in rows)=={'Girsu':71,'Umma':58,'Nippur':26,'Umma?':1,'Puz-Dag':1}
assert [sum(r['account_table']==str(i) for r in rows) for i in range(1,8)]==[36,13,13,22,26,18,29]
ratios=[int(r['sila_per_shekel']) for r in rows]
assert (min(ratios),max(ratios),ratios.count(300))==(102,600,64)
assert (round(statistics.mean(ratios)),round(statistics.stdev(ratios)),
        statistics.median(ratios),statistics.mode(ratios))==(316,95,300,300)
assert ratios[14]==120 and ratios[117:119]==[300,300]
dates=Counter(r['regnal_label'] for r in rows)
assert dates.pop('Undated')==11
print('Barley ratios',sum(dates.values()),'dated in',len(dates),'regnal years')
for reign in ('Š','AS','ŠS','IS'):
    print(reign,sorted(int(x.split()[1]) for x in dates if x.split()[0]==reign))
