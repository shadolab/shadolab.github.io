import math,random,re
random.seed(7)
INK='#101a19'
def birlik(circles,fill,sw=4):
    a=''.join(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r:.0f}"/>' for x,y,r in circles)
    return f'<g fill="{INK}" stroke="{INK}" stroke-width="{sw*2}">{a}</g><g fill="{fill}" stroke="none">{a}</g>'
def kivrim(circles,col,sw=3):
    d=''
    for x,y,r in circles:
        a=random.uniform(0,6.28); q=r*.55
        x1,y1=x+q*math.cos(a),y+q*math.sin(a); x2,y2=x+q*math.cos(a+3.6),y+q*math.sin(a+3.6)
        d+=f'M{x1:.0f} {y1:.0f}A{q:.0f} {q:.0f} 0 1 1 {x2:.0f} {y2:.0f}'
    return f'<path d="{d}" fill="none" stroke="{col}" stroke-width="{sw}"/>'
# arka saç: eski hacim, halka yerine dalgalı tutamlar
arka=[(260+66*math.cos(math.pi*(1+t/11)),160+61*math.sin(math.pi*(1+t/11)),25+(t%3)) for t in range(12)]
for i,y in enumerate(range(168,284,23)):
    o=[71,77,78,73,63][i%5]
    arka+=[(260-o,y,23),(260+o+2,y+6,23)]
arka+=[(260,150,60),(212,206,30),(308,206,30),(214,246,24),(306,246,24)]
def dalga(yol,amp,boy,faz):
    """yol: noktalar; üstüne sinüs bindirip yumuşak çizgi döndürür"""
    n=[];L=0
    for i in range(len(yol)-1):
        (x0,y0),(x1,y1)=yol[i],yol[i+1]; u=math.hypot(x1-x0,y1-y0); k=max(2,int(u/7))
        for j in range(k):
            t=j/k; f=math.sin((L+u*t)/boy*6.283+faz)*amp*min(1,(L+u*t)/40)
            n.append((x0+(x1-x0)*t-(y1-y0)/u*f, y0+(y1-y0)*t+(x1-x0)/u*f))
        L+=u
    d=f'M{n[0][0]:.0f} {n[0][1]:.0f}'
    for i in range(1,len(n)-1): d+=f'Q{n[i][0]:.0f} {n[i][1]:.0f} {(n[i][0]+n[i+1][0])/2:.0f} {(n[i][1]+n[i+1][1])/2:.0f}'
    return d
def yay(q,r,alt):   # tepeden yana, oradan aşağı inen kılavuz
    p=[(260+q*r*math.sin(a)*1.0,160-r*.95*math.cos(a)) for a in [.12+i*.24 for i in range(7)]]
    return p+[(260+q*(r+3),y) for y in range(180,alt,16)]
def tel(col,sw=3):
    d=''
    for i,(r,alt) in enumerate([(50,226),(61,256),(72,284),(83,272)]):
        for q in (-1,1): d+=dalga(yay(q,r,alt),4.2*q,40,i*.35)
    return f'<path d="{d}" fill="none" stroke="{col}" stroke-width="{sw}"/>'
