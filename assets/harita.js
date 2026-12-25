// Diss haritası: her kişi bir sütun, her diss düz bir satır. Listeyi disler.js'ten okur.
const RENK = Object.fromEntries(KISILER.map(k => [k.ad, k.renk]));
const ZEMIN = "#b9d6c4";

function haritaCiz() {
  const W = $("harita").clientWidth, dar = W < 760;
  const oran = dar ? [.12, .41, .70, .9] : [.08, .37, .71, .93];
  const X = Object.fromEntries(KISILER.map((k, i) => [k.ad, W * oran[i]]));
  $("baslar").innerHTML = KISILER.map(k => {
    const a = DISLER.filter(d => d.atan.includes(k.ad)).length, y = DISLER.filter(d => d.yiyen.includes(k.ad)).length;
    return `<div class="bas" style="left:${X[k.ad]}px">${k.tac ? `<svg class="tac" viewBox="0 0 64 40" role="img" aria-label="Taçlı"><path d="M6 36L2 8L18 22L32 3L46 22L62 8L58 36Z" fill="#c9973a" stroke="#101a19" stroke-width="4" stroke-linejoin="round"/><circle cx="32" cy="28" r="4" fill="#a3231d"/></svg>` : ""}<b style="background:${k.renk}">${k.ad}</b>${a} attı<br>${y} yedi</div>`;
  }).join("");

  let y = 22, govde = "";
  const yazi = dar ? 17 : 21, kh = dar ? 32 : 44;
  for (const d of DISLER) {
    const n = d.parcalar ? d.parcalar.length : 0, ph = dar ? 34 : 38, kutuH = kh + n * ph + (n ? 8 : 0);
    const isim = `${d.no}. ${d.ad}`, kutuW = Math.max(isim.length * yazi * .5 + 26, n ? (dar ? 118 : 168) : 0);
    const satirH = dar ? kutuH + 46 : kutuH + 28, ust = y + (dar ? 6 : 14);
    const cy = dar ? ust + kutuH + 16 : ust + kutuH / 2;
    let c = "", kx;
    const cizgi = (x1, x2, renkler) => renkler.map((r, i) => {
      const o = (i - (renkler.length - 1) / 2) * 6;
      return `<path d="M${x1} ${cy + o}H${x2}" stroke="${RENK[r]}" stroke-width="5" fill="none"/>`;
    }).join("");
    const oklar = (x, s, renkler) => {      // s: ucun baktığı yön
      const g = 17, u = 10;
      return renkler.length < 2 ? `<path d="M${x} ${cy}l${-s * g} ${-u}v${2 * u}Z" fill="${RENK[renkler[0]]}"/>`
        : `<path d="M${x} ${cy}l${-s * g} ${-u - 2}v${u + 2}Z" fill="${RENK[renkler[0]]}"/><path d="M${x} ${cy}l${-s * g} ${u + 2}v${-u - 2}Z" fill="${RENK[renkler[1]]}"/>`;
    };
    const yonler = new Set(d.yiyen.map(t => Math.sign(X[t] - X[d.atan[0]])));
    {
      for (const t of d.yiyen) {
        const s = Math.sign(X[t] - X[d.atan[0]]);
        const at = [...d.atan].sort((p, q) => Math.abs(X[q] - X[t]) - Math.abs(X[p] - X[t]));
        const yakin = X[at[at.length - 1]];
        for (const k of KISILER) if (!d.yiyen.includes(k.ad) && (X[k.ad] - yakin) * s > 1 && (X[t] - X[k.ad]) * s > 1)   // üstünden geçilen sütun
          c += `<path d="M${X[k.ad]} ${cy - 13}v26" stroke="${ZEMIN}" stroke-width="14"/>`;
        at.forEach((p, i) => { c += cizgi(X[p], i < at.length - 1 ? X[at[i + 1]] : X[t] - s * 20, at.slice(0, i + 1)); });
        c += oklar(X[t] - s * 6, s, at);
        // kutu: atanla hedef yönündeki ilk sütunun arası
        const sonraki = KISILER.map(k => X[k.ad]).filter(v => (v - yakin) * s > 1).sort((p, q) => (p - q) * s)[0];
        kx = yonler.size > 1 ? X[d.atan[0]] : (yakin + sonraki) / 2;
      }
      for (const p of d.atan) c += `<circle cx="${X[p]}" cy="${cy}" r="8" fill="${RENK[p]}"/>`;
    }
    kx = Math.min(W - kutuW / 2 - 2, Math.max(kutuW / 2 + 2, kx));
    const kren = d.atan.map(a => RENK[a]);
    let g = `<rect class="kutu" x="${kx - kutuW / 2}" y="${ust}" width="${kutuW}" height="${kutuH}" stroke="${kren[0]}" stroke-width="4"/>`;
    if (kren[1]) g += `<path d="M${kx} ${ust}H${kx + kutuW / 2}V${ust + kutuH}H${kx}" fill="none" stroke="${kren[1]}" stroke-width="4"/>`;
    g += `<text x="${kx}" y="${ust + kh / 2 + yazi * .32}" text-anchor="middle" font-size="${yazi}" fill="#101a19">${isim}</text>`;
    let pr = "";
    (d.parcalar || []).forEach((p, i) => {
      const py = ust + kh + i * ph, pw = kutuW - 16;
      pr += `<g class="parca" tabindex="0" role="button" data-no="${d.no}" data-p="${i}" aria-label="${d.ad}, ${i + 1}. parça: ${p.ad}"><rect class="kutu" x="${kx - pw / 2}" y="${py}" width="${pw}" height="${ph - 6}" stroke="#101a19" stroke-width="2"/><text x="${kx}" y="${py + ph / 2 + 2.5}" text-anchor="middle" font-size="${yazi - 2}" fill="#101a19">${i + 1}. ${p.ad}</text></g>`;
    });
    const kim = `${d.atan.join(" ve ")} attı, ${d.yiyen.join(" ve ")} yedi`;
    govde += n ? `<g class="diss-satir cok"><g class="govde" tabindex="0" role="button" data-no="${d.no}" aria-label="${isim}, tamamı. ${kim}">${c}${g}</g>${pr}</g>`
      : `<g class="diss-satir" tabindex="0" role="button" data-no="${d.no}" aria-label="${isim}. ${kim}">${c}${g}</g>`;
    y += satirH;
  }
  const H = y + 16;
  $("cizim").setAttribute("viewBox", `0 0 ${W} ${H}`);
  $("cizim").setAttribute("height", H);
  $("cizim").innerHTML = KISILER.map(k => `<path d="M${X[k.ad]} 0V${H}" stroke="${k.renk}" stroke-width="4" opacity=".38"/>`).join("") + govde;
}

