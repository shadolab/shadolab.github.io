// Mahzen: Diss Haritası'nın girişi kapıların dibinde, sisin altında. Hiçbir yerde adı geçmez, bakan bulur.
const mahzenBiliniyor = () => { try { return localStorage.getItem("shado-mahzen") === "1"; } catch { return false; } };
const mahzenBulundu = () => { try { localStorage.setItem("shado-mahzen", "1"); } catch {} };
(() => {
  const kutu = $("mahzen"), svg = $("sis"), N = 34, G = 420, Y = 210;
  svg.setAttribute("viewBox", `0 0 ${G} ${Y}`);
  const t = Array.from({ length: N }, (_, i) => {
    const s = i / N * 6.283 * 5, u = Math.sqrt((i + .5) / N);
    return { x: G / 2 + Math.cos(s) * u * 172, y: Y / 2 + 12 + Math.sin(s) * u * 66, r: 34 + (i * 7) % 15, dx: 0, dy: 0, vx: 0, vy: 0, f: i };
  });
  const c = r => t.map(() => `<circle r="${r}"/>`).join("");
  svg.innerHTML = `<g fill="#101a19">${c(0)}</g><g fill="#9fc4b2">${c(0)}</g><g fill="none" stroke="#6f9c89" stroke-width="4" stroke-linecap="round">${t.map(() => "<path/>").join("")}</g>`;
  const [dis, ic, kiv] = [...svg.children].map(g => [...g.children]);
  const sakin = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let son = 0, kare = 0, itme = -1e9, gorunur = false;
  function ciz(z) {
    const dt = Math.min(.04, (z - son) / 1000 || .016); son = z;
    const don = z - itme > 2600 ? 1.1 : .12;            // dokunuş kesilince sis yavaşça geri gelir
    t.forEach((b, i) => {
      b.vx += -b.dx * don * dt * 2.2; b.vy += -b.dy * don * dt * 2.2;
      const s = Math.exp(-dt * 2.6); b.vx *= s; b.vy *= s; b.dx += b.vx * dt; b.dy += b.vy * dt;
      const x = b.x + b.dx + (sakin ? 0 : Math.sin(z / 1900 + b.f) * 6), y = b.y + b.dy + (sakin ? 0 : Math.cos(z / 2300 + b.f * 1.7) * 4);
      for (const [e, ek] of [[dis[i], 4], [ic[i], 0]]) { e.setAttribute("cx", x.toFixed(1)); e.setAttribute("cy", y.toFixed(1)); e.setAttribute("r", b.r + ek); }
      kiv[i].setAttribute("d", i % 2 ? "" : `M${(x - 14).toFixed(1)} ${(y + 6).toFixed(1)}a15 15 0 1 1 20 9`);
    });
    kare = gorunur ? requestAnimationFrame(ciz) : 0;
  }
  function it(e, guc) {
    const k = svg.getBoundingClientRect(), x = (e.clientX - k.left) / k.width * G, y = (e.clientY - k.top) / k.height * Y;
    for (const b of t) {
      const ux = b.x + b.dx - x, uy = b.y + b.dy - y, u = Math.hypot(ux, uy) || 1;
      if (u < 95) { const h = (1 - u / 95) * guc; b.vx += ux / u * h; b.vy += uy / u * h * .8; }
    }
    itme = performance.now();
  }
  kutu.addEventListener("pointermove", e => it(e, 150));
  kutu.addEventListener("pointerdown", e => it(e, 520));
  // Sis kapağın üstündeyken tıklama sise gider; önce dağıtmak gerekir.
  const acikMi = () => { const o = t.filter(b => Math.hypot(b.x + b.dx - G / 2, (b.y + b.dy - Y / 2 - 12) * 1.6) < 62).length; return o <= 3; };
  $("kapak").addEventListener("click", e => {
    if (e.detail && !acikMi()) return;                 // klavyeyle gelen doğrudan açar
    if (kutu.classList.contains("acildi")) return;
    kutu.classList.add("acildi"); Ses.cal("kapak"); itme = performance.now() + 4000;
    setTimeout(() => { git("diss"); kutu.classList.remove("acildi"); }, sakin ? 0 : 750);
  });
  new IntersectionObserver(l => { gorunur = l[0].isIntersecting; if (gorunur && !kare) { son = performance.now(); kare = requestAnimationFrame(ciz); } }).observe(kutu);
})();
