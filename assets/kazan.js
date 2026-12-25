// Kara Kazan: iki maddeyi kazana at ya da birini öbürünün üstüne sürükle.
const BASLANGIC = ["Su", "Ateş", "Toprak", "Hava"];
const MADDE = new Map(MADDELER.map(m => [m.ad, m]));
const DISS_VIDEO = { "İyi geceler": "İyi geceler", "Shade": "Shade", "He Is Back": "He Is Back" };
let bulunanlar = [...BASLANGIC], elde = null, sonBulunan = null, ipucu = null;
try { const k = JSON.parse(localStorage.getItem("kara-kazan")); if (Array.isArray(k)) bulunanlar = [...new Set([...BASLANGIC, ...k.map(a => a === "Phoebe" ? "Fibi" : a).filter(a => MADDE.has(a))])]; } catch {}

const simge = ad => { const m = MADDE.get(ad); return m.simge[0] === "@" ? kafaSvg(m.simge.slice(1)) : `<span class="emoji">${m.simge}</span>`; };
const TARIF_LISTE = [...TARIFLER.values()];
// Bir maddeyle hâlâ bulunabilecek yeni bir şey var mı?
const denenen = new Set();                 // tutmayan ikililer; bir maddeyi atınca denenmişler soluklaşır
try { for (const x of JSON.parse(localStorage.getItem("kara-kazan-deneme")) || []) denenen.add(x); } catch {}
let bitenGizli = false, ustUste = 0;
try { bitenGizli = localStorage.getItem("kara-kazan-gizle") === "1"; } catch {}
const umut = ad => TARIF_LISTE.some(t => (t.a === ad || t.b === ad) && !bulunanlar.includes(t.c));

function rafCiz() {
  const canli = bulunanlar.filter(umut), biten = bulunanlar.filter(a => !canli.includes(a));
  const goster = bitenGizli ? canli : [...canli, ...biten];
  $("raf").innerHTML = goster.map(a => `<li><button type="button" class="madde${a === sonBulunan ? " yeni" : ""}${canli.includes(a) ? "" : " bitti"}" data-ad="${a}" aria-pressed="${a === elde}"${canli.includes(a) ? "" : ` title="Bundan yeni bir şey çıkmaz"`}>${simge(a)}<span>${a}</span></button></li>`).join("");
  sonBulunan = null;
  $("kesif").textContent = `${bulunanlar.length}/${MADDELER.length} bulundu`;
  $("gizle").hidden = !biten.length;
  $("gizle").textContent = bitenGizli ? `Bitenleri göster (${biten.length})` : `Bitenleri gizle (${biten.length})`;
  denenenCiz();
}
function denenenCiz() {
  $("raf").querySelectorAll(".madde").forEach(b => {
    const k = elde && anahtarla(elde, b.dataset.ad), t = k && TARIFLER.get(k);
    b.classList.toggle("denendi", !!elde && (denenen.has(k) || !!(t && bulunanlar.includes(t.c))));
  });
}
function agizCiz() { $("kazan-ici").innerHTML = elde ? `<div class="yuzen">${simge(elde)}</div>` : ""; }
const oynat = (el, s) => { el.classList.remove(s); void el.getBoundingClientRect(); el.classList.add(s); };

const BOS = ["Kazan güldü. Başka bir şey dene.", "Bundan bir şey çıkmaz. Kaan'ın draft'ı gibi.", "Duman çıktı, o kadar.", "Kazan ikisini de tükürdü.", "Olmadı. Aykut olsa bunu da yerdi."];
function birlestir(a, b) {
  elde = null; ipucu = null;
  const t = TARIFLER.get(anahtarla(a, b));
  if (!t) {
    denenen.add(anahtarla(a, b)); ustUste++;
    try { localStorage.setItem("kara-kazan-deneme", JSON.stringify([...denenen])); } catch {}
    agizCiz(); rafCiz(); oynat($("kazan-govde"), "olmadi"); Ses.cal("olmadi");
    $("kazan-soz").innerHTML = `<b>${a} + ${b}</b> ${ustUste >= 5 ? "Körlemesine gidiyorsun. Kara Kitap ne güne duruyor?" : BOS[Math.floor(Math.random() * BOS.length)]}`; return;
  }
  const m = MADDE.get(t.c), yeni = !bulunanlar.includes(t.c);
  ustUste = 0;
  if (yeni) { bulunanlar.push(t.c); sonBulunan = t.c; try { localStorage.setItem("kara-kazan", JSON.stringify(bulunanlar)); } catch {} }
  rafCiz(); oynat($("kazan-govde"), "oldu"); Ses.cal(yeni ? "cikan" : "tok");
  $("kazan-ici").innerHTML = `<div class="cikan">${simge(t.c)}</div>`;
  const diss = mahzenBiliniyor() && DISLER.find(d => d.ad === DISS_VIDEO[t.c] && d.video);   // videolar mahzeni bulana
  $("kazan-soz").innerHTML = `<b>${a} + ${b} = ${t.c}</b> ${m.soz || (yeni ? "Yeni bir şey!" : "Bunu zaten biliyordun.")}${diss ? ` <button type="button" class="metin-dugme" data-diss="${diss.no}">Videosunu aç</button>` : SAHNELER[t.c] && !yeni ? ` <button type="button" class="metin-dugme" data-sahne="${t.c}">Sahneyi izle</button>` : ""}`;
  if (yeni && SAHNELER[t.c]) setTimeout(() => { if (!$("kazan").hidden) sahneAc(t.c); }, 750);
  if (yeni && bulunanlar.length === MADDELER.length) $("kazan-soz").innerHTML += " <b>Kazan boşaldı. Hepsini buldun.</b>";
}
function at(ad) {
  if (elde) return birlestir(elde, ad);
  elde = ad; agizCiz(); oynat($("kazan-govde"), "dustu"); Ses.cal("tok");
  $("kazan-soz").innerHTML = `<b>${ad}</b> kazanda. Yanına ne atıyorsun?`;
  $("raf").querySelectorAll(".madde").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.ad === ad)));
  denenenCiz();
}

