// Dr. Shadoom'un hâli tavrı: tutulur, fırlatılır, dürtülür, sigara içer, yemek söyler, fazla sıkarsan kudurur.
const REPLIK = {
  sac: ["Saça dokunma lan.", "Fotoğrafta kötü çıkıyor, biliyorum.", "Bir teli koparsa hepiniz yanarsınız."],
  yuz: ["El şakası yapma lan.", "Parmağını gözümden çek.", "Sigaramı düşüreceksin."],
  kolye: ["Elleme, lanetli.", "S, Shadoom'un S'si. Sinan'ın değil. Tamam, onun da."],
  el: ["Beşlik çakmıyorum.", "Bu eller mikrofon tutar.", "Bırak elimi, herkes bakıyor."],
  pelerin: ["Çekiştirme, altı eşofman.", "Kuru temizlemeden yeni geldi.", "Gıdıklanmıyorum. Dur. Dur lan."],
  mik: ["Ses kontrol. Bir, iki. Bittiniz.", "O mikrofon şarjlı değil, lanetli."],
  tut: ["Bırak lan!", "İndir beni!", "Yükseklik korkum yok. Var. İndir."],
  firlat: ["Terliğim düştü mü?", "Midem döndü.", "Bunu yazdım bir kenara."],
  uyari: ["Son uyarı.", "Bak sabrım taşıyor.", "Bir daha yap, gör."],
  kudur: ["YETER LAN!", "SİZİ TEK TEK DİSSLERİM!"],
  sakin: ["Neyse. Sigara var mı?", "Yine de haklıydım.", "Bir şey yok. Bakmayın öyle.", "Tamam, geçti. Kimse görmedi."],
  bos: ["Sigara var mı?", "Çakmak nerede?", "Ben zaten haklıyım.", "Manitama kaçıyorum. Birazdan. Belki.", "Platon diyorlar bana. Mağara kısmı doğru, kirasını veremiyorum.",
    "Can yine top peşindedir.", "Düşünüyorum, öyleyse sigaram bitti.", "Bence haklıyım.", "Kaan Dota'ya girmiş. Allah takımına sabır versin.",
    "Aynı nehirde iki kere yıkanılmaz. Ben bu hafta bir kere bile yıkanmadım.", "Göçebeyim ben. Bu hafta bu sitedeyim.", "Çakmağı kim aldı lan?", "Çok derin bir şey söyleyecektim. Unuttum. Ama derindi.",
    "Ömer'i yendiğim maçı anlatmış mıydım?", "Sokrates de haklıydı. Bak ne oldu.", "Ahmet'i oyuna almayın. Hile açık.", "Varlık nedir? Çakmak nerede?", "Aykut'a yemek söyledim deme, gelir."],
  siparis: ["Alo, McDonald's? En büyük menü. Adres: karanlık.", "McDonald's söyledim. Sormadım, size yok."],
  geldi: ["Kurye geldi. Dokunma, o benim."],
  yedi: ["Patates soğumuş. Kötülük böyle başlıyor.", "Oh. Dünyayı yarın yıkarım.", "Turşusunu koymamışlar. Gönen bunun bedelini ödeyecek."],
  caldi: ["Menümü kim aldı lan?", "Patatesime uzanan eli kırarım."]
};

