// Yıkım: girişte başkasının sitesi tam ekran asılı durur, altından Shado Lab çıkar.
const KURBANLAR = [
  { ad: "XALO LAB", sahip: "Salih'e", genis: "k-xalo", dar: "k-xalo-dar", dip: 1, laf: [   // hepsi Salih'e atılan gerçek disslerden
    "Evini götürüyor bok cefası", "Yavşak birisin, çok fenasın", "Olamadım sana hiç mütevazı", "Laflar derin, boy ver keke",
    "Mezarına güller atıverem", "Adamlık öğrenmene çok var", "Kalıbına soktum, iyi dinle", "Hemsworth'lüğün geçmez Odin'e",
    "Karşıma gelmeyi deneme", "Seviyeme yeteme, geveze", "Valo'da CS'de eline veren verene", "Ne bok yesen de ayık ol sehere",
    "Pimini çekene ödül vermem", "Yine götün terler"] },
  { ad: "Taşolab", sahip: "Ömer'e", genis: "k-taso", dar: "k-taso-dar", dip: 0, laf: [
    "Atla git hamsimobiline", "Koş Ümit Bey'e, para babana", "Gümüş dene, atışlar karavana",
    "Kedi denetimi", "Hâlâ yapımda", "Toplantın var", "Takvimine ekledim", "Migros poşetin hazır", "Mailin spam'e düştü",
    "Taşo istifanı istiyor", "Aidat günü geldi", "Servisin fileye takıldı", "Altın yok, gümüş var", "Bugün ofis günün"] }
];
const KAPANIS = {
  toz: k => `${k.ad} toz oldu. Süpürmek ${k.sahip} düşer.`,
  yak: k => `${k.ad} kül oldu. Dumanı bana yeter.`,
  diss: k => `${k.ad} tek nefeste yıkıldı. Başsağlığı ${k.sahip}.`,
  sic: k => `${k.ad} bu ağırlığı kaldıramadı. Tebrik ${k.sahip}.`
};