/* sürükleme: madde üstüne bırakınca birleşir, kazana bırakınca içine düşer, tıklama da kazana atar */
let sur = null, yut = false;
$("raf").addEventListener("pointerdown", e => {
  const b = e.target.closest(".madde"); if (!b || e.button) return;
  sur = { ad: b.dataset.ad, x: e.clientX, y: e.clientY, tip: e.pointerType, el: null, id: e.pointerId };
});
addEventListener("pointermove", e => {
  if (!sur || e.pointerId !== sur.id) return;
  if (!sur.el) {
    if (sur.tip === "touch" || Math.hypot(e.clientX - sur.x, e.clientY - sur.y) < 7) return;   // dokunmatikte kaydırma serbest kalsın
    sur.el = document.createElement("div"); sur.el.className = "hayalet"; sur.el.innerHTML = simge(sur.ad); document.body.append(sur.el);
  }
  sur.el.style.transform = `translate(${e.clientX}px,${e.clientY}px) translate(-50%,-50%)`;
});
addEventListener("pointerup", e => {
  const s = sur; sur = null; if (!s || !s.el) return;
  s.el.remove(); yut = true; setTimeout(() => { yut = false; }, 0);
  const h = document.elementFromPoint(e.clientX, e.clientY), m = h?.closest(".madde");
  if (m) { elde = null; birlestir(s.ad, m.dataset.ad); } else if (h?.closest("#kazan-govde")) at(s.ad);
});
addEventListener("pointercancel", () => { sur?.el?.remove(); sur = null; });
$("raf").addEventListener("click", e => { const b = e.target.closest(".madde"); if (b && !yut) at(b.dataset.ad); });
$("raf").addEventListener("dragstart", e => e.preventDefault());

$("kazan-soz").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  b.dataset.diss ? videoAc(b.dataset.diss) : sahneAc(b.dataset.sahne);
});
$("ipucu").addEventListener("click", () => {
  if (ipucu && !bulunanlar.includes(ipucu.c)) { $("kazan-soz").innerHTML = `<b>${ipucu.a} + ${ipucu.b}</b> dene. Kimseye söyleme.`; return; }
  const l = TARIF_LISTE.filter(t => !bulunanlar.includes(t.c) && bulunanlar.includes(t.a) && bulunanlar.includes(t.b));
  if (!l.length) { $("kazan-soz").textContent = "Bulunacak bir şey kalmadı."; return; }
  ipucu = l[Math.floor(Math.random() * l.length)];
  $("kazan-soz").innerHTML = `<b>${ipucu.a} + ?</b> Eşi şunlardan biri: ${adaylar(ipucu).join(", ")}. Yetmezse bir daha bas.`;
});
// Doğru eşi iki yanlışla karıştırır; yanlışlar denenmemişlerden seçilir.
function adaylar(t) {
  const y = bulunanlar.filter(x => x !== t.b && !TARIFLER.has(anahtarla(t.a, x)) && !denenen.has(anahtarla(t.a, x))).sort(() => Math.random() - .5).slice(0, 2);
  return [...y, t.b].sort((p, q) => p.localeCompare(q, "tr"));
}
$("gizle").addEventListener("click", () => { bitenGizli = !bitenGizli; try { localStorage.setItem("kara-kazan-gizle", bitenGizli ? "1" : "0"); } catch {} rafCiz(); });
let emin = 0;
$("kazan-sifir").addEventListener("click", () => {
  if (Date.now() - emin > 4000) { emin = Date.now(); $("kazan-soz").textContent = "Bütün keşiflerin silinecek. Eminsen bir daha bas."; return; }
  emin = 0; bulunanlar = [...BASLANGIC]; elde = sonBulunan = ipucu = null; denenen.clear(); ustUste = 0; try { localStorage.removeItem("kara-kazan"); localStorage.removeItem("kara-kazan-deneme"); } catch {}
  agizCiz(); rafCiz(); $("kazan-soz").textContent = "Kazan döküldü. Baştan.";
});
rafCiz();
