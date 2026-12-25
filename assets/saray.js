// Shado Lab ana sayfa. Metinleri değiştirmek için aşağıdaki listelere dokunmak yeterli.

// Kişi başına üç laf. Mumlar her yeniden yandığında sıradakine geçer.
const LAFLAR = {
  Can: [
    "Can, diplomanı beklerken üniversite mezun oldu.",
    "Can, topu attım. Daha cümlem bitmeden gittin.",
    "Can, top sende, sadakat sende, diploma kimde?"
  ],
  Aykut: [
    "Aykut, doydun mu diye soracaktım. Vazgeçtim.",
    "Aykut, kendi paranla aldığın bir şey söyle. Bekliyorum.",
    "Aykut, çimde seni kimse geçemiyor. Top da geçemiyor, keyif de."
  ],
  Ahmet: [
    "Ahmet, Ankara'dan mı bağlanıyorsun? Geçmiş olsun.",
    "Ahmet, bu diss'e de hileyle cevap verirsin sen.",
    "Ahmet, hile yapmadığın tek oyun saklambaç. Onda da Ankara'ya kaçtın."
  ],
  Ömer: [
    "Ömer, siteyi kedi yönetiyor, sen kumunu değiştiriyorsun.",
    "Ömer, sana diss attım. Toplantıdan çıkınca dönüş yaparsın.",
    "Ömer, kortta seni kimse yenemiyormuş. Ben yendim. Bir kere, yetti."
  ],
  Salih: [
    "Salih, sitende kırk üç keşif var. Biri de flow olsaydı.",
    "Salih, evin reisi Mino, vekili Ekin. Sen mama saatine bakıyorsun.",
    "Salih, cevap yazacaksan önce Ekin'den izin al, sonra Mino'dan."
  ],
  Kaan: [
    "Kaan, taş pidesin ama içinde malzeme yok.",
    "Kaan, Dota'da rakip seni raporlamıyor. Onların en iyi oyuncususun.",
    "Kaan, sana counter seçmeye gerek yok. Sen kendine yetiyorsun."
  ]
};

const KAPILAR = [
  { ad: "Shadle", git: "shadle", aralik: true, resim: "M34 100H52V118H34ZM58 100H76V118H58ZM34 126H52V144H34ZM58 126H76V144H58ZM34 152H52V170H34ZM58 152H76V170H58Z",
    not: "" },
  { ad: "Kara Kazan", git: "kazan", aralik: true, resim: "M36 128H84M40 128Q34 172 60 172Q86 172 80 128M46 174L42 182M74 174L78 182M52 114Q46 106 52 98M66 114Q60 104 66 94",
    not: "" },
  { ad: "Destroy Gönen", git: "gonen", aralik: true, resim: "M58 98L66 120L88 112L76 132L94 146L72 148L74 172L58 156L42 172L44 148L24 146L42 132L30 112L50 120Z",
    not: "" },
  { ad: "Fotoğraf arşivi", resim: "M30 116H44L50 106H70L76 116H90V160H30ZM60 124A13 13 0 1 0 60 150A13 13 0 1 0 60 124Z",
    not: "Kilitli. Dr. Shadoom anahtarı bir yere koydu, nereye koyduğunu unuttu." }
];

const DOSYALAR = [
  { ad: "Can", lakap: "Sahte diploma", suc: "Hâlâ üniversiteyi bitirememek.", ceza: "Müebbet öğrencilik" },
  { ad: "Aykut", lakap: "Poketop manyağı", suc: "Doyumsuz olmak.", ceza: "Ömür boyu tek porsiyon" },
  { ad: "Ahmet", lakap: "Osuran iskelet", suc: "Ankara'da yaşamak.", ceza: "Zaten çekiyor" },
  { ad: "Ömer", lakap: "Pembe tenis", suc: "Laboratuvarını bir kediye devretmek.", ceza: "Kediye el konulacak", yer: "https://tasolab.co/" },
  { ad: "Salih", lakap: "Zeus aura", suc: "Koltuğundan kalkmadan slime üretmek.", ceza: "Koltuk kamulaştırılacak", yer: "https://xalo-lab.github.io/" },
  { ad: "Kaan", lakap: "Taş pide", suc: "Dota 2'de kendi takımına rakip olmak.", ceza: "Fırına verilecek" }
];

const $ = id => document.getElementById(id);

/* ışınlar */
$("isinlar").innerHTML = Array.from({ length: 14 }, (_, i) => {
  const a = i / 14 * Math.PI * 2, b = a + Math.PI / 14, r = 320;
  return `<path d="M0 -30L${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r - 30).toFixed(1)}L${(Math.cos(b) * r).toFixed(1)} ${(Math.sin(b) * r - 30).toFixed(1)}Z"/>`;
}).join("");

