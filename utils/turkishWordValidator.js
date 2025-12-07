// Türkçe Kelime Doğrulayıcı - Hibrit Sistem
// Küçük sık kullanılan kelime listesi + TDK API fallback

// Sık kullanılan Türkçe kelimeler (kod şişmesin diye sadece en yaygınlar)
const COMMON_WORDS = new Set([
    // 3 harfli
    'ANA', 'ARA', 'ATA', 'BAL', 'BAŞ', 'BEN', 'BİR', 'BİZ', 'BOŞ', 'BUZ',
    'CAN', 'CAM', 'DAL', 'DAR', 'DEN', 'DIŞ', 'DİL', 'DİŞ', 'DOK', 'DÖN',
    'EKİ', 'ELİ', 'ERİ', 'ESİ', 'FAL', 'FEN', 'GAZ', 'GEL', 'GİT', 'GÖK',
    'GÖZ', 'GÜL', 'GÜN', 'HAK', 'HAL', 'HER', 'İÇİ', 'İKİ', 'İLE', 'İŞİ',
    'KAL', 'KAN', 'KAR', 'KAT', 'KEL', 'KES', 'KIR', 'KIZ', 'KOL', 'KOY',
    'KUL', 'KUŞ', 'LAF', 'MAL', 'MOR', 'NAR', 'NEM', 'ODA', 'OKU', 'ONA',
    'ONU', 'OYA', 'SAÇ', 'SAL', 'SAN', 'SAR', 'SAT', 'SEN', 'SES', 'SEV',
    'SIR', 'SİL', 'SİZ', 'SOL', 'SON', 'SOR', 'SOY', 'SÖZ', 'SUS', 'TAM',
    'TAN', 'TAŞ', 'TAT', 'TEK', 'TEN', 'TER', 'TOP', 'TUZ', 'TÜM', 'TÜR',
    'UNU', 'UZA', 'VAR', 'VER', 'VUR', 'YAK', 'YAN', 'YAP', 'YAR', 'YAŞ',
    'YAT', 'YAZ', 'YEK', 'YEM', 'YEN', 'YER', 'YEŞ', 'YOK', 'YOL', 'YÜZ',
    'ZAR', 'ZOR', 'ACI', 'ADI', 'AFİ', 'AHİ', 'AKI', 'ALI', 'AMI', 'ANI',
    // 4 harfli
    'ADAM', 'AKIL', 'ALAN', 'ALTI', 'ANNE', 'AYAK', 'BABA', 'BAHS', 'BANK',
    'BAŞI', 'BATI', 'BAZI', 'BELA', 'BİLE', 'BİNA', 'BÖLE', 'BUNU', 'CAMI',
    'DAHA', 'DAHİ', 'DALI', 'DEDE', 'DENİ', 'DERT', 'DİĞE', 'DİLE', 'DİNİ',
    'DIŞI', 'DOĞA', 'DOLU', 'DÖRT', 'DURU', 'DÜŞÜ', 'EĞER', 'EKİM', 'ELMA',
    'ESER', 'ESKİ', 'EŞYA', 'ETEK', 'EVİN', 'FARE', 'FARK', 'FİKİ', 'GECE',
    'GEMİ', 'GENİ', 'GİBİ', 'GÖLÜ', 'GÖRE', 'GÜCÜ', 'GÜNE', 'HALA', 'HALK',
    'HANI', 'HATA', 'HAVA', 'IŞIK', 'İÇİN', 'İKEN', 'İLAÇ', 'İLGİ', 'İLKE',
    'İNAN', 'İŞTE', 'KAFA', 'KALE', 'KAPI', 'KARA', 'KARI', 'KART', 'KASA',
    'KATI', 'KAYA', 'KEDİ', 'KENT', 'KERE', 'KISA', 'KİRA', 'KİŞİ', 'KOCA',
    'KOKU', 'KONU', 'KORK', 'KÖPÜ', 'KÖYÜ', 'KRAL', 'KUTU', 'KÜÇÜ', 'LALE',
    'MASA', 'MAVİ', 'MEME', 'OKUL', 'OLAY', 'ONUN', 'ORDU', 'ORTA', 'OTEL',
    'OYUN', 'ÖNEM', 'ÖTÜR', 'PARA', 'PARK', 'RENK', 'RÜYA', 'SAAT', 'SADE',
    'SAĞA', 'SANA', 'SARI', 'ŞANS', 'ŞART', 'SENE', 'SERİ', 'SIKI', 'SINIF',
    'SIRA', 'SİTE', 'SOBA', 'SOĞU', 'SORU', 'ŞUAN', 'SUYU', 'TANE', 'TARZ',
    'TAVA', 'TAZE', 'TEMİ', 'TÜRK', 'UÇAK', 'ULUS', 'UMUT', 'UZAK', 'UZUN',
    'ÜCRE', 'ÜNLÜ', 'ÜSTÜ', 'VALI', 'YAĞA', 'YAKA', 'YANI', 'YAPI', 'YARA',
    'YASA', 'YAŞA', 'YAZI', 'YENİ', 'YERİ', 'YEŞİ', 'YOLU', 'YURT', 'YÜCE',
    // 5 harfli
    'ADAMI', 'AKŞAM', 'ARABA', 'ARAZI', 'ASKER', 'AYLIK', 'BAHÇE', 'BALIK',
    'BANKA', 'BAŞKA', 'BEYAZ', 'BİLGİ', 'BİNAM', 'CADDE', 'CEVAP', 'ÇANTA',
    'ÇIKAR', 'DAİRE', 'DEFTER', 'DENİZ', 'DEVAM', 'DİKKA', 'DOĞRU', 'DÜNYA',
    'DURUM', 'DÜŞÜN', 'EĞİTİ', 'ERKEK', 'GENEL', 'GİRİŞ', 'GÖZLE', 'GÜÇLÜ',
    'GÜLÜM', 'GÜNDE', 'GÜNEŞ', 'GÜZEL', 'HABER', 'HAFTA', 'HALDE', 'HASTA',
    'HAYAT', 'HAZIR', 'HİZME', 'İÇİND', 'İHTİY', 'İLERİ', 'İNSAN', 'İSTEK',
    'KADIN', 'KAHVE', 'KALEM', 'KALBI', 'KAPAK', 'KARAR', 'KARŞI', 'KENDI',
    'KITAP', 'KÖPRÜ', 'KURAL', 'LIMON', 'MARKA', 'MEKAN', 'MESAJ', 'MEYVE',
    'NOKTA', 'NÜFUS', 'OKUMA', 'OLMAK', 'ONLAR', 'ORMAN', 'ÖĞREN', 'ÖDEME',
    'PARÇA', 'PASTA', 'PAZAR', 'PLANI', 'PROJE', 'RADYO', 'RAPOR', 'RESİM',
    'ROMAN', 'SAĞLI', 'SAHNE', 'SALON', 'SANAT', 'SAVAŞ', 'SEBEP', 'SEÇIM',
    'SINIR', 'SİSTEM', 'SOKAK', 'SONRA', 'SONUÇ', 'SPORU', 'ŞEKER', 'ŞEHİR',
    'TABLO', 'TALEP', 'TARAF', 'TARİH', 'TEMEL', 'TOPLU', 'TÜRLÜ', 'UYGUN',
    'UZMAN', 'VATAN', 'YALAN', 'YANIK', 'YAPIN', 'YAŞAM', 'YEMEK', 'YETKİ',
    'YILDA', 'YOĞUN', 'YORUM', 'ZAMAN', 'ZEYTİ',
    // 6+ harfli yaygın kelimeler
    'ANAHTAR', 'ARKADAŞ', 'BAŞARILI', 'ÇALIŞMA', 'DEĞIŞIK', 'EĞİTİM', 'FARKLI',
    'GELECEK', 'GÜVENLI', 'HASTANE', 'İHTİYAÇ', 'INTERNET', 'KALABAL', 'KONTROL',
    'MANZARA', 'MUTFAK', 'ÖĞRETME', 'PROGRAM', 'RAMAZAN', 'SAĞLIK', 'TELEFON',
    'ÜLKELER', 'YARDIM', 'YAZILIM', 'ZEYTINY',
]);

