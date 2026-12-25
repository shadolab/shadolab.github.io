// Kara Kazan. Her satır: ad | simge | söz. Tarifler aşağıda: A + B = C. Sırası önemsiz.
// Simge "@" ile başlıyorsa kafalar.js'teki çizimdir.
const MADDELER = `
Su|💧|
Ateş|🔥|
Toprak|🟤|
Hava|🌬️|
Buhar|♨️|
Çamur|🟫|
Lav|🌋|
Duman|💨|Tanıdık bir koku.
Bulut|☁️|
Toz|✨|XALO LAB'dan kalan.
Taş|🪨|
Metal|⚙️|
Yağmur|🌧️|
Şimşek|⚡|
Bitki|🌿|
Ağaç|🌳|
Odun|🪵|
Tuğla|🧱|
Ev|🏠|
Hayat|🧬|
İnsan|🧍|Hata burada başladı.
Hayvan|🐾|
Balık|🐟|
Kedi|🐈|Asıl patron.
Köpek|🐕|
Kuş|🐦|
Deniz|🌊|
Karadeniz|⛈️|Yine yağmurlu.
Hamsi|🐠|Uşağum, bu balık değil, karakter.
Trabzon|⛰️|Ömer'in fabrika ayarları.
Fındık|🌰|
Çay|🫖|
Kemençe|🎻|
Horon|🕺|Ömer'in beyaz yakası terledi.
Hamsili pilav|🍲|Gönen pirinci, Trabzon hamsisi. Barış yemeği.
Elektrik|🔌|
Ses|🔊|
Müzik|🎵|
Mikrofon|🎤|Hüküm aracı.
Bilgisayar|💻|
İnternet|🌐|
Araba|🚗|
Kâğıt|📄|
Üniversite|🎓|Girişi var, çıkışını Can'a sorma.
Diploma|📜|
Para|💰|
Öfke|😡|
Silah|🔫|
Oyun|🎮|
Dota 2|🛡️|
Counter-Strike|💣|
Rocket League|🚀|
Hile|🃏|
Top|⚽|Can bunu gördü.
Çimen|🌱|
Tenis|🎾|Ömer'in ikinci ofisi.
Ayaklı pota|🏀|Ortak kasada hâlâ yüzde kırk dört.
Ofis|🏢|
Ankara|🏛️|İki ofis yan yana gelince olan şey.
Pide|🫓|
Taş pide|🍕|
Pirinç|🍚|
Gönen|🏞️|Her şeyin başladığı yer.
Mangal|🍖|Ben yakarım, siz izlersiniz.
Kartal'daki ev|🦅|Teras, deniz, batak.
Batak|🂡|
Sanat|🎨|
Sinema|🎬|
Aşk|❤️|
Karanlık|🌑|
Karanlık sanatlar|🔮|
Sinan|@Sinan|Dumanlı melankoli.
Can|@Can|Sahte diploma.
Salih|@Salih|Zeus aura.
Ömer|@Ömer|Pembe tenis.
Aykut|@Aykut|Poketop manyağı.
Kaan|@Kaan|Taş pide.
Ahmet|@Ahmet|Osuran iskelet.
Sinek|🪰|Sinek Ahmet.
Ekin|@Ekin|Salih'in evindeki sanat yönetmeni.
Alara|@Alara|Doktorun tek zaafı.
Yaren ve Gamze|👯|Ekin'in kurmay heyeti.
Taşo|@Taşo|Denetim müdürü.
Mino|@Mino|Evin reisi.
Fibi|@Fibi|Evin tek mezunu.
Nişan|💍|
Kedi kölesi|🧎|Mama saati geçmiş.
Evin yönetimi|👑|Kararlar oy birliğiyle. Salih'in oyu yok.
Mutlu aile tablosu|🖼️|Ortada reis, yanında vekili, altta Salih.
Diss track|💿|Her şey bunun içindi.
Cevap diss'i|📼|Salih de denedi.
İyi geceler|🌙|İlk diss. Can hâlâ uyuyor.
Shade|🕶️|Üç perde: Yüzsüzlük, Kibir, Mukadderat.
He Is Back|🔙|Hem Salih'e hem Ömer'e.
Hamsimobil|🚙|Yakıtı mısır unu, kornası kemençe.
Getir oyunu|🦴|Topu attık. Can hâlâ dönmedi.
Geçilmez savunma|🧱|Çimde kimse geçemiyor. Herkes şikâyetçi.
Şikâyet|📢|Konu: Aykut. Yine.
Yenilmez Ömer|🏆|Kendi aramızda onu kimse yenemedi. Bir kişi hariç.
O maç|🥇|Sinan 1, Ömer 0. Rövanşı olmayacak.
Gümüş madalya|🥈|Onca turnuva, bir gümüş. Altını sorma.
Alice|@Alice|Ahmet'in köpeği. Evde hile yapmayan tek canlı.
Hile açık|👁️|Duvarın arkasını görüyor. Yine öldü.
Yarım ayin|🕯️|Bir kişi eksik. Baş harfi S olsa iyi olurdu.
SSS ayini|🔺|Ne çağırdıklarını kendileri de bilmiyor.
34. kat|🌆|Aykut'un terası. Bütün İstanbul ayağının altında.
Sahte diploma|🧾|Can dokununca mürekkebi aktı.
Müebbet öğrencilik|⛓️|Ders kaydı açıldı. Yine.
Toplantı|📊|
Mail olabilirdi|📧|Ömer bunu yarım saat sundu.
Baba parası|🏦|
Doyumsuzluk|🍽️|Bir porsiyon daha.
Feed|💀|0/17/2.
Osuruk|🤢|
Patlama|💥|Ankara'dan duyuldu.
Yıkılmış Gönen|🏜️|Destroy Gönen, çok yakında.
Slime|🟢|
XALO LAB|🟨|
Taşolab|🐱|
Dr. Shadoom|🧙|Kazanı başından beri o karıştırıyordu.
Shado Lab|🚪|Şu an içindesin.
Harabe|🪦|Diğer laboratuvarlar. Hatırlayan yok.
Suç|🚨|
Düşman dosyası|🗂️|
Hüküm|⚖️|İtiraz yolu kapalı.
`.trim().split("\n").map(s => { const [ad, simge, soz] = s.split("|"); return { ad, simge, soz }; });