const Y = (() => {
  const kutu = $("kurban"), K = $("kurban-resim"), S = $("kurban-leke"), P = $("kurban-parca");
  const kc = K.getContext("2d", { willReadFrequently: true }), sc = S.getContext("2d"), pc = P.getContext("2d");
  const sakin = matchMedia("(prefers-reduced-motion: reduce)").matches, MAX = 26000;
  const px = new Float32Array(MAX), py = new Float32Array(MAX), vx = new Float32Array(MAX), vy = new Float32Array(MAX), om = new Float32Array(MAX), tp = new Uint8Array(MAX), rn = new Uint32Array(MAX);
  let no = Math.floor(Math.random() * KURBANLAR.length), kurban, alet = "toz", W, H, C, sut, sat, st, zm, gur, renk, kalan, toplam, ptr = 0, canli = 0, id, tampon, oncekiT, acik = false, bitiyor = false, kare = 0, kaka = 0, dalgalar = [], damla = [], simdi = 0;

  function parca(x, y, hx, hy, omur, r, tip) {
    const i = ptr; ptr = (ptr + 1) % MAX;
    px[i] = x; py[i] = y; vx[i] = hx; vy[i] = hy; om[i] = omur; rn[i] = r; tp[i] = tip;
  }
  function sil(i) {       // hücreyi resimden düşür
    if (st[i] === 2) return;
    st[i] = 2; kalan--;
    kc.clearRect((i % sut) * C, Math.floor(i / sut) * C, C, C);
  }
  function kur() {
    W = innerWidth; H = innerHeight - $("aletler").offsetHeight; C = Math.max(4, Math.round(W / 250));
    sut = Math.ceil(W / C); sat = Math.ceil(H / C); toplam = kalan = sut * sat;
    for (const c of [K, S]) { c.width = W; c.height = H; }
    for (const c of [K, S, P]) c.style.height = H + "px";
    P.width = W >> 1; P.height = H >> 1;
    id = pc.createImageData(P.width, P.height); tampon = new Uint32Array(id.data.buffer);
    const im = $(W / H < .8 ? kurban.dar : kurban.genis), o = Math.max(W / im.naturalWidth, H / im.naturalHeight);
    kc.imageSmoothingQuality = "high";
    kc.drawImage(im, (W - im.naturalWidth * o) / 2, (H - im.naturalHeight * o) * kurban.dip, im.naturalWidth * o, im.naturalHeight * o);
    const d = kc.getImageData(0, 0, W, H).data;
    st = new Uint8Array(toplam); zm = new Float32Array(toplam); gur = new Float32Array(toplam); renk = new Uint32Array(toplam);
    for (let i = 0; i < toplam; i++) {
      const cx = i % sut, cy = Math.floor(i / sut), p = (Math.min(H - 1, cy * C + (C >> 1)) * W + Math.min(W - 1, cx * C + (C >> 1))) * 4;
      renk[i] = 0xff000000 | d[p + 2] << 16 | d[p + 1] << 8 | d[p];
      gur[i] = .62 + .38 * Math.sin(cx * .11 + 2 * Math.sin(cy * .07)) * Math.cos(cy * .09 + 1.7 * Math.sin(cx * .05));
    }
    om.fill(0); kaka = 0; dalgalar = []; damla = []; bitiyor = false;
  }

  function tozEt(x, y) {
    Ses.cal("toz");
    for (let i = 0; i < toplam; i++) if (st[i] < 2) {
      const dx = (i % sut) * C - x, dy = Math.floor(i / sut) * C - y;
      st[i] = 3; zm[i] = simdi + Math.hypot(dx, dy) / 780 + gur[i] * .5 + Math.random() * .12;
    }
  }
  function tutustur(x, y) {
    const r = 3;
    for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) {
      const cx = Math.floor(x / C) + a, cy = Math.floor(y / C) + b;
      if (cx < 0 || cy < 0 || cx >= sut || cy >= sat) continue;
      const i = cy * sut + cx; if (st[i] === 0) { st[i] = 1; zm[i] = 0; }
    }
  }
  // Bütün laflar bir tur söylenmeden aynısı gelmez
  let torba = [], torbaKim = null;
  function siradakiLaf() {
    if (!torba.length || torbaKim !== kurban) { torbaKim = kurban; torba = [...kurban.laf].sort(() => Math.random() - .5); }
    return torba.pop();
  }
  function dissle2(x, y) {
    Ses.cal("diss"); dalgalar.push({ x, y, r: 0, son: Math.max(150, Math.min(W, H) * .34) });
    const e = document.createElement("b"); e.className = "kurban-laf"; e.textContent = siradakiLaf();
    kutu.append(e);
    const yari = Math.min(W / 2, e.offsetWidth * .6 + 16);          // eğim ve büyüme payı
    e.style.left = Math.min(W - yari, Math.max(yari, x)) + "px"; e.style.top = Math.min(H - e.offsetHeight * .7 - 12, Math.max(e.offsetHeight * .7 + 12, y)) + "px";
    setTimeout(() => e.remove(), 1900);
    if (!sakin) kutu.animate([{ transform: "none" }, { transform: "translate(-9px,5px)" }, { transform: "translate(8px,-6px)" }, { transform: "translate(-4px,3px)" }, { transform: "none" }], 260);
  }
  function kakaCiz(x, y, b) {
    sc.save(); sc.translate(x, y); sc.scale(b, b); sc.lineWidth = 5; sc.strokeStyle = "#101a19"; sc.lineJoin = "round";
    sc.fillStyle = "#5b3416"; sc.beginPath();          // sıçrama
    for (let i = 0; i <= 22; i++) { const a = i / 22 * 6.283, r = (i % 2 ? 58 : 82) + Math.sin(i * 7 + x) * 12; sc.lineTo(Math.cos(a) * r, 24 + Math.sin(a) * r * .42); }
    sc.closePath(); sc.stroke(); sc.fill();
    sc.fillStyle = "#7a4a22";
    for (const [w, h, t] of [[56, 20, 16], [41, 18, -9], [25, 15, -32]]) { sc.beginPath(); sc.ellipse(0, t, w, h, 0, 0, 6.3); sc.stroke(); sc.fill(); }
    sc.beginPath(); sc.moveTo(-17, -40); sc.quadraticCurveTo(-4, -56, 12, -74); sc.quadraticCurveTo(24, -52, 17, -38); sc.stroke(); sc.fill();
    sc.strokeStyle = "#a9713d"; sc.lineCap = "round"; sc.beginPath(); sc.moveTo(-34, 10); sc.quadraticCurveTo(-20, 3, -4, 4); sc.moveTo(-22, -14); sc.quadraticCurveTo(-12, -19, 0, -18); sc.stroke();
    sc.fillStyle = "#fff"; sc.strokeStyle = "#101a19"; sc.lineWidth = 3;
    for (const g of [-14, 14]) { sc.beginPath(); sc.arc(g, -8, 8, 0, 6.3); sc.fill(); sc.stroke(); }
    sc.fillStyle = "#101a19"; for (const g of [-12, 16]) { sc.beginPath(); sc.arc(g, -6, 3.4, 0, 6.3); sc.fill(); }
    sc.restore();
    for (let i = 0; i < 4; i++) damla.push({ x: x + (Math.random() * 110 - 55) * b, y: y + 30 * b, son: 40 + Math.random() * 130, git: 0, k: 5 + Math.random() * 6 });
  }
  function sic(x, y) {
    if (kaka >= 8) return;
    const n = ++kaka, b = Math.min(1.5, Math.max(.8, W / 900)) * (1 + n * .06), e = document.createElement("i");
    e.className = "dusen"; e.style.left = x + "px"; kutu.append(e);
    const vur = () => {
      e.remove(); if (!acik) return;
      kakaCiz(x, y, b); Ses.cal("sap");
      for (let i = 0; i < 60; i++) { const a = Math.random() * 6.283, h = 60 + Math.random() * 260; parca(x, y, Math.cos(a) * h, Math.sin(a) * h - 120, .5 + Math.random() * .5, 0xff22 << 16 | 0x4a7a, 2); }
      yaz(n < 8 ? `${n}/8. Biraz daha ağırlık lazım.` : "Taşıyamıyor.");
      if (n === 8) setTimeout(() => { if (acik) dusur(); }, 350);
    };
    sakin ? vur() : e.animate([{ transform: "translate(-50%,-80px)" }, { transform: `translate(-50%,${y}px)` }], { duration: 170 + y * .35, easing: "cubic-bezier(.5,0,1,.6)" }).onfinish = vur;
  }
  function dusur() {
    bitiyor = true;
    const s = [K, S].map(c => c.animate([{ transform: "none" }, { transform: "rotate(3deg)", offset: .25 }, { transform: "rotate(-2deg) translateY(12px)", offset: .42 }, { transform: "translateY(125%) rotate(9deg)" }], { duration: sakin ? 0 : 1250, easing: "ease-in", fill: "forwards" }));
    s[1].onfinish = () => { kapat(true); s.forEach(a => a.cancel()); };
  }
  const yaz = t => { $("kurban-not").textContent = t; };

  function adim(t) {
    if (!acik) return;
    const dt = Math.min(.04, (t - oncekiT) / 1000 || .016); oncekiT = t; simdi += dt;
    let yanan = 0, bekleyen = 0;
    for (let i = 0; i < toplam; i++) {
      const s = st[i];
      if (s === 1) {
        yanan++;
        const eski = zm[i], z = zm[i] = eski + dt, cx = i % sut, cy = (i / sut) | 0, x = cx * C, y = cy * C;
        if (eski === 0) { kc.fillStyle = "#ffb52e"; kc.fillRect(x, y, C, C); }
        else if (eski < .16 && z >= .16) { kc.fillStyle = "#d9481c"; kc.fillRect(x, y, C, C); }
        else if (eski < .34 && z >= .34) { kc.fillStyle = "#2a1208"; kc.fillRect(x, y, C, C); }
        if (z < .5) {
          const g = gur[i] * dt * 60;
          if (cy && st[i - sut] === 0 && Math.random() < .30 * g) { st[i - sut] = 1; zm[i - sut] = 0; }
          if (cx && st[i - 1] === 0 && Math.random() < .19 * g) { st[i - 1] = 1; zm[i - 1] = 0; }
          if (cx < sut - 1 && st[i + 1] === 0 && Math.random() < .19 * g) { st[i + 1] = 1; zm[i + 1] = 0; }
          if (cy < sat - 1 && st[i + sut] === 0 && Math.random() < .13 * g) { st[i + sut] = 1; zm[i + sut] = 0; }
        }
        if (Math.random() < .09) parca(x, y, (Math.random() - .5) * 40, -70 - Math.random() * 130, .35 + Math.random() * .5, 0, 1);
        if (z > .5 + gur[i] * .5) sil(i);
      } else if (s === 3) {
        if (zm[i] <= simdi) {
          if (sakin || Math.random() < .62) parca((i % sut) * C, ((i / sut) | 0) * C, 50 + Math.random() * 170, -20 - Math.random() * 90, .7 + Math.random() * 1.1, renk[i], 0);
          sil(i);
        } else bekleyen++;
      }
    }
    for (const d of dalgalar) {
      const r0 = d.r; d.r += dt * 1050;
      const r1 = Math.min(d.r, d.son), a0 = Math.max(0, Math.floor((d.x - r1) / C)), a1 = Math.min(sut - 1, Math.ceil((d.x + r1) / C)), b0 = Math.max(0, Math.floor((d.y - r1) / C)), b1 = Math.min(sat - 1, Math.ceil((d.y + r1) / C));
      for (let b = b0; b <= b1; b++) for (let a = a0; a <= a1; a++) {
        const i = b * sut + a; if (st[i] === 2) continue;
        const dx = a * C - d.x, dy = b * C - d.y, u = Math.hypot(dx, dy) || 1;
        if (u < r1 * (.86 + .14 * gur[i])) { const h = 220 + Math.random() * 420; if (Math.random() < .5) parca(a * C, b * C, dx / u * h, dy / u * h - 80, .5 + Math.random() * .8, renk[i], 2); sil(i); }
      }
    }
    dalgalar = dalgalar.filter(d => d.r < d.son * 1.7);
    for (const d of damla) if (d.git < d.son) {
      const h = Math.min(d.son - d.git, dt * 70); sc.fillStyle = "#5b3416"; sc.beginPath(); sc.arc(d.x, d.y + d.git, d.k * (1 - d.git / d.son * .4), 0, 6.3); sc.fill(); d.git += h;
    }
    // parçacıklar yarım çözünürlükte
    tampon.fill(0); canli = 0;
    const pw = P.width, ph = P.height;
    for (let i = 0; i < MAX; i++) if (om[i] > 0) {
      om[i] -= dt; canli++;
      if (tp[i] === 2) vy[i] += 900 * dt; else if (tp[i] === 0) { vx[i] += (60 + 50 * Math.sin(py[i] * .02 + simdi * 3)) * dt; vy[i] -= 30 * dt; }
      const x = (px[i] += vx[i] * dt) >> 1, y = (py[i] += vy[i] * dt) >> 1;
      if (x < 0 || y < 0 || x >= pw - 2 || y >= ph - 2) continue;
      const r = tp[i] === 1 ? (om[i] > .45 ? 0xff8ae9ff : om[i] > .22 ? 0xff2ea6ff : 0xff1c48d9) : rn[i] | 0xff000000, q = y * pw + x;
      tampon[q] = r;
      if (tp[i] !== 0 || om[i] > .35) { tampon[q + 1] = r; tampon[q + pw] = r; tampon[q + pw + 1] = r; }
    }
    pc.putImageData(id, 0, 0);
    if (dalgalar.length) { pc.lineWidth = 5; pc.strokeStyle = "#f0e6c4"; for (const d of dalgalar) for (const m of [0, 34, 68]) if (d.r - m > 4) { pc.globalAlpha = Math.max(0, 1 - d.r / (d.son * 1.7)); pc.beginPath(); pc.arc(d.x / 2, d.y / 2, (d.r - m) / 2, 0, 6.3); pc.stroke(); } pc.globalAlpha = 1; }
    if (!bitiyor && kalan < toplam * .3 && !yanan && !bekleyen) tozEt(W / 2, H / 2);
    if (kalan < toplam * .12) S.style.opacity = 0;
    if (!bitiyor && kalan <= 0 && canli < 40) { kapat(true); return; }
    kare = requestAnimationFrame(adim);
  }

  function getir(kendi) {
    if (acik) return;
    kurban = KURBANLAR[no = (no + 1) % KURBANLAR.length];
    kutu.hidden = false; acik = true; document.documentElement.style.overflow = "hidden";
    S.style.opacity = ""; yaz(`Yanlış siteye gelmedin. ${kurban.ad} birazdan yok olacak.`);
    $("ana").inert = true;
    const im = [kurban.genis, kurban.dar].map($);
    Promise.all(im.map(i => i.decode().catch(() => {}))).then(() => { if (!acik) return; kur(); oncekiT = performance.now(); kare = requestAnimationFrame(adim); });
    if (kendi !== true) K.focus({ preventScroll: true });
  }
  function kapat(yikildi) {
    acik = false; cancelAnimationFrame(kare); kutu.hidden = true; $("ana").inert = false;
    document.documentElement.style.overflow = "";
    kutu.querySelectorAll(".dusen,.kurban-laf").forEach(e => e.remove());
    if (yikildi) $("laf").textContent = KAPANIS[alet](kurban);
    $("yik").focus({ preventScroll: true });
  }
  function uygula(x, y, ilk) {
    if (bitiyor || !st) return;
    if (alet === "yak") { tutustur(x, y); if (ilk) Ses.cal("yak"); }
    else if (ilk) ({ toz: tozEt, diss: dissle2, sic })[alet](x, y);
  }
  let basili = false;
  K.addEventListener("pointerdown", e => { basili = true; try { K.setPointerCapture(e.pointerId); } catch {} uygula(e.clientX, e.clientY, true); });
  K.addEventListener("pointermove", e => { if (basili) uygula(e.clientX, e.clientY, false); });
  for (const o of ["pointerup", "pointercancel"]) K.addEventListener(o, () => { basili = false; });
  K.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); uygula(W * (.25 + Math.random() * .5), H * (.25 + Math.random() * .4), true); } });
  addEventListener("keydown", e => { if (acik && e.key === "Escape") kapat(false); });
  addEventListener("resize", () => { if (acik && st && Math.abs(innerWidth - W) > 2) kur(); });
  const IPUCU = { toz: "Bir yere dokun, gerisi rüzgârın işi.", yak: "Basılı tutup sürükle. Alev kendi yolunu bulur.", diss: "Dokun. Her diss bir delik açar.", sic: "Dokun. Sekiz tanesini kaldıramaz." };
  $("aletler").addEventListener("click", e => {
    const b = e.target.closest("[data-alet]"); if (!b) return;
    alet = b.dataset.alet; yaz(IPUCU[alet]); kutu.dataset.alet = alet;
    $("aletler").querySelectorAll("[data-alet]").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
  });
  $("kurban-gec").addEventListener("click", () => kapat(false));
  $("yik").addEventListener("click", getir);
  return { getir, durum: () => ({ kalan, toplam, canli, acik, kaka }) };
})();

// Oturumda ilk girişte kurban hazır bekler.
try {
  if (!location.hash.slice(1) && !sessionStorage.getItem("shado-yikim")) { sessionStorage.setItem("shado-yikim", "1"); Y.getir(true); }
} catch {}
