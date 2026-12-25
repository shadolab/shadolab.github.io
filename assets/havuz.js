// Shadle havuzu. Yeni kayıt eklemek için uygun listeye bir satır yaz.
// tur: İnsan, Kedi, Köpek, Mekân, Oyun, Site. kime: bağlı olduğu kişiler. cins: Erkek, Dişi ya da Yok.
// yer: semt listesi, birden fazla olabilir. "Her yer" her semtle kısmen tutar. Bilinmeyeni yazma, oyunda "?" çıkar.
// Parantez içi harf sayısına girmez. Site herkese açık: sokak, bina, kat ve soyadı yazılmaz.
const YAKA = { Kozyatağı: "Anadolu", Erenköy: "Anadolu", Kartal: "Anadolu", Hasanpaşa: "Anadolu", Yeldeğirmeni: "Anadolu", Üsküdar: "Anadolu", Çeliktepe: "Avrupa" };
const HAVUZ = [
  { ad: "Sinan", tur: "İnsan", kime: ["Sinan"], cins: "Erkek", yer: ["Her yer"] },
  { ad: "Can", tur: "İnsan", kime: ["Can"], cins: "Erkek", yer: ["Çeliktepe"] },
  { ad: "Salih", tur: "İnsan", kime: ["Salih"], cins: "Erkek", yer: ["Hasanpaşa"] },
  { ad: "Ömer", tur: "İnsan", kime: ["Ömer"], cins: "Erkek", yer: ["Kozyatağı"] },
  { ad: "Aykut", tur: "İnsan", kime: ["Aykut"], cins: "Erkek", yer: ["Erenköy", "Kartal", "Gönen"] },
  { ad: "Kaan", tur: "İnsan", kime: ["Kaan"], cins: "Erkek", yer: ["Üsküdar"] },
  { ad: "Ahmet", tur: "İnsan", kime: ["Ahmet"], cins: "Erkek", yer: ["Ankara"] },
  { ad: "Ekin", tur: "İnsan", kime: ["Salih"], cins: "Dişi", yer: ["Hasanpaşa"] },
  { ad: "Alara", tur: "İnsan", kime: ["Sinan"], cins: "Dişi", yer: ["Erenköy"] },
  { ad: "Yaren", tur: "İnsan", kime: ["Ekin", "Salih"], cins: "Dişi", yer: ["Yeldeğirmeni"] },
  { ad: "Gamze", tur: "İnsan", kime: ["Ekin", "Salih"], cins: "Dişi", yer: ["Yeldeğirmeni"] },

  { ad: "Taşo", tur: "Kedi", kime: ["Ömer"], cins: "Erkek", yer: ["Kozyatağı"] },
  { ad: "Mino", tur: "Kedi", kime: ["Salih"], cins: "Erkek", yer: ["Hasanpaşa"] },
  { ad: "Fibi", tur: "Kedi", kime: ["Can"], cins: "Dişi", yer: ["Çeliktepe"] },
  { ad: "Alice", tur: "Köpek", kime: ["Ahmet"], cins: "Dişi", yer: ["Ankara"] },

  { ad: "Gönen", tur: "Mekân", kime: ["Herkes"], cins: "Yok", yer: ["Gönen"] },
  { ad: "Kartal (Aykut'un evi)", tur: "Mekân", kime: ["Aykut"], cins: "Yok", yer: ["Kartal"] },
  { ad: "Kozyatağı (Ömer'in evi)", tur: "Mekân", kime: ["Ömer"], cins: "Yok", yer: ["Kozyatağı"] },
  { ad: "Hasanpaşa (Salih'le Ekin'in evi)", tur: "Mekân", kime: ["Ekin", "Salih"], cins: "Yok", yer: ["Hasanpaşa"] },
  { ad: "Üsküdar (Kaan'ın evi)", tur: "Mekân", kime: ["Kaan"], cins: "Yok", yer: ["Üsküdar"] },
  { ad: "Çeliktepe (Can'ın evi)", tur: "Mekân", kime: ["Can"], cins: "Yok", yer: ["Çeliktepe"] },
  { ad: "Her yer (Sinan'ın evi)", tur: "Mekân", kime: ["Sinan"], cins: "Yok", yer: ["Her yer"] },

  { ad: "Dota 2", tur: "Oyun", kime: ["Herkes"], cins: "Yok", yer: ["İnternet"] },
  { ad: "Counter-Strike", tur: "Oyun", kime: ["Herkes"], cins: "Yok", yer: ["İnternet"] },
  { ad: "Rocket League", tur: "Oyun", kime: ["Herkes"], cins: "Yok", yer: ["İnternet"] },

  { ad: "Tenis", tur: "Oyun", kime: ["Ömer"], cins: "Yok", yer: ["Her yer"] },
  { ad: "Batak", tur: "Oyun", kime: ["Herkes"], cins: "Yok", yer: ["Her yer"] },
  { ad: "Jenga", tur: "Oyun", kime: ["Herkes"], cins: "Yok", yer: ["Her yer"] },

  { ad: "Taşolab", tur: "Site", kime: ["Ömer"], cins: "Yok", yer: ["İnternet"] },
  { ad: "XALO LAB", tur: "Site", kime: ["Salih"], cins: "Yok", yer: ["İnternet"] },
  { ad: "Shado Lab", tur: "Site", kime: ["Sinan"], cins: "Yok", yer: ["İnternet"] }
];