(() => {
  const f = $("figur"), adam = $("adam"), aura = $("aura"), balon = $("balon"), taht = $("taht"), paket = $("paket"), nefes = $("nefes");
  const baslar = [...adam.querySelectorAll(".kafa-grup")], gozler = [...adam.querySelectorAll(".goz")];
  const sakin = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let x = 0, y = 0, vx = 0, vy = 0, bas = 0, vb = 0, tut = null, ofke = 0, kudurdu = false, sonDokunus = 0, gorunur = false, kare = 0, son = 0;
  let gx = 0, gy = 0, hx = 0, hy = 0, balonT = 0, yemek = null, enHizli = 0;

  const sira = {};
  function soyle(tur, sure = 2600) {
    const l = REPLIK[tur], i = sira[tur] = ((sira[tur] ?? Math.floor(Math.random() * l.length) - 1) + 1) % l.length;
    balon.textContent = l[i]; balon.hidden = false; balon.classList.remove("cik"); void balon.offsetWidth; balon.classList.add("cik");
    clearTimeout(balonT); balonT = setTimeout(() => { balon.hidden = true; }, sure + l[i].length * 28);
  }
  function kizdir(n) {
    if (kudurdu) return true;
    const once = ofke; ofke = Math.min(100, ofke + n); sonDokunus = performance.now();
    if (ofke >= 100) { kudur(); return true; }
    if (once < 62 && ofke >= 62) { soyle("uyari"); return true; }
    return false;
  }
  function kudur() {
    kudurdu = true; tut = null; Ses.cal("kudur"); soyle("kudur", 2600); yemekBitir();
    taht.classList.add("kudurdu");
    const yanik = mumlar.filter(m => !m.classList.contains("sondu"));
    setTimeout(() => yanik.forEach(m => m.classList.add("sondu")), 350);
    f.classList.remove("atti"); void f.getBoundingClientRect(); f.classList.add("atti");
    setTimeout(() => {
      kudurdu = false; ofke = 0; taht.classList.remove("kudurdu"); yanik.forEach(m => m.classList.remove("sondu"));
      soyle("sakin"); setTimeout(() => ufle(7), 900);
    }, 5200);
  }

  /* duman: ağızdan çıkan nefes */
  function ufle(n = 5) {
    if (sakin) return;
    for (let i = 0; i < n; i++) {
      const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      c.setAttribute("cx", 300 + x); c.setAttribute("cy", 236 + y); c.setAttribute("r", 7 + Math.random() * 5); nefes.append(c);
      const dx = 60 + Math.random() * 90, dy = -20 - Math.random() * 70;
      c.animate([{ transform: "translate(-22px,0) scale(.3)", opacity: 0 }, { transform: `translate(${dx * .35}px,${dy * .2}px) scale(1.1)`, opacity: 1, offset: .25 }, { transform: `translate(${dx}px,${dy}px) scale(2.4)`, opacity: 0 }], { duration: 2100 + Math.random() * 900, delay: i * 110, easing: "ease-out", fill: "both" }).onfinish = () => c.remove();
    }
  }

  /* yemek: paraşütle iner; dokunmazsan yer, dokunursan çalmış olursun */
  function siparis() {
    if (yemek || kudurdu) return;
    soyle("siparis"); yemek = "yolda";
    const basla = setTimeout(() => {
      if (yemek !== "yolda") return;
      paket.classList.add("var");
      const a = paket.animate([{ transform: "translate(-40px,-640px) rotate(-9deg)" }, { transform: "translate(20px,-320px) rotate(9deg)", offset: .5 }, { transform: "translate(-6px,60px) rotate(0)" }], { duration: sakin ? 0 : 3200, easing: "ease-out", fill: "forwards" });
      a.onfinish = () => {
        if (yemek !== "yolda") return;
        yemek = "yerde"; soyle("geldi", 1800);
        yemekT = setTimeout(() => {
          if (yemek !== "yerde") return;
          yemek = "yeniyor"; adam.classList.add("yiyor");
          paket.animate([{ transform: "translate(-6px,60px)" }, { transform: "translate(170px,-250px) scale(.8)", offset: .3 }, { transform: "translate(172px,-246px) scale(.55)", offset: .65 }, { transform: "translate(174px,-250px) scale(0)" }], { duration: 2600, easing: "ease-in-out", fill: "forwards" }).onfinish = () => { yemekBitir(); soyle("yedi"); ofke = Math.max(0, ofke - 40); };
        }, 3400);
      };
    }, 2600);
    yemekT = basla;
  }
  let yemekT = 0;
  function yemekBitir() { clearTimeout(yemekT); yemek = null; paket.classList.remove("var"); adam.classList.remove("yiyor"); paket.getAnimations().forEach(a => a.cancel()); }
  paket.addEventListener("click", () => { if (yemek !== "yolda" && yemek !== "yerde") return; yemekBitir(); if (!kizdir(45)) soyle("caldi"); });

  /* tutma */
  const olcek = () => f.getBoundingClientRect().width / 520;
  f.addEventListener("pointerdown", e => {
    const h = e.target.closest("[data-yer]"); if (!h || e.button) return;
    tut = { id: e.pointerId, sx: e.clientX, sy: e.clientY, x0: x, y0: y, yer: h.dataset.yer, oynadi: false };
    if (h.dataset.yer !== "mik") adam.classList.add("tutuldu");
  });
  addEventListener("pointermove", e => {
    if (gorunur) { const k = f.getBoundingClientRect(), o = k.width / 520, ax = e.clientX - (k.left + (260 + x) * o), ay = e.clientY - (k.top + (183 + y) * o), u = Math.hypot(ax, ay) || 1, m = Math.min(1, u / 160); hx = ax / u * 4.4 * m; hy = ay / u * 2 * m; }
    if (!tut || e.pointerId !== tut.id || kudurdu || tut.yer === "mik") return;
    const o = olcek(), dx = (e.clientX - tut.sx) / o, dy = (e.clientY - tut.sy) / o;
    if (!tut.oynadi) {
      if (Math.hypot(dx, dy) < 9) return;
      tut.oynadi = true; enHizli = 0; try { f.setPointerCapture(e.pointerId); } catch {}
      if (!kizdir(9)) soyle("tut");
    }
    const yum = (v, s) => s * Math.tanh(v / s);               // sınıra yaklaştıkça direnir
    tut.hx = tut.x0 + yum(dx, 230); tut.hy = Math.min(26, tut.y0 + yum(dy, 125));
  });
  const birak = e => {
    if (!tut || e.pointerId !== tut.id) return;
    const t = tut; tut = null; adam.classList.remove("tutuldu");
    if (t.oynadi) { if (enHizli > 1500 && !kudurdu) { if (!kizdir(16)) soyle("firlat"); } return; }
    if (e.type !== "pointerup" || kudurdu) return;
    if (t.yer === "mik") { f.classList.remove("atti"); void f.getBoundingClientRect(); f.classList.add("atti"); soyle("mik"); Ses.cal("diss"); return; }
    const k = f.getBoundingClientRect(), yon = e.clientX < k.left + (260 + x) * olcek() ? 1 : -1;   // dürtülen taraftan kaçar
    Ses.cal("durt"); vx += yon * 240; vb += yon * (t.yer === "sac" || t.yer === "yuz" ? 260 : 90); vy -= 60;
    if (!kizdir(t.yer === "yuz" ? 17 : 12)) soyle(t.yer);
  };
  addEventListener("pointerup", birak); addEventListener("pointercancel", birak);

  function adim(t) {
    const dt = Math.min(.033, (t - son) / 1000 || .016); son = t;
    for (let n = 0; n < 2; n++) {                             // yay
      const d = dt / 2;
      if (tut?.oynadi) { vx += ((tut.hx - x) * 420 - vx * 26) * d; vy += ((tut.hy - y) * 420 - vy * 26) * d; }
      else { vx += (-x * 105 - vx * 6.4) * d; vy += (-y * 150 - vy * 8) * d; }
      x += vx * d; y += vy * d;
      if (y > 26) { y = 26; vy *= -.35; }
      vb += (-(bas) * 130 - vb * 7 - vx * .55) * d; bas += vb * d;
    }
    enHizli = Math.max(enHizli, Math.hypot(vx, vy));
    const nefesAl = sakin ? 0 : Math.sin(t / 900) * 1.6, tit = kudurdu && !sakin ? (Math.random() - .5) * 9 : 0;
    const egim = Math.max(-24, Math.min(24, vx * .017 + x * .03)), uza = Math.max(-.09, Math.min(.12, -vy * .00011));
    const b = kudurdu ? 1.13 : 1;
    adam.setAttribute("transform", `translate(${(x + tit).toFixed(1)} ${(y + tit + nefesAl).toFixed(1)}) rotate(${egim.toFixed(2)} 260 ${tut ? 330 : 690}) translate(260 690) scale(${((1 - uza * .6) * b).toFixed(3)} ${((1 + uza) * b).toFixed(3)}) translate(-260 -690)`);
    if (!balon.hidden) { const o = olcek(), yan = y < -45; balon.classList.toggle("yan", yan); balon.style.setProperty("--bx", ((x + (yan ? (x > 0 ? -215 : 215) : 0)) * o).toFixed(1) + "px"); balon.style.setProperty("--by", ((yan ? 70 : Math.max(0, y)) * o).toFixed(1) + "px"); }
    aura.setAttribute("transform", `translate(${(x + tit).toFixed(1)} ${(y - 40).toFixed(1)})`);
    const ba = Math.max(-26, Math.min(26, bas)).toFixed(2);
    for (const h of baslar) h.setAttribute("transform", `rotate(${ba} 260 285)`);
    gx += (hx - gx) * .14; gy += (hy - gy) * .14;
    for (const g of gozler) g.setAttribute("transform", `translate(${gx.toFixed(1)} ${gy.toFixed(1)})`);
    if (!kudurdu && ofke > 0 && t - sonDokunus > 1800) ofke = Math.max(0, ofke - dt * 9);
    kare = gorunur ? requestAnimationFrame(adim) : 0;
  }

  /* kendi hâlinde */
  function kirp() { if (gorunur && !sakin) { adam.classList.add("kirpti"); setTimeout(() => adam.classList.remove("kirpti"), 130); } setTimeout(kirp, 2200 + Math.random() * 3600); }
  let tur = 0;
  function bosluk() {
    const mesgul = !gorunur || tut || kudurdu || yemek || !balon.hidden || document.hidden || !$("kurban").hidden || document.querySelector("dialog[open]");
    if (!mesgul) { const n = tur++ % 5; n === 1 ? siparis() : n === 3 ? soyle("bos", 3600) : n === 4 ? (ufle(8), soyle("bos", 3600)) : ufle(6); }
    setTimeout(bosluk, mesgul ? 2500 : 6500 + Math.random() * 3500);
  }
  new IntersectionObserver(l => { gorunur = l[0].isIntersecting; if (gorunur && !kare) { son = performance.now(); kare = requestAnimationFrame(adim); } }, { threshold: .05 }).observe(f);
  setTimeout(kirp, 1500); setTimeout(bosluk, 3500);
  window.Shadoom = { kudur, siparis, durum: () => ({ x: Math.round(x), y: Math.round(y), ofke: Math.round(ofke), kudurdu, yemek }) };
})();
