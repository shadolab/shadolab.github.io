// Kara Kitap: eksik sayfalar (şu an yapılabilecekler), tayfa ve sahneler (yön gösterir), bulunan tarifler.
const TAYFA = ["Sinan", "Salih", "Can", "Ömer", "Aykut", "Kaan", "Ahmet", "Ekin", "Alara", "Yaren ve Gamze", "Taşo", "Mino", "Fibi", "Alice"];
const KITAP_ESIK = 15;
const acilan = new Set();        // eşi gösterilen sayfalar
let sekme = "eksik";

const var_ = a => bulunanlar.includes(a);
const hap = a => `<span class="hap">${simge(a)}<span>${a}</span></span>`;
const SORU = `<span class="hap soru"><span>?</span></span>`;
const tarifleri = c => TARIF_LISTE.filter(t => t.c === c);
// Eldekilere en yakın tarif: önce iki ucu bulunan, sonra bir ucu, sonra ucu bir adım uzakta olan
const yakinlik = (a, d) => var_(a) ? 10 : d ? Math.max(0, ...tarifleri(a).map(t => yakinlik(t.a, d - 1) + yakinlik(t.b, d - 1))) / 4 : 0;
const enYakin = c => tarifleri(c).map(t => [t, yakinlik(t.a, 2) + yakinlik(t.b, 2)]).sort((p, q) => q[1] - p[1])[0][0];
// Bulunmayan maddeyi "( ? + Ateş )" diye bir basamak açar
function ifade(a, d) {
  if (var_(a)) return hap(a);
  if (!d) return SORU;
  const t = enYakin(a);
  if (!var_(t.a) && !var_(t.b)) return SORU;
  return `<span class="parantez">(</span>${ifade(t.a, 0)}<span class="arti">+</span>${ifade(t.b, 0)}<span class="parantez">)</span>`;
}
const denk = (sol, sag) => `<div class="denk">${sol}<span class="arti">=</span>${sag}</div>`;

function eksikler() {
  const cikan = new Map();
  for (const t of TARIF_LISTE) if (!var_(t.c) && var_(t.a) && var_(t.b) && !cikan.has(t.c)) cikan.set(t.c, t);
  return [...cikan.values()];
}
function hedef(ad, ne) {
  if (var_(ad)) { const t = tarifleri(ad).find(t => var_(t.a) && var_(t.b)); return `<li class="tamam">${denk(t ? `${hap(t.a)}<span class="arti">+</span>${hap(t.b)}` : SORU, hap(ad))}</li>`; }
  const t = enYakin(ad), ikisi = var_(t.a) && var_(t.b), gizli = ikisi && ne === "kisi" && !acilan.has(ad);
  const sol = gizli ? `${hap(t.a)}<span class="arti">+</span><button type="button" class="hap soru" data-ac="${ad}" aria-label="Eşini göster"><span>?</span></button>` : `${ifade(t.a, 1)}<span class="arti">+</span>${ifade(t.b, 1)}`;
  return `<li>${denk(sol, `<span class="hap gizem"><span>${ne === "sahne" ? "🎬" : "👤"}</span></span>`)}${ikisi && !gizli ? `<button type="button" class="kaynat" data-a="${t.a}" data-b="${t.b}">Kaynat</button>` : ""}</li>`;
}
function kitapCiz() {
  document.querySelectorAll("#kitap [data-sekme]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.sekme === sekme)));
  const g = $("kitap-ic");
  if (sekme === "eksik") {
    const l = eksikler();
    g.innerHTML = l.length ? `<p>Elindekilerle şu an ${l.length} yeni şey çıkar. Eşi görmek için soru işaretine bas.</p><ul>${l.map(t => acilan.has(t.c)
      ? `<li>${denk(`${hap(t.a)}<span class="arti">+</span>${hap(t.b)}`, SORU)}<button type="button" class="kaynat" data-a="${t.a}" data-b="${t.b}">Kaynat</button></li>`
      : `<li>${denk(`${hap(t.a)}<span class="arti">+</span><button type="button" class="hap soru" data-ac="${t.c}" aria-label="Eşini göster"><span>?</span></button>`, SORU)}</li>`).join("")}</ul>` : "<p>Eksik sayfa kalmadı. Kitabı kapatabilirsin.</p>";
  } else if (sekme === "yol") {
    const kalan = KITAP_ESIK - bulunanlar.length;
    if (kalan > 0) { g.innerHTML = `<p>Bu sayfalar yapışık. ${kalan} keşif daha yap, açılsın.</p>`; return; }
    const s = Object.keys(SAHNELER), say = l => `${l.filter(var_).length}/${l.length}`;
    g.innerHTML = `<h3>Sahneler <small>${say(s)}</small></h3><p>Bunlar birleşince perde açılıyor.</p><ul>${s.map(a => hedef(a, "sahne")).join("")}</ul>
      <h3>Tayfa <small>${say(TAYFA)}</small></h3><p>Kazanın dibinde tanıdık yüzler var.</p><ul>${TAYFA.map(a => hedef(a, "kisi")).join("")}</ul>`;
  } else {
    const q = sade($("kitap-ara")?.value || "");
    const l = TARIF_LISTE.filter(t => var_(t.a) && var_(t.b) && var_(t.c));
    if (!$("kitap-ara")) g.innerHTML = `<label for="kitap-ara">Tariflerde ara</label><input id="kitap-ara" type="text" autocomplete="off" placeholder="Mesela metal"><ul id="kitap-liste"></ul>`;
    const f = l.filter(t => [t.a, t.b, t.c].some(x => sade(x).includes(q)));
    $("kitap-liste").innerHTML = f.map(t => `<li>${denk(`${hap(t.a)}<span class="arti">+</span>${hap(t.b)}`, hap(t.c))}</li>`).join("") || `<li class="yok">${l.length ? "Böyle bir tarif bulmadın." : "Daha hiç tarif bulmadın."}</li>`;
  }
}
$("kitap-ac").addEventListener("click", () => { kitapCiz(); $("kitap").showModal(); });
$("kitap-kapat").addEventListener("click", () => $("kitap").close());
$("kitap").addEventListener("click", e => {
  if (e.target === $("kitap")) { $("kitap").close(); return; }
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.sekme) { sekme = b.dataset.sekme; $("kitap-ic").innerHTML = ""; kitapCiz(); $("kitap-ic").scrollTop = 0; }
  else if (b.dataset.ac) { const y = $("kitap-ic").scrollTop; acilan.add(b.dataset.ac); kitapCiz(); $("kitap-ic").scrollTop = y; }
  else if (b.dataset.a) { $("kitap").close(); birlestir(b.dataset.a, b.dataset.b); }
});
$("kitap").addEventListener("input", e => { if (e.target.id === "kitap-ara") kitapCiz(); });
