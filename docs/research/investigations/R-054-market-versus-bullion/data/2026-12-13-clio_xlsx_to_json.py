# Turn the Clio GBP workbook (file 575905) into {row: {column: value}} JSON. Stdlib only.
# Usage: python3 -I clio_xlsx_to_json.py .cache/sources/clio-fx-gbp.xlsx <out.json>
import zipfile, re, sys, json
import xml.etree.ElementTree as ET
ns={'m':'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
z=zipfile.ZipFile(sys.argv[1])
ss=[ ''.join(t.text or '' for t in si.iter('{%s}t'%ns['m'])) for si in ET.fromstring(z.read('xl/sharedStrings.xml')).findall('m:si',ns)]
root=ET.fromstring(z.read('xl/worksheets/sheet1.xml'))
rows={}
for r in root.iter('{%s}row'%ns['m']):
    rn=int(r.get('r')); d={}
    for c in r.findall('m:c',ns):
        ref=c.get('r'); col=re.match(r'[A-Z]+',ref).group(0)
        v=c.find('m:v',ns)
        if v is None: continue
        val=v.text
        if c.get('t')=='s': val=ss[int(val)]
        d[col]=val
    rows[rn]=d
json.dump(rows, open(sys.argv[2],'w'))
