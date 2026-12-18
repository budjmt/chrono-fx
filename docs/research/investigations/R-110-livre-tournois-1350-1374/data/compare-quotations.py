# R-110: the florin in sous tournois, 1348-1380: each of Spufford's dated quotations (MEMDB, check only)
# against the app's figure on that date, from Wailly's standard in force (not the yearly average) and the
# app's gold:silver ratio before R-105 (Cipolla's 9.4 for 1350-1374) and after it (Zanetti's points).
# Run from the repository's root: python3 -I <this file> .cache/research/memdb/spufford/spufford.csv
# Its output repeats MEMDB's figures, so it is not committed (MEMDB's terms forbid reuse).
# Reads static/data/core/history.json and scripts/data/sources/wailly-1857.txt. Quotations dated to a month
# take its middle; to a year only, 1 July; a span, its midpoint.
import csv,sys,json,statistics as st
W=[l.strip() for l in open('scripts/data/sources/wailly-1857.txt') if l[:1].isdigit()]
def when(d):
    p=d.rstrip('b').split('-'); y=int(p[0]); m=int(p[1]) if len(p)>1 else 1; dd=int(p[2]) if len(p)>2 else 1
    return y+((m-1)*30.44+(dd-1))/365.25
def pied(s):
    s=s.split()[0:2]; v=float(s[0])
    if len(s)>1 and '/' in s[1]: a,b=s[1].split('/'); v+=int(a)/int(b)
    return v
stds=[]
for l in W:
    d,r=l.split('|'); g=938.198/pied(r.strip())
    if d.endswith('b') and stds and stds[-1][2]==d[:-1]: stds[-1][1]=2/(1/stds[-1][1]+1/g); continue
    stds.append([when(d),g,d])
def livre(t):
    g=None
    for w,gg,_ in stds:
        if w<=t: g=gg
    return g
h=json.load(open('static/data/core/history.json'))
xau=sorted((q['year'],1/q['value']) for q in h['fx']['XAU']['anchors'])
def ratio(t, override=None):
    pts=xau if override is None else override
    lo=max((p for p in pts if p[0]<=t),default=None); hi=min((p for p in pts if p[0]>=t),default=None)
    if lo is None: return hi[1]
    if hi is None or hi[0]==lo[0]: return lo[1]
    return lo[1]+(hi[1]-lo[1])*(t-lo[0])/(hi[0]-lo[0])
old=[p for p in xau if not (1350<=p[0]<1375)]+[(1350,9.4),(1374.999,9.4)]  # Cipolla's flat 9.4
def dt(s):
    p=s.split('.'); y=int(p[0]); m=int(p[1]) if len(p)>1 and p[1].isdigit() else 6; d=int(p[2]) if len(p)>2 and p[2].isdigit() else 15
    if len(p)==1: m,d=7,1
    return y+((m-1)*30.44+(d-1))/365.25
rows=[]
for r in csv.DictReader(open(sys.argv[1],encoding='utf-8',errors='replace')):
    if r['cur_from']!='Florence, florin of' or r['cur_to']!='France, tournois, sou of': continue
    try: t=dt(r['from']); t2=dt(r['to']) if r['to'].strip() else t
    except: continue
    t=(t+t2)/2
    if not (1348<=t<1381): continue
    sp=float(r['amt_to'])/float(r['amt_from']); L=livre(t)
    new=3.499*ratio(t)/(L/20); was=3.499*ratio(t,old)/(L/20)
    rows.append((t,r['place'],sp,was,new))
for a,b,lab in ((1348,1361,'1348-1360'),(1361,1375,'1361-1374'),(1375,1381,'1375-1380')):
    sel=[x for x in rows if a<=x[0]<b]
    for excl in (False,True):
        s=[x for x in sel if not (excl and x[1]=='Curia' and x[2]==10.5)]
        print(lab,'n',len(s),'excl curia 10.5' if excl else '', 'median app/spufford: before %+.1f%%  now %+.1f%%'%(100*(st.median(x[3]/x[2] for x in s)-1),100*(st.median(x[4]/x[2] for x in s)-1)))
print()
for x in rows:
    print('%.2f %-11s sp %5.2f  before %5.2f  now %5.2f  livre %.2f g'%(x[0],x[1],x[2],x[3],x[4],livre(x[0])))
