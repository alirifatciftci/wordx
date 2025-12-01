# WordX - Türkçe Kelime Bulmaca Oyunu

WordX, Wordle benzeri bir kelime bulmaca oyunudur. Türkçe karakter desteği ile 5, 6 ve 7 harfli kelimelerle oynanabilen eğlenceli bir mobil oyun.

## 🎮 Özellikler

- **Türkçe Klavye Desteği**: Ç, Ğ, İ, Ö, Ş, Ü gibi Türkçe karakterler için özel klavye düzeni
- **Çoklu Kelime Uzunluğu**: 5, 6 ve 7 harfli kelimelerle oynama imkanı
- **Seviye Sistemi**: Candy Crush tarzı seviye ilerleme sistemi
- **Görsel Geri Bildirim**: 
  - 🟢 Yeşil: Doğru harf, doğru konum
  - 🟡 Sarı: Doğru harf, yanlış konum
  - ⚪ Gri: Harf kelimede yok
- **Animasyonlar**: Harf harf renklendirme animasyonları ve seviye geçiş efektleri
- **Türkçe Karakter Desteği**: ı/I, i/İ gibi Türkçe karakterlerin doğru şekilde işlenmesi

## 📱 Teknolojiler

- **React Native**: Mobil uygulama geliştirme framework'ü
- **Expo**: Geliştirme ve test ortamı
- **Expo SDK 54**: En son Expo sürümü

## 🚀 Kurulum

### Gereksinimler

- Node.js (v14 veya üzeri)
- npm veya yarn
- Expo CLI
- Expo Go uygulaması (iOS/Android cihazınızda)

### Adımlar

1. Projeyi klonlayın:
```bash
git clone https://github.com/alirifatciftci/wordx.git
cd wordx
```

2. Bağımlılıkları yükleyin:
```bash
npm install
```

3. Uygulamayı başlatın:
```bash
npx expo start
```

4. Expo Go uygulamasını kullanarak QR kodu tarayın veya:
   - iOS için: `npm run ios`
   - Android için: `npm run android`
   - Web için: `npm run web`

## 🎯 Nasıl Oynanır?

1. **Seviye Seçimi**: Ana ekrandan bir seviye seçin
2. **Kelime Tahmini**: Klavyeyi kullanarak kelime tahmin edin
3. **Geri Bildirim**: Her tahminden sonra kutucuklar renklenir:
   - Yeşil kutucuk: Harf doğru ve doğru yerde
   - Sarı kutucuk: Harf doğru ama yanlış yerde
   - Gri kutucuk: Harf kelimede yok
4. **Kazanma**: 6 deneme hakkınız var. Doğru kelimeyi bulun ve bir sonraki seviyeye geçin!

## 📁 Proje Yapısı

```
wordx/
├── App.js                 # Ana uygulama bileşeni
├── components/
│   ├── GameBoard.js      # Oyun tahtası bileşeni
│   ├── Keyboard.js        # Sanal klavye bileşeni
│   └── LevelSelect.js    # Seviye seçim ekranı
├── utils/
│   └── words.js          # Kelime listesi ve yardımcı fonksiyonlar
├── assets/
│   └── images/           # Görsel dosyalar
└── package.json          # Proje bağımlılıkları
```

## 🎨 Özellikler Detayı

### Türkçe Karakter Desteği
Oyun, Türkçe karakterlerin doğru şekilde işlenmesi için özel normalizasyon fonksiyonları kullanır:
- `turkishToUpperCase()`: Türkçe büyük harf dönüşümü
- `turkishToLowerCase()`: Türkçe küçük harf dönüşümü
- `normalizeTurkish()`: Karakter karşılaştırması için normalizasyon

### Seviye Sistemi
- Her seviye farklı kelime uzunluğu içerir
- Tamamlanan seviyeler kilitlenir ve işaretlenir
- Yeni seviyeler animasyonlu geçişlerle açılır

### Animasyonlar
- Harf harf renklendirme animasyonları
- Seviye geçiş animasyonları
- Yumuşak ve akıcı kullanıcı deneyimi

## 📝 Lisans

Bu proje özel bir projedir.

## 👤 Geliştirici

**Ali Rıfat Çiftçi**
- GitHub: [@alirifatciftci](https://github.com/alirifatciftci)

## 🤝 Katkıda Bulunma

Katkılarınızı bekliyoruz! Lütfen önce bir issue açın veya pull request gönderin.

## 📧 İletişim

Sorularınız veya önerileriniz için GitHub üzerinden iletişime geçebilirsiniz.

---

⭐ Bu projeyi beğendiyseniz yıldız vermeyi unutmayın!