// Cache - sorgulanmış kelimeleri tut
const wordCache = new Map();

// TDK API'den kelime kontrolü
const checkWordFromTDK = async (word) => {
    try {
        const response = await fetch(
            `https://sozluk.gov.tr/gts?ara=${encodeURIComponent(word.toLowerCase())}`,
            { timeout: 3000 }
        );
        const data = await response.json();
        // TDK hata mesajı dönerse kelime yok demektir
        return !data.error && Array.isArray(data) && data.length > 0;
    } catch (error) {
        console.log('TDK API error:', error);
        // API hatası durumunda local listeye güven
        return false;
    }
};

// Ana doğrulama fonksiyonu
export const validateWord = async (word) => {
    const upperWord = word.toUpperCase();

    // 1. Cache'de var mı?
    if (wordCache.has(upperWord)) {
        return wordCache.get(upperWord);
    }

    // 2. Local listede var mı? (anında sonuç)
    if (COMMON_WORDS.has(upperWord)) {
        wordCache.set(upperWord, true);
        return true;
    }

    // 3. TDK API'ye sor
    const isValid = await checkWordFromTDK(upperWord);
    wordCache.set(upperWord, isValid);
    return isValid;
};

// Senkron versiyon - sadece cache ve local liste kontrol eder
export const validateWordSync = (word) => {
    const upperWord = word.toUpperCase();

    if (wordCache.has(upperWord)) {
        return { valid: wordCache.get(upperWord), source: 'cache' };
    }

    if (COMMON_WORDS.has(upperWord)) {
        return { valid: true, source: 'local' };
    }

    return { valid: null, source: 'unknown' }; // API sorgusu gerekli
};

// Cache'i temizle
export const clearWordCache = () => {
    wordCache.clear();
};
