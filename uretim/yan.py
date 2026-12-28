"""Haritanın gerçek sokaklarının orta çizgilerini oyunun ölçüsüne çevirir: python3 yan.py 7 > /tmp/yan7.json   (haritanın segment.json klasöründe)
7 Şuşa, 8 Kapadokya. Çıktı: [[genişlik/2, tünel ya da köprü mü, [x,z,x,z,...]],...]. Sürülebilir yer hesabı uretim/yan.mjs içindedir"""
import json,sys,re,os,numpy as np
BU=os.path.dirname(os.path.abspath(__file__));ad={'7':'susa','8':'kapadokya'}[sys.argv[1]];K=open(os.path.join(BU,ad,'kur.py')).read()
GEN=eval(re.search(r"^YANGEN=(\{.*?\})",K,re.M).group(1))
sys.path.insert(0,os.path.join(BU,ad));from hat import xy
def cizgi(g):
    c=g['coordinates'];return np.array([xy(q) for q in(c if g['type']=='LineString' else sum(c,[]))])
O=[]
for s in json.load(open('segment.json')):
    if s['subtype']!='road' or s['class'] not in GEN:continue
    q=cizgi(s['g']);u=[f for f in(s['road_flags'] or []) if set(f['values'])&{'is_tunnel','is_bridge'}]
    O.append([GEN[s['class']],[f['between'] or [0,1] for f in u],[round(float(v),2) for v in q.ravel()]])
print(json.dumps(O))