SAC='#231813'; TEL='#5b3f30'
on=[(238,116,17),(220,128,17),(208,148,14),(203,170,12),(202,192,11),(284,116,17),(302,128,17),(313,148,14),(318,170,12),(318,192,11),(262,108,17)]
ontel=dalga([(258,102),(236,106),(216,120),(205,142),(201,168),(200,198)],3.4,34,.4)+dalga([(250,114),(232,118),(217,132),(210,150)],3,34,.6)+dalga([(264,102),(288,106),(306,120),(315,142),(319,168),(320,198)],-3.4,34,.4)+dalga([(272,114),(290,118),(303,132),(310,150)],-3,34,.6)
onsac=birlik(on,SAC,3)+f'<path d="{ontel}" fill="none" stroke="{TEL}" stroke-width="2.8"/>'
duman=[(x,690+random.uniform(-14,10),random.uniform(28,46)) for x in range(-20,560,34)]+[(60,650,34),(460,650,34),(110,664,38),(410,664,38)]
avuc=[(44,322,13),(56,306,16),(38,290,18),(54,268,22),(30,248,22),(50,224,26),(22,200,24),(46,176,28),(20,152,22),(48,132,22),(30,112,15),(48,98,10)]
def lp(r,n): return f'<circle cx="260" cy="262" r="{r}"/>'
el='''<path fill="#d9a87e" d="M104 352Q78 372 52 360Q32 348 26 322Q33 317 40 328L50 340Q40 316 41 300Q49 295 53 306L62 334Q60 310 64 296Q72 293 74 303L77 334Q80 314 87 305Q94 305 93 315L90 340Q100 332 108 336Z"/>'''
kol='''<path fill="#0f1716" d="M196 292Q128 300 84 344Q56 384 66 424Q92 500 150 560L196 430Z"/>
<path fill="#a3231d" d="M84 344Q56 384 66 424Q88 490 138 548Q112 452 118 372Q104 346 84 344Z"/>
<path fill="#6d1512" stroke="none" d="M106 360Q92 410 134 534Q114 452 118 372Z"/>'''
goz=lambda cx:f'''<path fill="#efe9d6" stroke-width="2.5" d="M{cx-13} 183Q{cx} 175 {cx+13} 183Q{cx} 191 {cx-13} 183Z"/><circle class="goz" cx="{cx}" cy="183" r="5" fill="#8ff0ae" stroke="{INK}" stroke-width="1.6"/><path fill="#b98560" stroke-width="2.5" d="M{cx-15} 183Q{cx} 166 {cx+15} 183Q{cx} 177 {cx-15} 183Z"/><path fill="none" stroke="#a87551" stroke-width="2.4" d="M{cx-10} 194Q{cx} 199 {cx+10} 194"/>'''
mumlar=''
KIS=[('Can',12),('Aykut',86),('Ahmet',160),('Ömer',360),('Salih',434),('Kaan',508)]
for n,(ad,x) in enumerate(KIS):
    h=[58,44,34,34,44,58][n]; ust=704-h
    mumlar+=f'''<g class="mum" data-kisi="{ad}" tabindex="0" role="button" aria-label="{ad}: diss at"><rect x="{x-36}" y="{ust-52}" width="72" height="{h+96}" fill="transparent" stroke="none"/>
<path fill="#f0e6c4" d="M{x-12} 704V{ust+4}Q{x-10} {ust-3} {x} {ust-1}Q{x+10} {ust-3} {x+12} {ust+4}V704Z"/><path fill="none" stroke="#c9b98a" stroke-width="3" d="M{x+6} {ust+6}V{ust+18}"/><path fill="none" stroke-width="3" d="M{x} {ust-1}V{ust-9}"/>
<path class="alev" fill="#f4c542" stroke-width="3" style="transform-origin:{x}px {ust-8}px" d="M{x} {ust-42}Q{x+13} {ust-22} {x} {ust-8}Q{x-13} {ust-22} {x} {ust-42}Z"/>
<path class="is" fill="none" stroke="#cfe0cf" stroke-width="5" d="M{x} {ust-12}Q{x-10} {ust-24} {x} {ust-34}Q{x+10} {ust-44} {x} {ust-56}"/>
<text x="{x}" y="736" text-anchor="middle" class="mum-ad">{ad}</text></g>'''
svg=f'''<svg class="figur" id="figur" viewBox="0 0 520 750" role="group" aria-label="Dr. Shadoom: kıvırcık saçlı, bıyıklı, siyah pelerinli duman büyücüsü. Sağ elinin üstünde bir mikrofon süzülüyor, önünde altı mum yanıyor.">
<defs><pattern id="tarama" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><rect width="2.6" height="8" fill="#8d5c3e"/></pattern>
<pattern id="orgu" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0H8M0 0V8" stroke="{INK}" stroke-width="2.4"/></pattern>
<path id="yazi-yol" d="M260 262m-218 0a218 218 0 1 1 436 0a218 218 0 1 1 -436 0"/></defs>
<g stroke="{INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
<g id="plak"><circle cx="260" cy="262" r="240" fill="#143832"/><g fill="none" stroke="#2f7a66" stroke-width="2">{''.join(lp(r,0) for r in (200,188,176,158,146,134,116))}</g><circle cx="260" cy="262" r="204" fill="none" stroke="#c9973a" stroke-width="3"/><text class="plak-yazi" fill="#f0e6c4" stroke="none"><textPath href="#yazi-yol" textLength="1350">Karanlık sanatlar ✦ duman ✦ mikrofon ✦ hüküm ✦ diss ✦ melankoli ✦ </textPath></text></g>
<path id="kablo" fill="none" stroke="{INK}" stroke-width="9" d="M464 262Q500 330 474 400Q430 470 486 540Q520 600 440 650"/><path fill="none" stroke="#5f7771" stroke-width="3" d="M464 262Q500 330 474 400Q430 470 486 540Q520 600 440 650"/>
<g id="aura"><path fill="#a3231d" d="M260 -40L300 40L372 -14L372 78L462 52L424 134L520 150L444 214L512 290L416 282L420 370L340 318L260 392L180 318L100 370L104 282L8 290L76 214L0 150L96 134L58 52L148 78L148 -14L220 40Z"/><path fill="#f4c542" d="M260 10L290 74L346 36L344 108L410 92L380 152L450 170L392 214L440 270L366 258L364 320L306 284L260 338L214 284L156 320L154 258L80 270L128 214L70 170L140 152L110 92L176 108L174 36L230 74Z"/></g>
<g id="adam">
<g id="bacaklar"><path fill="#22302e" d="M196 676L188 742H236L240 676ZM280 676L284 742H332L324 676Z"/><path fill="#f0e6c4" d="M190 734H236V752H190ZM284 734H330V752H284Z"/><path fill="#2c6bed" d="M176 750Q176 738 196 742H238V764H182Q174 762 176 750ZM282 742H324Q344 738 344 750Q346 762 338 764H282Z"/><path fill="#f0e6c4" d="M196 740Q214 730 230 742L226 754H200ZM290 742Q306 730 324 740L320 754H294Z"/></g>
<g data-yer="pelerin">
<path fill="#a3231d" d="M196 318L120 196Q176 214 204 262H316Q344 214 400 196L324 318Z"/><path fill="#6d1512" stroke="none" d="M202 306L140 214Q180 228 206 270ZM318 306L380 214Q340 228 314 270Z"/>
{kol}<g transform="matrix(-1 0 0 1 520 0)">{kol}</g>
<path fill="#0f1716" d="M200 284Q260 320 320 284Q356 296 372 340Q398 500 446 690H74Q122 500 148 340Q164 296 200 284Z"/>
<path fill="#a3231d" d="M226 316L196 690H324L294 316Z"/><path fill="#182422" d="M234 316L214 690H306L286 316Z"/><path fill="none" stroke="#3a4f4b" stroke-width="3.4" d="M246 480L240 676M274 480L280 676"/>
<path fill="#22302e" d="M222 308Q260 336 298 308L308 470Q260 520 212 470Z"/>
<path fill="none" stroke="#3a4f4b" stroke-width="4" d="M168 360Q150 520 116 668M352 360Q370 520 404 668M186 330Q180 500 160 676M334 330Q340 500 360 676"/>
</g>
<g class="kafa-grup" data-yer="sac">{birlik(arka,SAC)}{tel(TEL)}</g>
<path fill="#d9a87e" d="M236 250H284V292Q260 314 236 292Z"/><path fill="#a87551" stroke="none" d="M238 262Q260 284 282 262V276Q260 294 238 276Z"/>
<g data-yer="pelerin"><path fill="#2c3d3a" d="M192 300Q196 262 226 272Q242 312 260 318Q278 312 294 272Q324 262 328 300Q306 344 260 350Q214 344 192 300Z"/><path fill="none" stroke="#f0e6c4" stroke-width="4" d="M240 326V388M280 326V376"/></g>
<g class="kafa-grup"><g data-yer="yuz">
<path fill="#d9a87e" d="M211 160Q209 214 224 242Q240 268 260 270Q280 268 296 242Q311 214 309 160Q304 116 260 114Q216 116 211 160Z"/>
<path fill="url(#tarama)" stroke="none" opacity=".75" d="M286 124Q306 134 308 164Q309 206 298 232Q288 200 292 170Z"/>
<path fill="#3a261b" stroke="none" opacity=".74" d="M213 196Q214 236 230 254Q246 273 260 273Q274 273 290 254Q306 236 307 196Q301 226 289 238Q280 247 268 249H252Q240 247 231 238Q219 226 213 196Z"/>
<path fill="#b4644f" stroke-width="2.4" d="M244 231Q252 227 260 230Q268 227 276 231Q260 242 244 231Z"/>
<path fill="#231813" stroke-width="2.2" d="M232 236Q237 215 260 219Q283 215 288 236Q289 243 282 239Q272 229 260 229Q248 229 238 239Q231 243 232 236Z"/>
<path fill="#231813" stroke-width="2.2" d="M253 243H267Q269 250 278 253Q278 271 260 276Q242 271 242 253Q251 250 253 243Z"/>
{goz(237)}{goz(283)}
<path fill="none" stroke="#231813" stroke-width="7" d="M221 170Q236 160 251 162M299 170Q284 160 269 162"/>
<path fill="none" stroke="#8d5c3e" stroke-width="3.4" d="M255 172Q254 194 250 204Q258 212 270 205"/>
<g id="kapak-goz" fill="#c8966c" stroke-width="2.5"><path d="M222 183Q237 168 252 183Q237 193 222 183Z"/><path d="M268 183Q283 168 298 183Q283 193 268 183Z"/></g>
<path id="disler" fill="#fff" stroke-width="2" d="M242 229Q260 224 278 229Q276 247 260 248Q244 247 242 229ZM248 228L251 238L255 228M265 228L269 238L272 228" />
<g id="sigara"><path fill="#f0e6c4" stroke-width="2.6" d="M268 231L304 240L302 247L267 238Z"/><path fill="#c9973a" stroke-width="2.2" d="M268 231L278 233.500L276.500 240.500L267 238Z"/><path class="kor" fill="#ff6a2b" stroke-width="2" d="M304 240L310 241.500L308 248.500L302 247Z"/><g class="tutsu" fill="#cfe0cf" stroke="none"><circle cx="308" cy="240" r="4"/><circle cx="308" cy="240" r="5"/><circle cx="308" cy="240" r="4.500"/></g></g></g>
<g data-yer="sac">{onsac}</g><circle cx="212" cy="226" r="5" fill="none" stroke="#c9973a" stroke-width="3"/><circle cx="309" cy="225" r="5" fill="none" stroke="#c9973a" stroke-width="3"/></g>
<g data-yer="kolye"><circle cx="260" cy="420" r="30" fill="#c9973a"/><circle cx="260" cy="420" r="22" fill="#143832" stroke-width="3"/><text x="260" y="435" text-anchor="middle" class="arma" stroke="none" fill="#f0e6c4">S</text></g>
<g data-yer="el"><g transform="rotate(-48 100 352)">{el}</g><g transform="matrix(-1 0 0 1 520 0)"><g transform="rotate(-48 100 352)">{el}</g></g></g>
<g class="buyu">{birlik(avuc,'#9fc4b2')}{kivrim(avuc,'#6f9c89',3.4)}</g>
</g>
<g id="nefes" fill="#cfe0cf" stroke="{INK}" stroke-width="3"></g>
<g id="mik" data-yer="mik"><g id="halka" fill="none" stroke="#f0e6c4"><circle cx="452" cy="178" r="40"/><circle cx="452" cy="178" r="40"/><circle cx="452" cy="178" r="40"/></g>
<path fill="#22302e" d="M436 208H468L461 268Q452 274 443 268Z"/><circle cx="452" cy="178" r="34" fill="#8da39a"/><circle cx="452" cy="178" r="34" fill="url(#orgu)"/><path fill="#c9973a" d="M418 172H486V186H418Z"/><circle cx="452" cy="228" r="4" fill="#a3231d" stroke-width="2"/></g>
<g id="paket"><path fill="none" stroke-width="3" d="M70 470L48 430M110 470L132 430"/><path fill="#2c6bed" d="M30 432Q34 388 90 384Q146 388 150 432Q130 420 110 432Q90 420 70 432Q50 420 30 432Z"/><path fill="#c8966c" d="M58 472H122L128 556H52Z"/><path fill="#a87551" d="M58 472H122L124 494H56Z"/><text x="90" y="534" text-anchor="middle" class="paket-ad" stroke="none">menü</text><path fill="#f4c542" stroke-width="2.500" d="M66 472L62 448H70L72 472M78 472L78 442H86L85 472M92 472L95 444H103L99 472M106 472L112 450H119L112 472"/></g>
<g class="duman">{birlik(duman,'#9fc4b2')}{kivrim(duman,'#6f9c89',4)}</g>
<path fill="{INK}" d="M-60 704H580V752H-60Z"/>
{mumlar}
</g></svg>'''
p='index.html'; h=open(p).read()
h=re.sub(r'<svg class="figur".*?\n  </svg>|<svg class="figur".*?</g></svg>',lambda m:svg,h,count=1,flags=re.S)
open(p,'w').write(h)
