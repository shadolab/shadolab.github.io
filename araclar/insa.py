"""Shado Lab yayını: kaynağı yayın klasörüne kopyalar, dosya adreslerine sürüm damgası ekler (eski önbellek kalmasın).
Kullanım: python3 insa.py YAYIN_KLASORU"""
import re,sys,os,hashlib,shutil
R=os.path.dirname(os.path.abspath(__file__))+'/'; Y=sys.argv[1].rstrip('/')+'/'
shutil.rmtree(Y+'assets',ignore_errors=True); shutil.copytree(R+'assets',Y+'assets')
os.makedirs(Y+'araclar',exist_ok=True)
for f in ('insa.py','karakter.py'): shutil.copy(R+f,Y+'araclar/'+f)
for f in ('site.bin','kaynak.bin'):
    if os.path.exists(Y+f): os.remove(Y+f)
d=lambda p: hashlib.sha1(open(R+p,'rb').read()).hexdigest()[:8]
h=open(R+'index.html').read()
h=re.sub(r'(src|href)="(assets/[^"]+)"',lambda m:f'{m[1]}="{m[2]}?v={d(m[2])}"',h)
open(Y+'index.html','w').write(h); open(Y+'.nojekyll','w').close()
open(Y+'README.md','w').write("# Shado Lab\n\nDr. Shadoom'un laboratuvarı: https://shadolab.github.io\n\nFizik: [matter-js](https://github.com/liabru/matter-js) (MIT). Yazı tipleri: Grenze ve Grenze Gotisch (SIL OFL).\n")