/* mumlar: her diss bir mumu söndürür, altısı da sönünce ortalık kararır */
const mumlar = [...document.querySelectorAll(".mum")];
const SIRA = ["Salih", "Can", "Ömer", "Aykut", "Kaan", "Ahmet"];
const yanan = () => mumlar.filter(m => !m.classList.contains("sondu"));

const kacinci = {};

function dissle(ad) {
  const laf = LAFLAR[ad][(kacinci[ad] = (kacinci[ad] ?? -1) + 1) % LAFLAR[ad].length];
  const m = mumlar.find(x => x.dataset.kisi === ad), f = $("figur");
  m.classList.add("sondu"); Ses.cal("diss"); Ses.cal("mum");
  $("laf").textContent = laf;
  f.classList.remove("atti"); void f.getBoundingClientRect(); f.classList.add("atti");
  if (!yanan().length) {
    $("taht").classList.add("karanlik");
    $("laf").textContent = laf + " Mum kalmadı. Hüküm benim.";
    $("dissAt").textContent = "Mumları yak";
  }
}
function yak() {
  mumlar.forEach(m => m.classList.remove("sondu"));
  $("taht").classList.remove("karanlik");
  $("dissAt").textContent = "Diss at";
  $("laf").textContent = "Affettim sanmayın. Mum pahalı, yeniden yaktım.";
}
$("dissAt").addEventListener("click", () => {
  const y = yanan().map(m => m.dataset.kisi);
  y.length ? dissle(SIRA.find(a => y.includes(a))) : yak();
});
for (const m of mumlar) {
  const bas = () => { if (!yanan().length) yak(); else dissle(m.dataset.kisi); };
  m.addEventListener("click", bas);
  m.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); bas(); } });
}

/* kapılar */
$("sira").innerHTML = KAPILAR.map((k, i) => `
  <button type="button" class="kapi" data-i="${i}"><b>${k.ad}</b>
  <svg viewBox="0 0 120 264" aria-hidden="true">
    <path d="M2 264V72Q2 20 60 2Q118 20 118 72V264Z" fill="#101a19"/>
    ${k.aralik ? `<path d="M10 264V74Q10 28 60 11Q110 28 110 74V264Z" fill="#f4c542"/>` : ""}
    <g class="kanat"><g ${k.aralik ? `transform="translate(10 0) scale(.8 1)"` : `transform="translate(10 0)"`}>
      <path d="M0 264V74Q0 28 50 11Q100 28 100 74V264Z" fill="${k.aralik ? "#a3231d" : "#5f7771"}"/>
      <path d="M25 264V24M50 264V11M75 264V24" stroke="#101a19" stroke-width="2.5"/>
      <path d="M0 62H100V76H0ZM0 214H100V228H0Z" fill="#33443f" stroke="#101a19" stroke-width="2.5"/>
      <g transform="translate(-10 0)"><path d="${k.resim}" fill="none" stroke="#101a19" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="${k.resim}" fill="none" stroke="#f0e6c4" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/></g>
      ${k.aralik ? `<circle cx="88" cy="190" r="6" fill="#c9973a" stroke="#101a19" stroke-width="2.5"/>` :
      `<path d="M42 208V196A8 8 0 0 1 58 196V208" fill="none" stroke="#101a19" stroke-width="5"/><path d="M36 206H64V230H36Z" fill="#c9973a" stroke="#101a19" stroke-width="2.5"/><circle cx="50" cy="217" r="3.4" fill="#101a19"/>`}
    </g></g>
  </svg></button>`).join("");
$("sira").addEventListener("click", e => {
  const d = e.target.closest(".kapi"); if (!d) return;
  Ses.cal(KAPILAR[d.dataset.i].git ? "kapak" : "tok");
  if (KAPILAR[d.dataset.i].git) { git(KAPILAR[d.dataset.i].git); return; }
  d.classList.remove("zorla"); void d.offsetWidth; d.classList.add("zorla");
  $("kapiNotu").textContent = KAPILAR[d.dataset.i].ad + ". " + KAPILAR[d.dataset.i].not;
});

/* düşman dosyaları */
$("dosyalar").innerHTML = DOSYALAR.map(d => `
  <li><div><h3>${d.ad}</h3><p class="lakap">${d.lakap}</p></div>
    <p class="metin"><b>Suçu:</b> ${d.suc}${d.yer ? ` <a href="${d.yer}">Suç mahalline git</a>` : ""}</p>
    <p class="muhurlu"><span>Cezası:</span> ${d.ceza}</p></li>`).join("");
