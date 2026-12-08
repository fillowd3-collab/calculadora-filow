import json,os,glob,re,sys
CAT={"Bambu Lab":["A1","A1 mini","A2L","P1S","P2S","X1 Carbon","X2D","H2S","H2D","H2C"],
"WonderMaker":["ZR Ultra S","ZR Ultra","ZR"],"Flashforge":["Creator 5 Pro","Creator 5","AD5X","Adventurer 5M"],
"Anycubic":["Kobra 3","Kobra 3 V2","Kobra 3 Max","Kobra 3 Max V2","Kobra 4","Kobra X","Kobra S1","Kobra S1 Max"],
"Creality":["Hi","K1","K1C","K2","K2 Pro","K2 Plus","SPARKX i7","Ender-3","Ender-3 S1","Ender-3 V3","Ender-3 V3 SE","Ender-3 V3 KE","Ender-3 V4"],
"Elegoo":["Centauri","Centauri 2","Centauri Carbon","Centauri Carbon 2"],"Snapmaker":["U1"],
"Qidi":["Q1 Pro","Q2","Q2C","X-Plus 4","X-Max 4","X-Plus 5"]}
PREF={"Bambu Lab":"Bambu Lab "}
def nomes(marca,m):
    b=PREF.get(marca,marca+" ")+m
    return [b+" 0.4 nozzle",b+" 0.4 Nozzle",b+" (0.4 nozzle)"]
SKIP={'name','inherits','include','from','type','instantiation','setting_id','upward_compatible_machine','default_print_profile','default_filament_profile','printer_variant'}
def indice(raiz):
    idx={}
    for f in glob.glob(raiz+'/**/*.json',recursive=True):
        if VEND and '/profiles/'+VEND+'/' not in f: continue
        try:d=json.load(open(f,encoding='utf-8'))
        except Exception:continue
        if isinstance(d,dict) and 'name' in d: idx.setdefault(d['name'],d)
    return idx
def achata(idx,nome,pilha=()):
    d=idx[nome];out={}
    if d.get('inherits'): out.update(achata(idx,d['inherits'],pilha+(nome,)))
    inc=d.get('include') or []
    if isinstance(inc,str):
        try:inc=eval(inc)
        except Exception:inc=[inc]
    for i in inc:
        if i in idx: out.update({k:v for k,v in achata(idx,i).items()})
    out.update({k:v for k,v in d.items() if k not in SKIP})
    return out
res={}
VEND=None
PASTA={'Bambu Lab':'BBL'}
for rep,raiz in [('bs','/tmp/bambu/resources/profiles'),('orca','/tmp/orca/resources/profiles')]:
    for marca,ms in CAT.items():
        VEND=PASTA.get(marca,marca);idx=indice(raiz)
        if not idx: continue
        for m in ms:
            for n in nomes(marca,m):
                if n in idx and idx[n].get('type')=='machine':
                    c=achata(idx,n);c['printer_settings_id']=n;c['inherits_sistema']=n
                    slug=re.sub(r'[^a-z0-9]+','-',(marca+' '+m).lower()).strip('-')
                    os.makedirs(f'/home/claude/calculadora-filow/assets/perfis/{rep}',exist_ok=True)
                    json.dump(c,open(f'/home/claude/calculadora-filow/assets/perfis/{rep}/{slug}.json','w'),ensure_ascii=False,separators=(',',':'))
                    res.setdefault(slug,{})[rep]=n;break
            else: res.setdefault(re.sub(r'[^a-z0-9]+','-',(marca+' '+m).lower()).strip('-'),{})
json.dump(res,open('/home/claude/perfis/mapa.json','w'),indent=1,ensure_ascii=False)
falta=[k for k,v in res.items() if not v];print('sem perfil:',falta);print(len(res),'modelos')