const TARIF_METNI = `
Su + Ateş = Buhar
Su + Toprak = Çamur
Ateş + Toprak = Lav
Ateş + Hava = Duman
Su + Hava = Bulut
Toprak + Hava = Toz
Lav + Su = Taş
Lav + Hava = Taş
Taş + Ateş = Metal
Bulut + Su = Yağmur
Bulut + Ateş = Şimşek
Bulut + Metal = Şimşek
Bulut + Bulut = Şimşek
Yağmur + Toprak = Bitki
Bitki + Toprak = Ağaç
Ağaç + Metal = Odun
Çamur + Ateş = Tuğla
Çamur + Şimşek = Hayat
Hayat + Toprak = İnsan
Hayat + Çamur = İnsan
Hayat + Bitki = Hayvan
Hayat + Ağaç = Hayvan
Hayat + Su = Balık
Hayvan + Ev = Kedi
Hayvan + İnsan = Köpek
Hayvan + Hava = Kuş
Su + Su = Deniz
Deniz + Hayat = Balık
Deniz + Bulut = Karadeniz
Deniz + Yağmur = Karadeniz
Karadeniz + Balık = Hamsi
Deniz + Balık = Hamsi
Karadeniz + Ev = Trabzon
Hamsi + Ev = Trabzon
Karadeniz + Ağaç = Fındık
Trabzon + Ağaç = Fındık
Karadeniz + Bitki = Çay
Trabzon + Bitki = Çay
Trabzon + Müzik = Kemençe
Hamsi + Müzik = Kemençe
Ömer + Kemençe = Horon
Ömer + Trabzon = Horon
Hamsi + Pirinç = Hamsili pilav
Metal + Şimşek = Elektrik
Hava + Elektrik = Ses
Ses + Metal = Mikrofon
Ses + Elektrik = Müzik
Ses + İnsan = Müzik
Mikrofon + Ses = Müzik
Bilgisayar + Bilgisayar = İnternet
Odun + Su = Kâğıt
Üniversite + Kâğıt = Diploma
Metal + İnsan = Para
Kâğıt + Metal = Para
İnsan + Ateş = Öfke
Metal + Öfke = Silah
Bilgisayar + İnsan = Oyun
Oyun + Öfke = Dota 2
Oyun + Silah = Counter-Strike
Oyun + Araba = Rocket League
Oyun + İnternet = Hile
Oyun + Hava = Top
Top + Metal = Ayaklı pota
Ev + Bilgisayar = Ofis
Ofis + Ofis = Ankara
Pide + Taş = Taş pide
Bitki + Su = Pirinç
Pirinç + Ev = Gönen
Pirinç + İnsan = Gönen
Gönen + Ateş = Mangal
Gönen + Duman = Mangal
Kuş + Ev = Kartal'daki ev
Aykut + Ev = 34. kat
Kartal'daki ev + Aykut = 34. kat
Ahmet + Köpek = Alice
Ahmet + Oyun = Hile açık
Ahmet + Hile = Hile açık
Ahmet + Counter-Strike = Hile açık
Sinan + Salih = Yarım ayin
Sinan + Can = Yarım ayin
Salih + Can = Yarım ayin
Yarım ayin + Sinan = SSS ayini
Yarım ayin + Salih = SSS ayini
Yarım ayin + Can = SSS ayini
Yarım ayin + Karanlık = SSS ayini
Kartal'daki ev + Oyun = Batak
İnsan + Çamur = Sanat
Sanat + Elektrik = Sinema
İnsan + İnsan = Aşk
Duman + Duman = Karanlık
Karanlık + Sanat = Karanlık sanatlar
İnsan + Duman = Sinan
İnsan + Köpek = Can
İnsan + Şimşek = Salih
İnsan + Ofis = Ömer
İnsan + Trabzon = Ömer
İnsan + Hamsi = Ömer
İnsan + Para = Aykut
İnsan + Taş pide = Kaan
İnsan + Pide = Kaan
İnsan + Hile = Ahmet
İnsan + Ankara = Ahmet
İnsan + Sinema = Ekin
İnsan + Karanlık = Sinan
Salih + Aşk = Ekin
Sinan + Aşk = Alara
Ekin + İnsan = Yaren ve Gamze
Ömer + Kedi = Taşo
Salih + Kedi = Mino
Can + Kedi = Fibi
Salih + Ekin = Nişan
Salih + Mino = Kedi kölesi
Ekin + Mino = Evin yönetimi
Nişan + Mino = Mutlu aile tablosu
Kedi kölesi + Ekin = Mutlu aile tablosu
Evin yönetimi + Salih = Mutlu aile tablosu
Sinan + Mikrofon = Diss track
Salih + Mikrofon = Cevap diss'i
Diss track + Can = İyi geceler
Diss track + Salih = Shade
Diss track + Ömer = He Is Back
Ömer + Araba = Hamsimobil
Hamsi + Araba = Hamsimobil
Can + Top = Getir oyunu
Köpek + Top = Getir oyunu
Can + Diploma = Sahte diploma
Can + Üniversite = Müebbet öğrencilik
Ömer + Ofis = Toplantı
Toplantı + Toplantı = Mail olabilirdi
Toplantı + İnternet = Mail olabilirdi
Aykut + Para = Baba parası
Aykut + Mangal = Doyumsuzluk
Aykut + Pide = Doyumsuzluk
Kaan + Dota 2 = Feed
Ahmet + Hava = Osuruk
Ahmet + Hayvan = Sinek
Ahmet + Kuş = Sinek
Osuruk + Ateş = Patlama
Silah + Ateş = Patlama
Gönen + Patlama = Yıkılmış Gönen
Gönen + Dr. Shadoom = Yıkılmış Gönen
Çamur + Hayvan = Slime
Salih + Slime = XALO LAB
Salih + Bilgisayar = XALO LAB
Taşo + Bilgisayar = Taşolab
Sinan + Karanlık sanatlar = Dr. Shadoom
Dr. Shadoom + Bilgisayar = Shado Lab
Dr. Shadoom + Ev = Shado Lab
Dr. Shadoom + XALO LAB = Harabe
Dr. Shadoom + Taşolab = Harabe
XALO LAB + Ateş = Harabe
Taşolab + Ateş = Harabe
İnsan + Silah = Suç
Hile + Para = Suç
Suç + Kâğıt = Düşman dosyası
Dr. Shadoom + Suç = Hüküm
Dr. Shadoom + Mikrofon = Hüküm
Çamur + Hava = Hayat
Toz + Su = Çamur
Hayat + Hayat = Hayvan
Hayat + Hava = Kuş
Tuğla + Tuğla = Ev
Tuğla + Odun = Ev
Tuğla + İnsan = Ev
Ağaç + Ateş = Odun
Ağaç + İnsan = Odun
Elektrik + Metal = Bilgisayar
Elektrik + İnsan = Bilgisayar
Buhar + Metal = Araba
Metal + Metal = Araba
İnsan + Hava = Osuruk
İnsan + Osuruk = Ahmet
İnsan + Karadeniz = Ömer
İnsan + Top = Can
Ev + Kâğıt = Üniversite
İnsan + Kâğıt = Üniversite
Bitki + Ateş = Pide
Bitki + Bitki = Çimen
Çimen + Hava = Top
İnsan + Çimen = Top
Top + Odun = Tenis
Aykut + Top = Geçilmez savunma
Aykut + Çimen = Geçilmez savunma
Aykut + Tuğla = Geçilmez savunma
Geçilmez savunma + İnsan = Şikâyet
Geçilmez savunma + Top = Şikâyet
Ömer + Tenis = Yenilmez Ömer
Ömer + Top = Yenilmez Ömer
Sinan + Yenilmez Ömer = O maç
Sinan + Tenis = O maç
Yenilmez Ömer + Metal = Gümüş madalya
Yenilmez Ömer + İnsan = Gümüş madalya
`.trim().split("\n");
const anahtarla = (a, b) => [a, b].sort().join("+");
const TARIFLER = new Map(TARIF_METNI.map(s => { const [sol, c] = s.split(" = "), [a, b] = sol.split(" + "); return [anahtarla(a, b), { a, b, c }]; }));
