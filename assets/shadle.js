// Shadle: her gün havuzdan bir kayıt, sekiz hak. Sütunlar aşağıda.
const HAK = 8;
const harfSay = s => [...s.replace(/\(.*\)/, "")].filter(c => /\p{L}|\d/u.test(c)).length;
const SUTUNLAR = [
  { ad: "Tür", al: k => k.tur },
  { ad: "Kime bağlı", en: 1.1, al: k => k.kime, coklu: true },
  { ad: "Cinsiyet", al: k => k.cins },
  { ad: "Yer", en: 1.5, al: k => k.yer, coklu: true, yakin: (a, b) => a.some(x => b.some(y => (YAKA[x] && YAKA[x] === YAKA[y]) || (x === "Her yer" && y !== "İnternet") || (y === "Her yer" && x !== "İnternet"))) },
  { ad: "Harf", al: k => harfSay(k.ad), sayi: true, en: .75 },
  // Yıl sütunu, havuzdaki herkesin yılı yazılınca kendiliğinden açılır.
  ...(HAVUZ.every(k => k.yil) ? [{ ad: "Yıl", al: k => k.yil, sayi: true }] : [])
];

const sade = s => s.toLocaleLowerCase("tr").replace(/[çğıöşüâ'’()\s-]/g, c => ({ ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u", â: "a" }[c] ?? ""));
const gunNo = () => {
  const [y, a, g] = new Date().toLocaleDateString("en-CA", { timeZone: "Europe/Istanbul" }).split("-").map(Number);
  return Math.floor(Date.UTC(y, a - 1, g) / 864e5) - 20811;      // 25 Aralık 2026 = 1. gün
};
function gununki(gun) {     // havuz bitene kadar aynı cevap iki kere çıkmaz
  const n = HAVUZ.length, tur = Math.floor(gun / n), sira = HAVUZ.map((_, i) => i);
  let t = 1977 + tur * 7919;
  const r = () => { t = (t + 0x6d2b79f5) | 0; let x = Math.imul(t ^ (t >>> 15), 1 | t); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [sira[i], sira[j]] = [sira[j], sira[i]]; }
  return HAVUZ[sira[((gun % n) + n) % n]];
}

let oyun = null;
const depo = {
  oku() { try { return JSON.parse(localStorage.getItem("shadle")) || {}; } catch { return {}; } },
  yaz(v) { try { localStorage.setItem("shadle", JSON.stringify(v)); } catch {} }
};

function kiyasla(tahmin, cevap) {
  return SUTUNLAR.map(s => {
    const a = s.al(tahmin), b = s.al(cevap), yazi = a === undefined ? "?" : s.coklu ? a.join(", ") : String(a);
    if (a === undefined || b === undefined) return { yazi, hal: "belirsiz" };
    if (s.coklu) {
      const ortak = a.filter(x => b.includes(x)).length;
      return { yazi, hal: ortak === a.length && a.length === b.length ? "dogru" : ortak || s.yakin?.(a, b) ? "kismi" : "yanlis" };
    }
    if (a === b) return { yazi, hal: "dogru" };
    return { yazi: s.sayi ? `${yazi} ${b > a ? "↑" : "↓"}` : yazi, hal: "yanlis", sesli: s.sayi ? (b > a ? "daha fazla" : "daha az") : "" };
  });
}
const HAL = { dogru: "doğru", kismi: "kısmen doğru", yanlis: "yanlış", belirsiz: "bilinmiyor" };

function satirEkle(kayit, canli) {
  const li = document.createElement("li");
  li.innerHTML = `<b>${kayit.ad}</b><div class="kareler">${kiyasla(kayit, oyun.cevap).map((k, i) =>
    `<span class="${k.hal}${canli ? " acil" : ""}" style="animation-delay:${i * .16}s"><span class="gizli">${SUTUNLAR[i].ad}, ${HAL[k.hal]}${k.sesli ? ", " + k.sesli : ""}: </span>${k.yazi}</span>`).join("")}</div>`;
  $("tahminler").prepend(li);
}

function basla(gunluk) {
  const gun = gunNo();
  oyun = { gunluk, gun, cevap: gunluk ? gununki(gun) : HAVUZ[Math.floor(Math.random() * HAVUZ.length)], tahmin: [], bitti: false };
  $("gunluge").hidden = gunluk;
  $("tahminler").innerHTML = ""; $("sonuc").hidden = true; $("ara").value = ""; listele();
  $("shadle-mod").textContent = gunluk ? `${gun}. gün. Herkese aynı cevap.` : "Antrenman. Sayılmaz, istediğin kadar oyna.";
  if (gunluk) {
    const k = depo.oku();
    if (k.gun === gun) for (const ad of k.tahmin) { const x = HAVUZ.find(h => h.ad === ad); if (x) { oyun.tahmin.push(x); satirEkle(x, false); } }
  }
  durum();
}
function kutla() {
  const li = $("tahminler").firstElementChild; if (!li) return;
  li.classList.add("kazandi");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const k = li.getBoundingClientRect(), R = ["#23854c", "#f4c542", "#a3231d", "#f0e6c4", "#8ff0ae"], kap = document.createElement("div");
  kap.className = "konfeti"; document.body.append(kap);
  for (let i = 0; i < 54; i++) {
    const e = document.createElement("i"), a = Math.random() * Math.PI - Math.PI, h = 120 + Math.random() * 260, x = Math.cos(a) * h * 1.3, y = Math.sin(a) * h;
    e.style.cssText = `left:${k.left + k.width * (.1 + .8 * Math.random())}px;top:${k.top + k.height * .6}px;background:${R[i % 5]};width:${8 + i % 4 * 3}px;height:${8 + i % 3 * 4}px`;
    kap.append(e);
    e.animate([{ transform: "none", opacity: 1 }, { transform: `translate(${x * .7}px,${y}px) rotate(${x}deg)`, opacity: 1, offset: .4, easing: "ease-in" }, { transform: `translate(${x}px,${y + 420}px) rotate(${x * 3}deg)`, opacity: 0 }], { duration: 1500 + Math.random() * 700, easing: "cubic-bezier(.1,.7,.3,1)", fill: "forwards" });
  }
  setTimeout(() => kap.remove(), 2400);
}
function durum(canli) {
  const kazandi = oyun.tahmin.includes(oyun.cevap), kalan = HAK - oyun.tahmin.length;
  oyun.bitti = kazandi || kalan <= 0;
  $("kalan").textContent = oyun.bitti ? "" : `${kalan} hakkın kaldı.`;
  $("tahmin-form").hidden = oyun.bitti;
  $("basliklar").hidden = !oyun.tahmin.length;
  if (!oyun.bitti) return;
  // Kareler açılmayı bitirsin, sonra sonuç gelsin
  const bekle = canli && !matchMedia("(prefers-reduced-motion: reduce)").matches ? SUTUNLAR.length * 160 + 420 : 0, bu = oyun;
  const ac = () => { if (oyun !== bu) return; $("sonuc").hidden = false; $("sonuc").className = canli ? (kazandi ? "gel" : "bilemedi") : ""; if (canli) Ses.cal(kazandi ? "dogru" : "yanlis"); if (canli && kazandi) kutla(); };
  bekle ? setTimeout(ac, bekle) : ac();
  const m = MADDE.get(oyun.cevap.ad.replace(/ \(.*/, "")), TS = { Mekân: "🏠", Oyun: "🎮", Site: "🌐" };
  $("sonuc-resim").innerHTML = m ? simge(m.ad) : `<span class="emoji">${TS[oyun.cevap.tur] || "❓"}</span>`;
  $("sonuc-b").textContent = `Cevap: ${oyun.cevap.ad}`;
  $("sonuc-p").textContent = kazandi
    ? (oyun.tahmin.length === 1 ? "Tek tahminde bildin. Ahmet misin sen?" : oyun.tahmin.length <= 4 ? "Bildin. Dr. Shadoom bundan hoşlanmadı." : "Bildin ama mumlar eriyene kadar bekledik.")
    : "Bilemedin. Kaan'ın Dota'sı gibi oynadın.";
  $("paylas").hidden = !oyun.gunluk; $("paylas").textContent = "Sonucu kopyala";
  $("yarin").textContent = oyun.gunluk ? "Yeni cevap gece yarısı gelir." : "";
}
function tahminEt(kayit) {
  if (!kayit || oyun.bitti || oyun.tahmin.includes(kayit)) return;
  oyun.tahmin.push(kayit); satirEkle(kayit, true); Ses.cal("tik");
  if (oyun.gunluk) depo.yaz({ gun: oyun.gun, tahmin: oyun.tahmin.map(k => k.ad) });
  $("ara").value = ""; listele(); durum(true);
  if (!oyun.bitti) $("ara").focus({ preventScroll: true });
}

/* arama kutusu */
let secili = 0, bulunan = [];
function listele() {
  const q = sade($("ara").value.trim());
  bulunan = q ? HAVUZ.filter(k => !oyun.tahmin.includes(k) && sade(k.ad).includes(q))
    .sort((a, b) => sade(b.ad).startsWith(q) - sade(a.ad).startsWith(q)).slice(0, 7) : [];
  secili = 0;
  $("oneri").innerHTML = bulunan.map((k, i) => `<li role="option" id="on${i}" data-i="${i}" aria-selected="${!i}">${k.ad} <small>${k.tur}</small></li>`).join("")
    || (q ? `<li class="yok">Havuzda böyle bir şey yok.</li>` : "");
  $("oneri").hidden = !q;
  $("ara").setAttribute("aria-expanded", String(!!q));
  bulunan.length ? $("ara").setAttribute("aria-activedescendant", "on0") : $("ara").removeAttribute("aria-activedescendant");
}
$("ara").addEventListener("input", listele);
$("ara").addEventListener("keydown", e => {
  if (e.key !== "ArrowDown" && e.key !== "ArrowUp" || !bulunan.length) return;
  e.preventDefault();
  secili = (secili + (e.key === "ArrowDown" ? 1 : -1) + bulunan.length) % bulunan.length;
  [...$("oneri").children].forEach((l, i) => l.setAttribute("aria-selected", String(i === secili)));
  $("ara").setAttribute("aria-activedescendant", "on" + secili);
});
$("oneri").addEventListener("pointerdown", e => { const l = e.target.closest("[data-i]"); if (l) { e.preventDefault(); tahminEt(bulunan[l.dataset.i]); } });
$("tahmin-form").addEventListener("submit", e => { e.preventDefault(); tahminEt(bulunan[secili]); });

$("paylas").addEventListener("click", async () => {
  const K = { dogru: "🟩", kismi: "🟨", yanlis: "🟥", belirsiz: "⬜" };
  const metin = `Shadle ${oyun.gun}. gün ${oyun.tahmin.includes(oyun.cevap) ? oyun.tahmin.length : "X"}/${HAK}\n` +
    oyun.tahmin.map(t => kiyasla(t, oyun.cevap).map(k => K[k.hal]).join("")).join("\n") + "\nshadolab.github.io";
  try { await navigator.clipboard.writeText(metin); $("paylas").textContent = "Kopyalandı"; }
  catch { $("sonuc-metin").textContent = metin; $("sonuc-metin").hidden = false; }
});
$("antrenman").addEventListener("click", () => { $("sonuc-metin").hidden = true; basla(false); $("ara").focus({ preventScroll: true }); });
$("gunluge").addEventListener("click", () => { $("sonuc-metin").hidden = true; basla(true); });
$("basliklar").innerHTML = SUTUNLAR.map(s => `<span>${s.ad}</span>`).join("");
document.documentElement.style.setProperty("--kolon", SUTUNLAR.map(s => `minmax(0,${s.en || 1}fr)`).join(" "));
