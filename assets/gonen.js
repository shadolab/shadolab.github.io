// Destroy Gönen: Dr. Shadoom tayfayı sapanla Gönen'e fırlatır. Fizik: matter-js (MIT).
const ATICI = {
  Aykut: { r: 33, yog: .0062, guc: "Duvar olur", nasil: "Ağırdır. Havadayken dokun, tuğla duvara dönüşüp olduğu yere iner." },
  Ömer: { r: 23, yog: .0032, guc: "Servis atar", nasil: "Havadayken dokun, dümdüz ve çok hızlı gider." },
  Can: { r: 23, yog: .003, seker: .92, guc: "Topa koşar", nasil: "Seker durur. Havadayken dokun, en yakın bloğa saldırır." },
  Ahmet: { r: 23, yog: .003, guc: "Gaz bırakır", nasil: "Havadayken dokun, ne varsa savurur." },
  Salih: { r: 23, yog: .003, guc: "Yıldırım", nasil: "Havadayken dokun, tam altına yıldırım düşer." },
  Sinan: { r: 23, yog: .003, guc: "Diss atar", nasil: "Havadayken dokun, ses dalgası etrafı parçalar." },
  Kaan: { r: 23, yog: .0036, guc: "Iskalar", nasil: "Nereye nişan alırsan al başka yere gider. Vurursa üç kat vurur." }
};
const MALZEME = {
  ahsap: { hp: 24, yog: .0011, renk: "#c98a4a", ses: "kir" }, tugla: { hp: 52, yog: .0018, renk: "#c2622d", ses: "kir" }, tas: { hp: 84, yog: .0026, renk: "#9aa9a2", ses: "kir" },
  cam: { hp: 7, yog: .0008, renk: "#9fd0d8", ses: "cam" }, kiremit: { hp: 20, yog: .0011, renk: "#a3231d", ses: "kir" }, tup: { hp: 9, yog: .0014, renk: "#2c6bed", ses: "patla", patlar: 1 },
  cuval: { hp: 18, yog: .0013, renk: "#e4d3a8", ses: "kir" }, sari: { hp: 17, yog: .0011, renk: "#ffcf33", ses: "kir" }, lacivert: { hp: 17, yog: .0011, renk: "#1b1f5e", ses: "kir" }
};
// [malzeme, x, yerden yükseklik, en, boy, resim]
const kule = (m, x, n, boy = 34) => Array.from({ length: n }, (_, i) => [typeof m === "string" ? m : m[i % m.length], x, i * boy, boy, boy]);
const BOLUMLER = [
  { ad: "Hoş geldiniz tabelası", laf: "Nezaketle başlayalım.", kim: ["Can", "Salih", "Sinan"], blok: [
    ["ahsap", 640, 0, 20, 140], ["ahsap", 800, 0, 20, 140], ["ahsap", 620, 140, 220, 62, "tabela"],
    ["tugla", 920, 0, 26, 86], ["tugla", 1034, 0, 26, 86], ["cam", 950, 0, 80, 58, "pencere"], ["kiremit", 906, 86, 168, 24], ["kiremit", 944, 110, 92, 22]] },
  { ad: "Kaldığımız ev", laf: "Depozito yanmıştır.", kim: ["Aykut", "Ömer", "Kaan", "Sinan"], blok: [
    ["tugla", 650, 0, 26, 100], ["tugla", 777, 0, 26, 100], ["tugla", 904, 0, 26, 100], ["cam", 682, 0, 88, 66, "pencere"], ["cam", 809, 0, 88, 66, "kapi"], ["ahsap", 638, 100, 304, 18],
    ["tugla", 676, 118, 26, 88], ["tugla", 878, 118, 26, 88], ["cam", 722, 118, 58, 56, "pencere"], ["cam", 798, 118, 58, 56, "pencere"], ["kiremit", 652, 206, 276, 24], ["kiremit", 694, 230, 192, 24], ["kiremit", 738, 254, 104, 24]] },
  { ad: "Mangal ve kameriye", laf: "Mangalı ben yakarım, siz izlersiniz.", kim: ["Ahmet", "Can", "Ömer"], blok: [
    ["ahsap", 620, 0, 18, 136], ["ahsap", 834, 0, 18, 136], ["kiremit", 596, 136, 280, 22], ["kiremit", 650, 158, 172, 22], ["kiremit", 698, 180, 76, 20],
    ["ahsap", 678, 0, 16, 50], ["ahsap", 778, 0, 16, 50], ["ahsap", 662, 50, 148, 14], ["tup", 722, 64, 28, 44, "tup"],
    ["tas", 930, 0, 104, 48, "mangal"], ["tup", 940, 48, 28, 44, "tup"], ["tup", 994, 48, 28, 44, "tup"], ["tugla", 1080, 0, 26, 120], ["tugla", 1112, 0, 26, 120], ["ahsap", 1070, 120, 78, 16]] },
  { ad: "Pota ve havuz", laf: "Pota için toplanan para da burada battı.", kim: ["Can", "Aykut", "Salih", "Kaan"], blok: [
    ["tas", 630, 0, 100, 30], ["ahsap", 669, 30, 22, 110], ["ahsap", 669, 140, 22, 80], ["ahsap", 626, 220, 108, 76, "pota"],
    ["tugla", 800, 0, 26, 84], ["tugla", 1096, 0, 26, 84], ["cam", 828, 0, 130, 60, "su"], ["cam", 964, 0, 130, 60, "su"], ["ahsap", 786, 84, 60, 14], ["ahsap", 1078, 84, 60, 14],
    ["ahsap", 886, 60, 14, 92], ["kiremit", 838, 152, 110, 16], ["ahsap", 1022, 60, 14, 92], ["kiremit", 974, 152, 110, 16]] },
  { ad: "Pirinç siloları", laf: "Baldo gitti, pilav kaldı.", kim: ["Ahmet", "Salih", "Ömer", "Aykut"], blok: [
    ...[640, 900].flatMap(x => [["tas", x, 0, 24, 116], ["tas", x + 142, 0, 24, 116], ["ahsap", x - 8, 116, 182, 16], ["tugla", x, 132, 24, 84], ["tugla", x + 142, 132, 24, 84], ["kiremit", x - 12, 216, 190, 24], ["kiremit", x + 30, 240, 106, 24],
      ...[0, 1, 2].flatMap(k => [["cuval", x + 30, k * 34, 50, 34, "cuval"], ["cuval", x + 86, k * 34, 50, 34, "cuval"]]), ["cuval", x + 58, 132, 50, 34, "cuval"]])] },
  { ad: "Salih'in Gönen'i", laf: "Üç boyutlusu kasıyordu, biz iki boyutta hallettik.", kim: ["Ömer", "Can", "Ahmet", "Kaan", "Aykut", "Sinan"], blok: [
    ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].flatMap(i => kule(i % 3 === 1 ? ["lacivert", "sari", "sari"] : ["sari", "sari", "lacivert"], 620 + i * 38, [3, 6, 6, 3, 2, 5, 7, 5, 2, 3, 6, 6, 3][i])),
    ["ahsap", 640, 204, 74, 14], ["ahsap", 984, 204, 90, 14]] }
];

