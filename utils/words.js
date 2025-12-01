// 5, 6, 7 harfli Türkçe kelimeler
export const WORDS = {
  5: [
    'kitap', 'kalem', 'çanta', 'şapka', 'yatak', 'perde', 'çiçek', 'köpek', 'balık', 'araba',
    'deniz', 'orman', 'şehir', 'banyo', 'fırın', 'radyo', 'yemek', 'kahve', 'ekmek', 'meyve',
    'sebze', 'maske', 'güneş', 'çocuk', 'bahçe', 'sokak', 'cadde', 'tarla', 'kayak', 'çamur',
    'tahta', 'tablo', 'sabah', 'akşam', 'bebek', 'başka', 'büyük', 'güzel', 'sıcak', 'soğuk',
    'temiz', 'hızlı', 'kolay', 'tatlı', 'kitap', 'kalem', 'çanta', 'şapka', 'yatak', 'perde'
  ],
  6: [
    'koltuk', 'defter', 'gözlük', 'yastık', 'otobüs', 'salata', 'kardeş', 'doktor', 'market', 'mağaza',
    'sinema', 'peynir', 'zeytin', 'elbise', 'gömlek', 'mutfak', 'çirkin', 'kapalı', 'koltuk', 'defter',
    'gözlük', 'yastık', 'otobüs', 'salata', 'kardeş', 'doktor', 'market', 'mağaza', 'sinema', 'peynir',
    'zeytin', 'elbise', 'gömlek', 'mutfak', 'çirkin', 'kapalı', 'koltuk', 'defter', 'gözlük', 'yastık',
    'otobüs', 'salata', 'kardeş', 'doktor', 'market', 'mağaza', 'sinema', 'peynir', 'zeytin', 'elbise'
  ],
  7: [
    'pencere', 'tuvalet', 'domates', 'arkadaş', 'öğrenci', 'hastane', 'tiyatro', 'mahalle', 'telefon', 'yumuşak',
    'pencere', 'tuvalet', 'domates', 'arkadaş', 'öğrenci', 'hastane', 'tiyatro', 'mahalle', 'telefon', 'yumuşak',
    'pencere', 'tuvalet', 'domates', 'arkadaş', 'öğrenci', 'hastane', 'tiyatro', 'mahalle', 'telefon', 'yumuşak',
    'pencere', 'tuvalet', 'domates', 'arkadaş', 'öğrenci', 'hastane', 'tiyatro', 'mahalle', 'telefon', 'yumuşak',
    'pencere', 'tuvalet', 'domates', 'arkadaş', 'öğrenci', 'hastane', 'tiyatro', 'mahalle', 'telefon', 'yumuşak'
  ]
};

// Rastgele kelime seç
export const getRandomWord = (length) => {
  const words = WORDS[length];
  if (!words || words.length === 0) {
    return '';
  }
  const randomIndex = Math.floor(Math.random() * words.length);
  return words[randomIndex];
};
