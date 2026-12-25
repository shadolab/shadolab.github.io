// Ses: dosya yok, hepsi tarayıcıda üretiliyor. Müzik ve efektin ayrı düğmesi var, ikisi de kapalı başlar.
const Ses = (() => {
  let muzik = false, efekt = false, ax = null, ana, muz, gur, zaman = 0, adimNo = 0, sayac = 0;
  function gurultu(c) { const b = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b; }
  function kur(c) {
    const komp = c.createDynamicsCompressor(); komp.threshold.value = -16; komp.ratio.value = 5; komp.connect(c.destination);
    const a = c.createGain(); a.gain.value = .55; a.connect(komp);
    const m = c.createGain(); m.gain.value = .5; m.connect(komp);
    return { ana: a, muz: m, gur: gurultu(c) };
  }
  const zarf = (c, hedef, t, ust, sure, ata = .005) => { const g = c.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(ust, t + ata); g.gain.exponentialRampToValueAtTime(.0001, t + sure); g.connect(hedef); return g; };
  function ton(c, h, t, f, sure, { tip = "sine", ust = .3, f2, ata } = {}) { const o = c.createOscillator(); o.type = tip; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + sure); o.connect(zarf(c, h, t, ust, sure, ata)); o.start(t); o.stop(t + sure + .05); }
  function hisir(c, h, g, t, sure, { f = 1000, f2, q = 1, tip = "bandpass", ust = .4, ata } = {}) { const s = c.createBufferSource(); s.buffer = g; s.loop = true; const b = c.createBiquadFilter(); b.type = tip; b.Q.value = q; b.frequency.setValueAtTime(f, t); if (f2) b.frequency.exponentialRampToValueAtTime(f2, t + sure); s.connect(b); b.connect(zarf(c, h, t, ust, sure, ata)); s.start(t, Math.random()); s.stop(t + sure + .05); }

  const E = {
    tik: (c, h, g, t) => ton(c, h, t, 620, .07, { tip: "triangle", ust: .2 }),
    tok: (c, h, g, t) => ton(c, h, t, 190, .12, { f2: 90, ust: .4 }),
    olmadi: (c, h, g, t) => { ton(c, h, t, 220, .16, { tip: "square", ust: .1, f2: 160 }); ton(c, h, t + .15, 165, .24, { tip: "square", ust: .1, f2: 110 }); },
    cikan: (c, h, g, t) => [440, 554, 659, 880].forEach((f, i) => ton(c, h, t + i * .07, f, .28, { tip: "triangle", ust: .22 })),
    sahne: (c, h, g, t) => { [146.8, 220, 293.7, 349.2].forEach(f => ton(c, h, t, f, 1.5, { tip: "sawtooth", ust: .07, ata: .02 })); hisir(c, h, g, t, .9, { f: 6000, tip: "highpass", ust: .14 }); },
    dogru: (c, h, g, t) => [392, 494, 587, 784, 988].forEach((f, i) => ton(c, h, t + i * .1, f, .5, { tip: "triangle", ust: .24 })),
    yanlis: (c, h, g, t) => [330, 294, 262, 196].forEach((f, i) => ton(c, h, t + i * .19, f, .32, { tip: "triangle", ust: .2 })),
    mum: (c, h, g, t) => hisir(c, h, g, t, .35, { f: 1400, f2: 300, ust: .35 }),
    diss: (c, h, g, t) => { hisir(c, h, g, t, .1, { f: 700, f2: 3200, q: 4, ust: .6 }); hisir(c, h, g, t + .1, .16, { f: 3200, f2: 500, q: 4, ust: .6 }); ton(c, h, t + .04, 90, .4, { f2: 42, ust: .6 }); },
    toz: (c, h, g, t) => hisir(c, h, g, t, 2.4, { f: 500, f2: 2600, q: .7, ust: .3, ata: .5 }),
    yak: (c, h, g, t) => { hisir(c, h, g, t, .7, { f: 300, f2: 900, ust: .4, ata: .1 }); for (let i = 0; i < 9; i++) hisir(c, h, g, t + Math.random() * 1.2, .03, { f: 2500, q: 3, ust: .4 }); },
    sap: (c, h, g, t) => { ton(c, h, t, 160, .16, { f2: 50, ust: .6 }); hisir(c, h, g, t, .2, { f: 900, f2: 250, ust: .5 }); },
    kudur: (c, h, g, t) => { for (const f of [55, 58, 82]) ton(c, h, t, f, 2.1, { tip: "sawtooth", ust: .2, f2: f * .7, ata: .05 }); hisir(c, h, g, t, 1.8, { f: 200, f2: 1300, ust: .4 }); },
    durt: (c, h, g, t) => ton(c, h, t, 300, .12, { f2: 520, tip: "triangle", ust: .25 }),
    ger: (c, h, g, t) => ton(c, h, t, 120, .14, { f2: 190, tip: "sawtooth", ust: .07 }),
    firlat: (c, h, g, t) => { hisir(c, h, g, t, .4, { f: 500, f2: 2400, ust: .35 }); ton(c, h, t, 200, .3, { f2: 640, tip: "triangle", ust: .2 }); },
    carp: (c, h, g, t) => { ton(c, h, t, 130, .13, { f2: 60, ust: .4 }); },
    kir: (c, h, g, t) => { hisir(c, h, g, t, .16, { f: 1700, f2: 500, ust: .38 }); ton(c, h, t, 210, .09, { f2: 90, tip: "square", ust: .1 }); },
    cam: (c, h, g, t) => { hisir(c, h, g, t, .3, { f: 5200, q: 2, ust: .3 }); [2100, 2900, 3700].forEach((f, i) => ton(c, h, t + i * .03, f, .2, { ust: .07 })); },
    patla: (c, h, g, t) => { ton(c, h, t, 120, .8, { f2: 28, ust: .9 }); hisir(c, h, g, t, .9, { f: 1500, f2: 90, tip: "lowpass", ust: .8 }); },
    gaz: (c, h, g, t) => { for (let i = 0; i < 7; i++) ton(c, h, t + i * .055, 95 - i * 5, .07, { tip: "sawtooth", ust: .3 }); },
    simsek: (c, h, g, t) => { hisir(c, h, g, t, .12, { f: 7000, tip: "highpass", ust: .6 }); hisir(c, h, g, t + .06, .8, { f: 900, f2: 80, tip: "lowpass", ust: .8 }); },
    kapak: (c, h, g, t) => { ton(c, h, t, 90, .5, { f2: 60, tip: "sawtooth", ust: .16 }); hisir(c, h, g, t + .35, .2, { f: 400, ust: .4 }); }
  };

  /* müzik: ağır, tozlu, re minör bir döngü. 74 vuruş, dört ölçü */
  const AKOR = [[146.83, 174.61, 220], [116.54, 146.83, 174.61], [98, 146.83, 196], [110, 138.59, 164.81]];
  const BAS = [36.71 * 2, 58.27, 49, 55], EZGI = [440, 0, 0, 349.2, 0, 329.6, 293.7, 0, 0, 293.7, 0, 349.2, 0, 0, 329.6, 0];
  const VURUS = 60 / 74 / 4;                                   // on altılık
  function adimCal(c, h, g, n, t) {
    const o = Math.floor(n / 16) % 4, s = n % 16;
    if (s === 0) for (const f of AKOR[o]) for (const d of [-1.2, 1.2]) { const w = c.createOscillator(), lp = c.createBiquadFilter(); w.type = "triangle"; w.frequency.value = f + d; lp.type = "lowpass"; lp.frequency.value = 700; w.connect(lp); lp.connect(zarf(c, h, t, .055, VURUS * 16.5, .25)); w.start(t); w.stop(t + VURUS * 17); }
    if ([0, 7, 10].includes(s)) ton(c, h, t, 105, .26, { f2: 38, ust: .55 });
    if (s === 4 || s === 12) { hisir(c, h, g, t, .17, { f: 1500, q: .6, ust: .26 }); ton(c, h, t, 185, .1, { f2: 120, ust: .16 }); }
    if (s % 2 === 0) hisir(c, h, g, t + (s % 4 ? VURUS * .3 : 0), .04, { f: 7600, tip: "highpass", ust: s % 4 ? .05 : .08 });
    if ([0, 3, 7, 10, 14].includes(s)) ton(c, h, t, BAS[o] * (s === 14 ? 1.5 : 1), .3, { tip: "triangle", ust: .3 });
    if (Math.floor(n / 64) % 2 && EZGI[s]) ton(c, h, t, EZGI[s] * (o === 3 && s > 8 ? .944 : 1), .5, { tip: "sine", ust: .075, ata: .02 });
    if (Math.random() < .3) hisir(c, h, g, t + Math.random() * VURUS, .012, { f: 3000, q: 2, ust: .06 });     // plak çıtırtısı
  }
  function dongu() { if (!muzik || !ax) return; if (zaman < ax.currentTime) zaman = ax.currentTime + .06; while (zaman < ax.currentTime + .3) { adimCal(ax, muz, gur, adimNo++, zaman); zaman += VURUS; } }

  const son = {};
  function cal(ad) {
    if (!efekt || !ax || !E[ad]) return;
    const t = ax.currentTime; if (t - (son[ad] ?? -1) < .045) return; son[ad] = t;
    E[ad](ax, ana, gur, t + .001);
  }
  function hazirla() {
    if (!ax) { ax = new (window.AudioContext || window.webkitAudioContext)(); ({ ana, muz, gur } = kur(ax)); }
    muzik || efekt ? ax.resume() : ax.suspend();
  }
  function dugme(id, acik, ad) { const b = $(id); b.classList.toggle("acik", acik); b.setAttribute("aria-pressed", String(acik)); b.querySelector("span").textContent = `${ad} ${acik ? "açık" : "kapalı"}`; }
  $("ses-muzik").addEventListener("click", () => {
    muzik = !muzik; hazirla(); clearInterval(sayac);
    if (muzik) { zaman = 0; adimNo = 0; sayac = setInterval(dongu, 90); dongu(); }
    muz.gain.setTargetAtTime(muzik ? .5 : .0001, ax.currentTime, .05);
    dugme("ses-muzik", muzik, "Müzik");
  });
  $("ses-efekt").addEventListener("click", () => { efekt = !efekt; hazirla(); dugme("ses-efekt", efekt, "Efekt"); cal("cikan"); });
  document.addEventListener("visibilitychange", () => { if (ax) document.hidden ? ax.suspend() : (muzik || efekt) && ax.resume(); });
  async function dene(sn) {                                    // yalnız sınama için: müziği ve efektleri belleğe yazar
    const c = new OfflineAudioContext(1, 44100 * sn, 44100), k = kur(c); let n = 0;
    for (let t = .05; t < sn - 1; t += VURUS) adimCal(c, k.muz, k.gur, n++, t);
    Object.keys(E).forEach((a, i) => E[a](c, k.ana, k.gur, 1 + i * .6));
    const d = (await c.startRendering()).getChannelData(0); let m = 0, r = 0; for (const v of d) { m = Math.max(m, Math.abs(v)); r += v * v; }
    return { tepe: +m.toFixed(3), rms: +Math.sqrt(r / d.length).toFixed(3), efekt: Object.keys(E).length };
  }
  return { cal, dene, durum: () => ({ muzik, efekt, ax: ax?.state }) };
})();