const Gonen = (() => {
  const { Engine, Bodies, Body, Composite, Events, Sleeping } = Matter;
  const W = 1200, H = 640, YER = 566, SX = 168, SY = 408, CEK = 128, KUVVET = .158, YC = .2778;
  const tv = $("gonen-tuval"), c = tv.getContext("2d"), M = "#101a19";
  const sakin = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let e, bloklar = [], bolum = 0, sira = 0, uc = null, hal = "bos", cek = null, parca = [], efekt = [], yazi = [], sars = 0, sure = 0, kare = 0, son = 0, birik = 0, olcek = 1, hasarAcik = false, dalga = 0;
  let ilerleme = {}; try { ilerleme = JSON.parse(localStorage.getItem("destroy-gonen")) || {}; } catch {}

  const kafa = {};
  for (const a of Object.keys(ATICI)) { const i = new Image(); i.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="4 2 92 92" width="184" height="184">${KAFA[a]}</svg>`); kafa[a] = i; }

  function kur(n) {
    bolum = n; sira = 0; uc = null; hal = "nisan"; cek = null; parca = []; efekt = []; yazi = []; sars = 0; hasarAcik = false; sure = 0;
    e = Engine.create({ enableSleeping: true, positionIterations: 10, velocityIterations: 8 });
    const yer = (x, y, w, h) => Bodies.rectangle(x, y, w, h, { isStatic: true, friction: .9, label: "yer" });
    Composite.add(e.world, [yer(W / 2, YER + 60, W * 3, 120), yer(W + 420, 200, 60, 1400), yer(-160, 200, 60, 1400)]);
    bloklar = BOLUMLER[n].blok.map(([m, x, b, w, h, resim]) => {
      const z = MALZEME[m], g = Bodies.rectangle(x + w / 2, YER - b - h / 2, w, h, { density: z.yog, friction: .75, frictionStatic: 1.1, restitution: .04, slop: .04, label: "blok" });
      g.blok = { m, w, h, hp: z.hp, top: z.hp, resim, x0: g.position.x, y0: g.position.y, pay: w * h }; return g;
    });
    Composite.add(e.world, bloklar);
    Events.on(e, "collisionStart", carpis);
    for (let i = 0; i < 90; i++) Engine.update(e, 1000 / 60);           // yerine otursun
    for (const b of bloklar) { b.blok.x0 = b.position.x; b.blok.y0 = b.position.y; }
    arayuz();
  }
  function carpis(ev) {
    if (!hasarAcik) return;
    for (const { bodyA: a, bodyB: b, collision: k } of ev.pairs) {
      const v = Math.abs((a.velocity.x - b.velocity.x) * k.normal.x + (a.velocity.y - b.velocity.y) * k.normal.y);
      const m = 1 / ((a.isStatic ? 0 : 1 / a.mass) + (b.isStatic ? 0 : 1 / b.mass)), g = v * m;
      if (g < 3) continue;
      const vuran = a === uc?.g || b === uc?.g;
      if (vuran && g > 8) { Ses.cal("carp"); uc.degdi = true; if (uc.ad === "Kaan" && !uc.sasirdi && (a.blok || b.blok)) { uc.sasirdi = true; yaz("Kaan vurdu?!", uc.g.position); } }
      for (const x of [a, b]) if (x.blok) vur(x, Math.max(0, g - 3.5) * (vuran ? (uc.ad === "Kaan" ? 5.4 : 2.5) : 1.35));
    }
  }
  function vur(g, h) {
    const b = g.blok; if (!b || b.hp <= 0 || h <= 0) return;
    Sleeping.set(g, false); b.hp -= h;
    if (b.hp > 0) return;
    b.kirik = true; Composite.remove(e.world, g); Ses.cal(MALZEME[b.m].ses);
    for (const o of bloklar) if (!o.blok.kirik) Sleeping.set(o, false);      // altı boşalan havada kalmasın
    const renk = b.resim === "su" ? "#3f9fc4" : MALZEME[b.m].renk, n = Math.min(16, 4 + b.w * b.h / 420);
    for (let i = 0; i < n; i++) parca.push({ x: g.position.x + (Math.random() - .5) * b.w, y: g.position.y + (Math.random() - .5) * b.h, vx: g.velocity.x * .5 + (Math.random() - .5) * 7, vy: g.velocity.y * .4 - Math.random() * 6, a: Math.random() * 6, va: (Math.random() - .5) * .4, r: 4 + Math.random() * 8, omur: 1, renk });
    if (MALZEME[b.m].patlar) setTimeoutAdim(() => patlat(g.position, 150, 95, 15, "#f4c542"), 3);
  }
  const bekleyen = []; const setTimeoutAdim = (f, n) => bekleyen.push([f, n]);
  function patlat(p, R, hasar, itis, renk) {
    p = { x: p.x, y: p.y }; efekt.push({ tur: "halka", x: p.x, y: p.y, R, t: 0, renk }); sars = Math.max(sars, renk === "#f4c542" ? 16 : 9);
    if (renk === "#f4c542") Ses.cal("patla");
    for (const g of bloklar) {
      if (g.blok.kirik) continue;
      const dx = g.position.x - p.x, dy = g.position.y - p.y, u = Math.max(1, Math.hypot(dx, dy) - Math.min(g.blok.w, g.blok.h) / 2);
      if (u > R) continue;
      const o = 1 - u / R; Sleeping.set(g, false);
      Body.setVelocity(g, { x: g.velocity.x + dx / Math.hypot(dx, dy || 1) * itis * o, y: g.velocity.y + dy / Math.hypot(dx, dy || 1) * itis * o - itis * .3 * o });
      vur(g, hasar * o);
    }
  }
  const yaz = (s, p) => yazi.push({ s, x: Math.max(130, Math.min(W - 130, p.x)), y: Math.max(60, p.y - 40), t: 0 });

  const GUC = {
    Aykut(u) { const p = u.g.position, v = u.g.velocity; Composite.remove(e.world, u.g); u.g = Bodies.rectangle(p.x, p.y, 66, 120, { density: .0075, friction: .9, label: "ucan" }); u.duvar = true; Composite.add(e.world, u.g); Body.setVelocity(u.g, { x: v.x * .45, y: Math.max(v.y, 0) + 13 }); yaz("Geçiş yok", p); Ses.cal("carp"); },
    Ömer(u) { Body.setVelocity(u.g, { x: 31, y: Math.max(-1, Math.min(5, u.g.velocity.y * .25)) }); u.yercekimsiz = 26; yaz("As!", u.g.position); Ses.cal("firlat"); },
    Can(u) {
      const p = u.g.position, y = bloklar.filter(b => !b.blok.kirik).sort((a, b) => Math.hypot(a.position.x - p.x, a.position.y - p.y) - Math.hypot(b.position.x - p.x, b.position.y - p.y))[0]; if (!y) return;
      const dx = y.position.x - p.x, dy = y.position.y - p.y, m = Math.hypot(dx, dy) || 1; Body.setVelocity(u.g, { x: dx / m * 27, y: dy / m * 27 }); u.yercekimsiz = 14; yaz("Top!", p); Ses.cal("firlat");
    },
    Ahmet(u) { patlat(u.g.position, 210, 26, 19, "#8fd14f"); for (let i = 0; i < 9; i++) efekt.push({ tur: "gaz", x: u.g.position.x + (Math.random() - .5) * 120, y: u.g.position.y + (Math.random() - .5) * 90, R: 30 + Math.random() * 34, t: -Math.random() * .2 }); yaz("Lag bu, lag", u.g.position); Ses.cal("gaz"); },
    Salih(u) {
      const x = u.g.position.x; efekt.push({ tur: "simsek", x, t: 0, yol: Array.from({ length: 9 }, () => (Math.random() - .5) * 46) }); sars = 14; Ses.cal("simsek"); yaz("Zeus aura", u.g.position);
      for (const g of bloklar) if (!g.blok.kirik && g.bounds.min.x < x + 34 && g.bounds.max.x > x - 34) { vur(g, 88); if (!g.blok.kirik) Body.setVelocity(g, { x: (g.position.x - x) * .12, y: 3 }); }
    },
    Sinan(u) { patlat(u.g.position, 185, 74, 10, "#f0e6c4"); yaz("Bence haklıyım", u.g.position); Ses.cal("diss"); },
    Kaan(u) { Body.setVelocity(u.g, { x: (Math.random() - .3) * 30, y: -8 - Math.random() * 14 }); yaz("Yanlış tuş", u.g.position); Ses.cal("olmadi"); }
  };

  const simdiki = () => BOLUMLER[bolum].kim[sira];
  function firlat(dx, dy) {
    const ad = simdiki(), z = ATICI[ad];
    if (ad === "Kaan") { const s = (Math.random() < .5 ? -1 : 1) * (.16 + Math.random() * .26), x = dx * Math.cos(s) - dy * Math.sin(s), y = dx * Math.sin(s) + dy * Math.cos(s); dx = x; dy = y; }
    const g = Bodies.circle(SX, SY, z.r, { density: z.yog, friction: .5, frictionAir: 0, restitution: z.seker || .25, label: "ucan" });
    Composite.add(e.world, g); Body.setVelocity(g, { x: dx * KUVVET, y: dy * KUVVET }); Body.setAngularVelocity(g, .08);
    uc = { ad, g, t: 0, guc: false }; hal = "ucus"; hasarAcik = true; sure = 0; Ses.cal("firlat"); arayuz();
  }
  function guc() { if (hal !== "ucus" || !uc || uc.guc || uc.degdi && !["Ahmet", "Sinan", "Salih", "Can"].includes(uc.ad)) return; uc.guc = true; GUC[uc.ad](uc); arayuz(); }
  function yikim() {
    let t = 0, y = 0;
    for (const g of bloklar) { const b = g.blok; t += b.pay; y += b.pay * (b.kirik ? 1 : Math.hypot(g.position.x - b.x0, g.position.y - b.y0) > 46 ? .65 : 0); }
    return Math.min(100, Math.round(y / t * 100));
  }
  function adim() {
    if (uc) { uc.t++; if (uc.yercekimsiz > 0) { uc.yercekimsiz--; Body.setVelocity(uc.g, { x: uc.g.velocity.x, y: uc.g.velocity.y - YC }); } }
    Engine.update(e, 1000 / 60);
    for (let i = bekleyen.length - 1; i >= 0; i--) if (--bekleyen[i][1] <= 0) { const f = bekleyen[i][0]; bekleyen.splice(i, 1); f(); }
    if (hal !== "ucus") return;
    sure++;
    const p = uc.g.position, dis = p.x > W + 120 || p.x < -90, yavas = uc.g.speed < .55 && uc.t > 50;
    const duruldu = bloklar.every(b => b.blok.kirik || b.isSleeping || b.speed < .5);
    if ((sure > 100 && (dis || yavas) && duruldu) || sure > 520) sonraki();
  }
  function sonraki() {
    if (uc) { efekt.push({ tur: "puf", x: uc.g.position.x, y: uc.g.position.y, t: 0, R: 40 }); Composite.remove(e.world, uc.g); uc = null; }
    sira++; hasarAcik = true;
    if (yikim() >= 97 || sira >= BOLUMLER[bolum].kim.length) bitir(); else { hal = "nisan"; arayuz(); }
  }
  const yildiz = y => y >= 90 ? 3 : y >= 70 ? 2 : y >= 45 ? 1 : 0;
  function bitir() {
    hal = "bitti"; const y = yikim(), s = yildiz(y), eski = ilerleme[bolum] || 0;
    if (y > eski) { ilerleme[bolum] = y; try { localStorage.setItem("destroy-gonen", JSON.stringify(ilerleme)); } catch {} }
    $("gonen-sonuc").hidden = false;
    $("gonen-sonuc-b").textContent = s ? `Yıkım %${y}` : `Yıkım %${y}. Yetmedi.`;
    $("gonen-sonuc-p").textContent = s === 3 ? "Taş üstünde taş kalmadı. Hüküm benim." : s ? BOLUMLER[bolum].laf : "Gönen hâlâ ayakta. En az yüzde 45 lazım.";
    $("gonen-yildiz").innerHTML = [1, 2, 3].map(i => `<svg viewBox="0 0 40 40" class="${i <= s ? "dolu" : ""}"><path d="M20 3L25 15L38 16L28 24L31 37L20 30L9 37L12 24L2 16L15 15Z"/></svg>`).join("");
    const sonBolum = bolum === BOLUMLER.length - 1; $("gonen-ileri").hidden = !s; $("gonen-ileri").textContent = sonBolum ? "Finali izle" : "Sıradaki yıkım";
    Ses.cal(s ? "dogru" : "yanlis"); arayuz();
  }

  /* ---- çizim ---- */
  const cizgi = (w = 4) => { c.lineWidth = w; c.strokeStyle = M; c.lineJoin = c.lineCap = "round"; };
  function arka() {
    c.fillStyle = "#e8895a"; c.fillRect(-50, -50, W + 100, H + 100); c.fillStyle = "#c2522d"; c.fillRect(-50, -50, W + 100, 250); c.fillStyle = "#a3231d"; c.fillRect(-50, -50, W + 100, 140);
    cizgi(5); c.fillStyle = "#f4c542"; c.beginPath(); c.arc(930, 210, 66, 0, 7); c.fill(); c.stroke();
    c.fillStyle = "#8a3f2a"; c.beginPath(); c.moveTo(-50, 430); c.quadraticCurveTo(180, 300, 400, 400); c.quadraticCurveTo(620, 290, 860, 390); c.quadraticCurveTo(1040, 310, W + 50, 400); c.lineTo(W + 50, 600); c.lineTo(-50, 600); c.fill(); c.stroke();
    c.fillStyle = "#23854c"; c.fillRect(-60, YER, W + 120, 120); cizgi(6); c.beginPath(); c.moveTo(-60, YER); c.lineTo(W + 60, YER); c.stroke();
    c.strokeStyle = "#2f9e5b"; c.lineWidth = 7; for (let i = 0; i < 26; i++) { const x = i * 50 + (i % 3) * 9; c.beginPath(); c.moveTo(x, YER + 24 + (i % 2) * 22); c.lineTo(x + 22, YER + 24 + (i % 2) * 22); c.stroke(); }
    c.fillStyle = "#33443f"; cizgi(5); c.beginPath(); c.moveTo(-60, YER); c.lineTo(-60, 478); c.lineTo(214, 478); c.lineTo(252, YER); c.closePath(); c.fill(); c.stroke();
  }
  function blokCiz(g) {
    const b = g.blok, w = b.w, h = b.h, z = MALZEME[b.m]; c.save(); c.translate(g.position.x, g.position.y); c.rotate(g.angle);
    c.fillStyle = z.renk; c.fillRect(-w / 2, -h / 2, w, h); c.strokeStyle = M; c.lineJoin = "round"; c.lineWidth = 2; c.beginPath();
    if (b.m === "tugla") { for (let y = -h / 2 + 14, i = 0; y < h / 2 - 3; y += 14, i++) { c.moveTo(-w / 2, y); c.lineTo(w / 2, y); if (w > 20) { const x = i % 2 ? -w / 6 : w / 6; c.moveTo(x, y); c.lineTo(x, y - 14); } } }
    if (b.m === "ahsap" && !b.resim) { if (w > h) { c.moveTo(-w / 2 + 6, 0); c.lineTo(w / 2 - 10, 0); } else { c.moveTo(0, -h / 2 + 6); c.lineTo(0, h / 2 - 10); } }
    if (b.m === "kiremit") for (let x = -w / 2 + 14; x < w / 2 - 4; x += 16) { c.moveTo(x, -h / 2); c.lineTo(x, h / 2); }
    c.stroke();
    if (b.resim === "tabela") { c.fillStyle = "#1d4ed8"; c.fillRect(-w / 2, -h / 2, w, h); c.strokeStyle = "#fff"; c.lineWidth = 4; c.strokeRect(-w / 2 + 7, -h / 2 + 7, w - 14, h - 14); c.fillStyle = "#fff"; c.font = "800 38px Gotisch,serif"; c.textAlign = "center"; c.fillText("Gönen", 0, 13); }
    if (b.resim === "pencere") { c.strokeStyle = M; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -h / 2); c.lineTo(0, h / 2); c.moveTo(-w / 2, 0); c.lineTo(w / 2, 0); c.stroke(); c.fillStyle = "#f4c542"; c.fillRect(-w / 2 + 5, -h / 2 + 5, w / 2 - 9, h / 2 - 9); }
    if (b.resim === "kapi") { c.fillStyle = "#5a4632"; c.fillRect(-w / 4, -h / 2 + 6, w / 2, h - 6); c.strokeRect(-w / 4, -h / 2 + 6, w / 2, h - 6); c.fillStyle = "#f4c542"; c.beginPath(); c.arc(w / 8, 4, 4, 0, 7); c.fill(); }
    if (b.resim === "su") { c.fillStyle = "#3f9fc4"; c.fillRect(-w / 2, -h / 2, w, h); c.strokeStyle = "#dff2f5"; c.lineWidth = 4; c.beginPath(); for (let x = -w / 2 + 10; x < w / 2 - 20; x += 26) { c.moveTo(x, -h / 2 + 14); c.quadraticCurveTo(x + 7, -h / 2 + 7, x + 14, -h / 2 + 14); } c.stroke(); }
    if (b.resim === "pota") { c.fillStyle = "#f0e6c4"; c.fillRect(-w / 2, -h / 2, w, h); c.strokeStyle = "#a3231d"; c.lineWidth = 5; c.strokeRect(-22, -14, 44, 32); c.beginPath(); c.moveTo(-26, 26); c.lineTo(26, 26); c.stroke(); }
    if (b.resim === "tup") { c.fillStyle = "#f0e6c4"; c.fillRect(-w / 2, -5, w, 12); c.fillStyle = M; c.fillRect(-6, -h / 2 - 7, 12, 8); }
    if (b.resim === "mangal") { c.fillStyle = "#22302e"; c.fillRect(-w / 2, -h / 2, w, h); c.fillStyle = "#ff6a2b"; for (let i = 0; i < 4; i++) c.fillRect(-w / 2 + 10 + i * 23, -h / 2 + 8, 14, 9); }
    if (b.resim === "cuval") { c.fillStyle = M; c.font = "600 15px Grenze,serif"; c.textAlign = "center"; c.fillText("baldo", 0, 5); }
    const kal = b.hp / b.top; if (kal < .72) { c.strokeStyle = M; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-w * .32, -h * .4); c.lineTo(-w * .05, -h * .06); c.lineTo(-w * .2, h * .2); if (kal < .4) { c.moveTo(w * .36, h * .4); c.lineTo(w * .08, h * .08); c.lineTo(w * .28, -h * .28); } c.stroke(); }
    cizgi(4); c.strokeRect(-w / 2, -h / 2, w, h); c.restore();
  }
  function kafaCiz(ad, x, y, r, a = 0) {
    c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.arc(0, 0, r, 0, 7); c.fillStyle = { Sinan: "#8da39a", Can: "#d6b26a", Salih: "#f4dc6a", Ömer: "#f6a3c8", Aykut: "#e5766a", Kaan: "#c9c0b0", Ahmet: "#b5e08a" }[ad]; c.fill(); c.save(); c.clip();
    if (kafa[ad].complete) c.drawImage(kafa[ad], -r * 1.12, -r * 1.12, r * 2.24, r * 2.24); c.restore(); cizgi(4); c.stroke(); c.restore();
  }
  const kol = () => { const p = cek ? { x: SX + cek.x, y: SY + cek.y } : { x: SX, y: SY + (hal === "nisan" ? 0 : 6) }; return p; };
  function ciz() {
    const k = olcek; c.setTransform(k, 0, 0, k, 0, 0); if (sars > .4 && !sakin) c.translate((Math.random() - .5) * sars, (Math.random() - .5) * sars); sars *= .88;
    arka();
    const p = kol();
    // Shadoom ve sapan
    if (simdiki() !== "Sinan" || hal !== "nisan") { c.fillStyle = M; c.beginPath(); c.moveTo(38, 480); c.quadraticCurveTo(44, 400, 74, 392); c.quadraticCurveTo(106, 400, 112, 480); c.fill(); kafaCiz("Sinan", 75, 372, 32, Math.sin(performance.now() / 500) * .06); }
    cizgi(16); c.beginPath(); c.moveTo(SX, 480); c.lineTo(SX, 440); c.moveTo(SX, 442); c.lineTo(SX - 24, SY - 8); c.moveTo(SX, 442); c.lineTo(SX + 24, SY - 8); c.stroke(); c.strokeStyle = "#8d5c3e"; c.lineWidth = 9; c.stroke();
    c.strokeStyle = "#6d1512"; c.lineWidth = 7; if (hal === "nisan") { c.beginPath(); c.moveTo(SX + 24, SY - 8); c.lineTo(p.x, p.y); c.stroke(); kafaCiz(simdiki(), p.x, p.y, ATICI[simdiki()].r); c.strokeStyle = "#a3231d"; c.lineWidth = 7; c.beginPath(); c.moveTo(p.x, p.y + 8); c.lineTo(SX - 24, SY - 8); c.stroke(); } else { c.beginPath(); c.moveTo(SX - 24, SY - 8); c.quadraticCurveTo(SX, SY + 12, SX + 24, SY - 8); c.stroke(); }
    if (cek && Math.hypot(cek.x, cek.y) > 14) { let x = SX, y = SY, vx = -cek.x * KUVVET, vy = -cek.y * KUVVET; for (let i = 0; i < 66; i++) { vy += YC; x += vx; y += vy; if (y > YER) break; if (i % 4 === 3) { c.fillStyle = simdiki() === "Kaan" ? `rgba(240,230,196,${Math.random()})` : "#f0e6c4"; c.strokeStyle = M; c.lineWidth = 2.5; c.beginPath(); c.arc(x, y, Math.max(3, 8 - i * .08), 0, 7); c.fill(); c.stroke(); } } }
    for (const g of bloklar) if (!g.blok.kirik) blokCiz(g);
    if (uc) { const g = uc.g; if (uc.duvar) { c.save(); c.translate(g.position.x, g.position.y); c.rotate(g.angle); c.fillStyle = "#c2622d"; c.fillRect(-33, -60, 66, 120); c.strokeStyle = M; c.lineWidth = 2.5; c.beginPath(); for (let i = 1; i < 6; i++) { c.moveTo(-33, -60 + i * 20); c.lineTo(33, -60 + i * 20); c.moveTo(i % 2 ? -10 : 12, -60 + i * 20); c.lineTo(i % 2 ? -10 : 12, -80 + i * 20); } c.stroke(); cizgi(5); c.strokeRect(-33, -60, 66, 120); c.restore(); kafaCiz("Aykut", g.position.x, g.position.y - 26, 27, g.angle); } else kafaCiz(uc.ad, g.position.x, g.position.y, ATICI[uc.ad].r, g.angle); }
    for (const q of parca) { c.save(); c.translate(q.x, q.y); c.rotate(q.a); c.globalAlpha = Math.min(1, q.omur * 2); c.fillStyle = q.renk; c.fillRect(-q.r, -q.r * .6, q.r * 2, q.r * 1.2); c.strokeStyle = M; c.lineWidth = 2; c.strokeRect(-q.r, -q.r * .6, q.r * 2, q.r * 1.2); c.restore(); }
    for (const f of efekt) if (f.t >= 0) {
      const a = Math.max(0, 1 - f.t); c.globalAlpha = a;
      if (f.tur === "halka") { c.strokeStyle = f.renk; for (const d of [0, .16, .32]) if (f.t > d) { c.lineWidth = 13 * a; c.beginPath(); c.arc(f.x, f.y, f.R * Math.min(1, (f.t - d) * 1.7), 0, 7); c.stroke(); } if (f.renk === "#f4c542" && f.t < .3) { c.fillStyle = "#f0e6c4"; c.beginPath(); c.arc(f.x, f.y, f.R * .6, 0, 7); c.fill(); } }
      if (f.tur === "gaz") { c.fillStyle = "#8fd14f"; c.strokeStyle = M; c.lineWidth = 3; c.beginPath(); c.arc(f.x, f.y - f.t * 40, f.R * (.5 + f.t), 0, 7); c.fill(); c.stroke(); }
      if (f.tur === "puf") { c.fillStyle = "#9fc4b2"; for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(f.x + Math.cos(i) * f.t * 44, f.y + Math.sin(i * 2) * f.t * 34, 16 * a + 3, 0, 7); c.fill(); } }
      if (f.tur === "simsek") { for (const [w, r] of [[20, M], [12, "#f4c542"], [5, "#fff"]]) { c.strokeStyle = r; c.lineWidth = w * a; c.beginPath(); c.moveTo(f.x, -20); f.yol.forEach((d, i) => c.lineTo(f.x + d, (i + 1) * (YER + 20) / 9.500)); c.lineTo(f.x, YER); c.stroke(); } }
      c.globalAlpha = 1;
    }
    c.textAlign = "center"; for (const y of yazi) { c.globalAlpha = Math.max(0, 1 - Math.max(0, y.t - .6) * 2.5); c.font = "900 46px Gotisch,serif"; c.lineWidth = 9; c.strokeStyle = M; c.lineJoin = "round"; c.strokeText(y.s, y.x, y.y - y.t * 34); c.fillStyle = "#f0e6c4"; c.fillText(y.s, y.x, y.y - y.t * 34); c.globalAlpha = 1; }
  }
  function dongu(t) {
    const dt = Math.min(.05, (t - son) / 1000 || .016); son = t; birik += dt;
    let n = 0; while (birik >= 1 / 60 && n++ < 3) { birik -= 1 / 60; adim(); } if (n > 3) birik = 0;
    for (const q of parca) { q.vy += .32; q.x += q.vx; q.y += q.vy; q.a += q.va; if (q.y > YER - 4) { q.y = YER - 4; q.vy *= -.3; q.vx *= .7; } q.omur -= dt * .8; } parca = parca.filter(q => q.omur > 0).slice(-260);
    for (const f of efekt) f.t += dt * (f.tur === "gaz" ? .9 : 1.7); efekt = efekt.filter(f => f.t < 1);
    for (const y of yazi) y.t += dt; yazi = yazi.filter(y => y.t < 1);
    ciz(); const y = yikim(); if (y !== dalga) { dalga = y; $("gonen-yuzde").textContent = `Yıkım %${y}`; $("gonen-cubuk").style.width = y + "%"; }
    kare = $("gonen").hidden ? 0 : requestAnimationFrame(dongu);
  }
  function boyut() { const w = tv.parentElement.clientWidth, d = Math.min(2, devicePixelRatio || 1); tv.width = w * d; tv.height = w * d * H / W; olcek = w * d / W; }

  /* ---- arayüz ---- */
  function arayuz() {
    const B = BOLUMLER[bolum];
    $("gonen-ad").textContent = `${bolum + 1}. ${B.ad}`;
    $("gonen-bolumler").innerHTML = BOLUMLER.map((b, i) => { const acik = i === 0 || yildiz(ilerleme[i - 1] || 0) > 0, s = yildiz(ilerleme[i] || 0); return `<button type="button" data-b="${i}" aria-pressed="${i === bolum}"${acik ? "" : " disabled"} aria-label="${i + 1}. bölüm: ${b.ad}${acik ? `, ${s} yıldız` : ", kilitli"}">${i + 1}<small>${acik ? "★".repeat(s) || "·" : "kilitli"}</small></button>`; }).join("");
    $("gonen-sira").innerHTML = B.kim.map((a, i) => `<li class="${i < sira ? "gitti" : i === sira && hal !== "bitti" ? "simdi" : ""}">${kafaSvg(a)}<span>${a}</span></li>`).join("");
    const ad = hal === "ucus" ? uc?.ad : simdiki();
    $("gonen-ipucu").innerHTML = ad && hal !== "bitti" ? `<b>${ad}: ${ATICI[ad].guc}.</b> ${hal === "nisan" && !sira && !bolum ? "Kafadan tutup geri çek, bırak. " : ""}${ATICI[ad].nasil}` : "";
    if (hal !== "bitti") $("gonen-sonuc").hidden = true;
  }
  const yer = ev => { const k = tv.getBoundingClientRect(); return { x: (ev.clientX - k.left) / k.width * W, y: (ev.clientY - k.top) / k.height * H }; };
  let tutan = null, gerildi = 0;
  tv.addEventListener("pointerdown", ev => {
    if (hal === "ucus") { guc(); return; }
    if (hal !== "nisan") return;
    const p = yer(ev); if (Math.hypot(p.x - SX, p.y - SY) > 110) return;
    tutan = ev.pointerId; cek = { x: 0, y: 0 }; try { tv.setPointerCapture(tutan); } catch {} ev.preventDefault();
  });
  tv.addEventListener("pointermove", ev => { if (ev.pointerId !== tutan) return; const p = yer(ev); let x = p.x - SX, y = p.y - SY; const u = Math.hypot(x, y); if (u > CEK) { x *= CEK / u; y *= CEK / u; } cek = { x, y }; const g = Math.floor(Math.min(u, CEK) / 22); if (g > gerildi) Ses.cal("ger"); gerildi = g; });
  const birak = ev => { if (ev.pointerId !== tutan) return; tutan = null; const q = cek; cek = null; gerildi = 0; if (ev.type === "pointerup" && q && Math.hypot(q.x, q.y) > 26 && hal === "nisan") firlat(-q.x, -q.y); };
  tv.addEventListener("pointerup", birak); tv.addEventListener("pointercancel", birak);
  tv.addEventListener("keydown", ev => {                       // klavye: oklar nişan alır, Enter fırlatır, uçarken güç
    if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); if (hal === "ucus") guc(); else if (hal === "nisan") { const q = cek || { x: -110, y: 50 }; cek = null; firlat(-q.x, -q.y); } }
    const d = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] }[ev.key]; if (!d || hal !== "nisan") return; ev.preventDefault();
    let x = (cek?.x ?? -110) + d[0], y = (cek?.y ?? 50) + d[1]; const u = Math.hypot(x, y); if (u > CEK) { x *= CEK / u; y *= CEK / u; } cek = { x, y };
  });
  $("gonen-bolumler").addEventListener("click", ev => { const b = ev.target.closest("[data-b]"); if (b && !b.disabled) kur(+b.dataset.b); });
  for (const i of ["gonen-tekrar", "gonen-bastan"]) $(i).addEventListener("click", () => kur(bolum));
  $("gonen-ileri").addEventListener("click", () => { if (bolum < BOLUMLER.length - 1) kur(bolum + 1); else sahneAc("Yıkılmış Gönen"); });
  addEventListener("resize", () => { if (!$("gonen").hidden) { boyut(); if (e) ciz(); } });
  function ac() { boyut(); if (!e) { let i = 0; while (i < BOLUMLER.length - 1 && yildiz(ilerleme[i] || 0)) i++; kur(i); } if (!kare) { son = performance.now(); kare = requestAnimationFrame(dongu); } document.fonts?.load("800 38px Gotisch"); }
  return { ac, kur, firlat, guc, adim, yikim, durum: () => ({ hal, bolum, sira, yikim: yikim(), blok: bloklar.filter(b => !b.blok.kirik).length, oynadi: bloklar.reduce((m, b) => Math.max(m, Math.hypot(b.position.x - b.blok.x0, b.position.y - b.blok.y0)), 0) }), bloklar: () => bloklar, uc: () => uc };
})();
