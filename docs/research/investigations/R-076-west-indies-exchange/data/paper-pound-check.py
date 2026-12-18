# R-076: the island pounds' gold pars against a paper pound sterling, 1797-1821. Run from the repository's root.
import json,sys,statistics as st
h=json.load(open('static/data/core/history.json')); g=h['fx']['GBP']
gbp=lambda y:g['values'][y-g['start']]            # pounds sterling per US dollar, market
# McCulloch 1834 p. 86: the currency's average value per cent in gold, as pounds, shillings, pence
M={1800:(100,0,0),1801:(91,12,4),1802:(92,14,2),1811:(92,3,2),1812:(79,5,3),1813:(77,2,0),1814:(74,17,6),1815:(83,5,9),1816:(83,5,9),1817:(97,6,10),1818:(97,6,10),1819:(95,11,0),1820:(97,8,0),1810:(86,10,6),1821:(100,0,0)}
for y in range(1803,1810): M[y]=(97,6,10)
P={y:(a+b/20+c/240)/100 for y,(a,b,c) in M.items()}
# Canada's quoted exchange (Clio Infra), over its Halifax par: an independent check of the discount
cap={a['year']:a['value']/(10/9) for a in h['fx']['X-CAP']['anchors']}
par=lambda y:1.640625 if y<=1802 else 5/3
now,new=[],[]
print('year paper%  Canada%  Jamaica per GBP now/proposed   US$ per Jamaica pound now/proposed (law: 3.00)')
for y in range(1800,1822):
    a=1/(gbp(y)*par(y)); b=1/(gbp(y)*par(y)*P[y]); now.append(abs(a/3-1)); new.append(abs(b/3-1))
    print(y,'%6.1f %7.1f   %.3f %.3f   %.2f %.2f'%(100*P[y],100*cap.get(y,float('nan')),par(y),par(y)*P[y],a,b))
print('mean gap from $3.00: now %.1f%%, proposed %.1f%%; worst %.1f%%, %.1f%%'%(100*st.mean(now),100*st.mean(new),100*max(now),100*max(new)))
m=[16,15.5,14.5,14,13.5,13.5,12.5,12.5,16,16.5,16.75,19]
print('Jamaica 1836, mean premium %.2f%%, currency per GBP 100: %.1f'%(st.mean(m),140*(1+st.mean(m)/100)))
print('\nAgainst dated Jamaican exchange (currency per GBP 100)')
C=lambda y:min(1,cap[y])
obs=[('Renny, war rate, 1807',1807,147,161),('Hughan, latest advice, Feb 1810',1810,154,154),('Stewart, war: "at, and even below par", 1812-14',1813,None,140),('Stewart, after the peace, 10%, 1815',1815,154,154)]
for n,y,lo,hi in obs:
    v=dict(par=100*par(y),mcculloch=100*par(y)*P[y],canada=100*par(y)*C(y))
    print(f'{n:50} {lo}-{hi}  '+'  '.join(f'{k} {x:.0f}' for k,x in v.items()))
can=[abs(1/(gbp(y)*par(y)*C(y))/3-1) for y in range(1800,1822)]
print('Canada measure, mean gap from $3.00: %.1f%%, worst %.1f%%'%(100*st.mean(can),100*max(can)))
print('Canada factors', {y:round(C(y),3) for y in range(1797,1822)})
