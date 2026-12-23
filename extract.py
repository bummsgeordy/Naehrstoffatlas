import openpyxl,csv,json,os,sys,hashlib
from pathlib import Path
from zipfile import ZipFile
from io import BytesIO
root=Path(__file__).resolve().parent
if len(sys.argv)>1:
    raw=Path(sys.argv[1]).read_bytes()
else:
    with ZipFile(root/'daten/BLS_4_0_2025_DE.zip') as archive:
        raw=archive.read("BLS_4_0_2025_DE/BLS_4_0_Daten_2025_DE.xlsx")
    assert hashlib.sha256(raw).hexdigest()=="524bbefe25b691f5cb3de7a9f3e27fa2967aebfeabf217d99414ba7806e78c60"
out=root/'materia/bls.js'
rows=openpyxl.load_workbook(BytesIO(raw),read_only=True).active.values
h=next(rows)
cols=list(h[3:-1:3])
assert len(cols)==138
meta={}; d=[]; seen=set()
for r in rows:
 assert r[0] not in seen
 seen.add(r[0])
 pairs=[r[j+1:j+3] for j in range(3,len(h)-1,3)]
 d.append([r[0],r[1],r[2],list(r[3:-1:3]),[meta.setdefault(p,len(meta)) for p in pairs],r[-1]])
assert len(d)==7140
data=dict(version='BLS 4.0 · MRI 2025',sha256=hashlib.sha256(raw).hexdigest(),headers=cols,provenance=list(meta.keys()),rows=d)
out.write_text('const BLS='+json.dumps(data,ensure_ascii=False,separators=(',',':'),allow_nan=False).replace('<','\\u003c')+';\n',encoding='utf-8')
print(len(d),len(cols),len(meta),os.stat(out).st_size)
