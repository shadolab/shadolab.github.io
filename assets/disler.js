// Diss listesi. Numaralar sıraya göre kendiliğinden verilir, yeni diss'i olması gereken yere eklemek yeter.
// yas: YouTube yaş sınırı koyduysa true; video sitede oynamaz, YouTube'a yönlendirilir.
// video: YouTube linki. Boşsa pencerede "Video bekleniyor" yazar. atan ve yiyen birden fazla kişi olabilir.
const KISILER = [
  { ad: "Can", renk: "#1d4ed8" },
  { ad: "Sinan", renk: "#101a19", tac: true },
  { ad: "Salih", renk: "#6b21a8" },
  { ad: "FÖŞ", renk: "#b3209f" }        // Ömer
];
const DISLER = [
  { ad: "İyi geceler", atan: ["Sinan"], yiyen: ["Can"], video: "https://youtu.be/QsHUt6M_6SI" },
  { ad: "Predominant", atan: ["Sinan"], yiyen: ["Can"], video: "https://youtu.be/Jai9MLqyTxk" },
  { ad: "Acıkmıştım", atan: ["Sinan"], yiyen: ["Can"], video: "https://youtu.be/8BHIYLqKliE" },
  { ad: "Memento mori", atan: ["Sinan"], yiyen: ["Can"], video: "https://youtu.be/jzZQHISF_ZI" },
  { ad: "The Malih", atan: ["Can", "Sinan"], yiyen: ["Salih"], video: "https://youtu.be/TllMVcRxG5U" },
  { ad: "Yosma", atan: ["Salih"], yiyen: ["Can"], video: "" },
  { ad: "Sünnet Derin", atan: ["Salih"], yiyen: ["Sinan"], video: "https://youtu.be/igbJOlaIflQ" },
  { ad: "Space Journey", atan: ["Sinan"], yiyen: ["Can", "Salih"], video: "https://youtu.be/G_W0L4nIfD4" },
  { ad: "Shade", atan: ["Sinan"], yiyen: ["Salih"], video: "https://youtu.be/nQ1VZIGK_sY", parcalar: [
    { ad: "Yüzsüzlük", video: "https://youtu.be/oWd8Bj33lyo" },
    { ad: "Kibir", video: "https://youtu.be/KMrJDSyhDPg", yas: true },
    { ad: "Mukadderat", video: "https://youtu.be/75vfxNOU_6w" }] },
  { ad: "Projekt Köln", atan: ["Sinan"], yiyen: ["Can", "Salih"], video: "https://youtu.be/1SgZOlX2QV8" },
  { ad: "Halat", atan: ["Sinan", "Salih"], yiyen: ["Can"], video: "https://youtu.be/pFiWotVJ_ms" },
  { ad: "AI Slop", atan: ["Salih"], yiyen: ["Sinan"], video: "" },
  { ad: "Yeter", atan: ["Salih"], yiyen: ["Sinan"], video: "https://youtu.be/rnyxk6Wd3_4" },
  { ad: "Ömbo", atan: ["Salih"], yiyen: ["FÖŞ"], video: "" },
  { ad: "Kaniş", atan: ["Salih"], yiyen: ["Can"], video: "https://youtu.be/FU96lFiEw3c" },
  { ad: "He Is Back", atan: ["Sinan"], yiyen: ["Salih", "FÖŞ"], video: "https://youtu.be/UEGNJJ_2Z-0" }
].map((d, i) => ({ no: i + 1, ...d }));