function videoAc(no, p) {
  const d = DISLER.find(x => x.no === +no), kayit = p === undefined ? d : d.parcalar[p];
  $("oynat-b").textContent = p === undefined ? `${d.no}. ${d.ad}` : `${d.ad}: ${kayit.ad}`;
  $("oynat-kim").textContent = `Atan: ${d.atan.join(" ve ")}. Yiyen: ${d.yiyen.join(" ve ")}.`;
  const id = (kayit.video || "").match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/);
  $("oynat-video").innerHTML = id && kayit.yas ? "<p>YouTube bu videoya yaş sınırı koymuş, burada oynamıyor. Aşağıdan YouTube'da açabilirsin.</p>" : id ? `<iframe src="https://www.youtube-nocookie.com/embed/${id[1]}" title="${kayit.ad}" referrerpolicy="strict-origin-when-cross-origin" allow="fullscreen; encrypted-media" allowfullscreen></iframe>` : "<p>Video bekleniyor.</p>";
  $("youtube").hidden = !id;
  if (id) $("youtube").href = "https://www.youtube.com/watch?v=" + id[1];
  $("oynat").showModal();
}
const secilen = e => {
  const h = e.target.closest("[data-no]");
  if (h) { e.preventDefault(); videoAc(h.dataset.no, h.dataset.p); }
};
$("cizim").addEventListener("click", secilen);
$("cizim").addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") secilen(e); });
$("kapat").addEventListener("click", () => $("oynat").close());
$("oynat").addEventListener("close", () => { if (!$("oynat").open) $("oynat-video").innerHTML = ""; });

/* sayfalar */
const SAYFA = ["ana", "diss", "shadle", "kazan", "gonen"];
function goster(ad) {
  if (!SAYFA.includes(ad)) ad = "ana";
  for (const s of SAYFA) $(s).hidden = s !== ad;
  scrollTo(0, 0);
  if (ad === "diss") { haritaCiz(); mahzenBulundu(); }
  if (ad === "shadle") basla(true);
  if (ad === "gonen") Gonen.ac();
}
function git(ad) {
  goster(ad);
  try { history.pushState(null, "", ad === "ana" ? "#" : "#" + ad); } catch {}
  document.querySelector(`#${ad} .geri`)?.focus({ preventScroll: true });
}
document.querySelectorAll(".geri").forEach(b => b.addEventListener("click", () => git("ana")));
addEventListener("popstate", () => goster(location.hash.slice(1)));
let haritaEn = 0;
new ResizeObserver(() => { const w = $("harita").clientWidth; if (w && w !== haritaEn) { haritaEn = w; haritaCiz(); } }).observe($("harita"));   // kaydırma çubuğu çıkınca da yeniden çiz
if (SAYFA.includes(location.hash.slice(1))) goster(location.hash.slice(1));
