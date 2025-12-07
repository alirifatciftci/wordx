# Harf Çorbası - Implementation Tasks

## Task List

- [x] 1. Kelime veritabanı ve yardımcı fonksiyonlar


  - Türkçe kelime listesi oluştur (3-8 harf arası kelimeler)
  - Kelime doğrulama fonksiyonu yaz
  - Anagram bulma fonksiyonu yaz
  - Harf havuzu oluşturma fonksiyonu yaz
  - _Requirements: 1.3, 3.1, 9.1, 9.4, 9.5_

- [ ]* 1.1 Write property test for letter pool generation
  - **Property 1: Letter Pool Generation**
  - **Validates: Requirements 1.1, 1.3, 1.4**

- [ ]* 1.2 Write property test for word validation
  - **Property 3: Word Validation**
  - **Validates: Requirements 3.1, 3.4, 3.5, 3.6**

- [x] 2. Seviye konfigürasyonu ve yönetimi

  - Level config fonksiyonu oluştur (zorluk, harf sayısı, hedef kelime)
  - 50 seviye için konfigürasyon verisi hazırla
  - Seviye ilerleme sistemi yaz
  - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5_

- [ ]* 2.1 Write property test for level difficulty progression
  - **Property 8: Level Difficulty Progression**
  - **Validates: Requirements 7.2, 7.3, 7.4**

- [x] 3. Oyun state yönetimi ve temel mantık


  - Game state yapısını oluştur
  - Harf seçme/seçimi kaldırma mantığını yaz
  - Kelime gönderme ve doğrulama mantığını yaz
  - Puan hesaplama fonksiyonu yaz
  - İlerleme takibi mantığını yaz
  - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 3.2, 3.3, 6.1, 6.2, 4.2, 4.4_

- [ ]* 3.1 Write property test for letter selection uniqueness
  - **Property 2: Letter Selection Uniqueness**
  - **Validates: Requirements 2.5**

- [ ]* 3.2 Write property test for score calculation
  - **Property 4: Score Calculation**
  - **Validates: Requirements 6.1, 6.2**

- [ ]* 3.3 Write property test for progress tracking
  - **Property 5: Progress Tracking**
  - **Validates: Requirements 4.2, 4.4**

- [x] 4. İpucu sistemi

  - İpucu state yönetimi
  - İpucu gösterme fonksiyonu (ilk harf)
  - Harf karıştırma fonksiyonu
  - İpucu taşıma mantığı (seviyeler arası)
  - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5_

- [ ]* 4.1 Write property test for hint system
  - **Property 6: Hint System**
  - **Validates: Requirements 5.2, 5.3, 5.4**

- [ ]* 4.2 Write property test for letter shuffle
  - **Property 7: Letter Shuffle Invariant**
  - **Validates: Requirements 5.5**

- [x] 5. LetterPool component

  - Harf kartlarını render et
  - Harf seçme interaction'ı ekle
  - Seçili/kullanılmış state görselleştirmesi
  - Animasyonlar ekle (seçim, hover)
  - _Requirements: 1.2, 1.5, 2.1, 8.1_

- [x] 6. WordInput component

  - Seçilen harfleri göster
  - Harf silme (backspace) özelliği
  - Temizle butonu
  - Animasyonlar ekle
  - _Requirements: 2.2, 2.3, 8.2_

- [x] 7. FoundWords component

  - Bulunan kelimeleri listele
  - Harf sayısına göre gruplama
  - Hedef kelime vurgusu
  - Puan gösterimi
  - _Requirements: 4.1, 8.3_

- [x] 8. GameControls component

  - Gönder butonu
  - İpucu butonu (sayaç ile)
  - Karıştır butonu
  - Buton state yönetimi (disabled/enabled)
  - _Requirements: 2.4, 5.1, 5.2, 5.3, 5.5_

- [x] 9. ProgressBar component

  - İlerleme çubuğu render et
  - Animasyonlu güncelleme
  - Hedef kelime sayısı gösterimi
  - _Requirements: 4.2_


- [ ] 10. HarfCorbasiGame ana component
  - Tüm alt componentleri birleştir
  - Game state yönetimi
  - Event handler'ları bağla
  - Oyun akışını yönet
  - Hata mesajları göster
  - _Requirements: 3.2, 3.3, 3.4, 3.5, 3.6, 4.3, 4.4_

- [ ]* 10.1 Write unit tests for game flow
  - Test letter selection flow
  - Test word submission flow
  - Test error handling
  - _Requirements: 2.1, 2.2, 2.3, 2.4, 3.1, 3.2, 3.3_

- [ ] 11. ResultScreen component
  - Sonuç ekranı tasarımı
  - Puan ve yıldız gösterimi
  - Bulunan/bulunamayan kelimeler
  - Sonraki seviye/anasayfa butonları
  - Animasyonlar (confetti, yıldızlar)
  - _Requirements: 6.3, 10.1, 10.2, 10.5_

- [ ]* 11.1 Write property test for star rating
  - **Property 9: Star Rating Consistency**
  - **Validates: Requirements 6.3**


- [ ] 12. HarfCorbasiLevelSelect component
  - Seviye seçim ekranı tasarımı
  - 50 seviye grid layout
  - Kilitli/açık/tamamlanmış state gösterimi
  - Seviye bilgileri (zorluk, harf sayısı)
  - Anasayfa butonu
  - _Requirements: 7.1, 8.5_

- [x] 13. Home ekranına oyun kartı ekle

  - Harf Çorbası oyun kartını Home.js'e ekle
  - Gradient ve icon ayarla
  - İstatistikleri ekle
  - _Requirements: Integration_


- [x] 14. App.js navigation güncellemesi

  - Yeni ekranlar için state ekle
  - Navigation handler'ları yaz
  - Ekran geçişlerini yönet
  - _Requirements: Integration_

- [ ] 15. AsyncStorage entegrasyonu
  - İlerleme kaydetme fonksiyonu
  - İlerleme yükleme fonksiyonu
  - Seviye unlock sistemi
  - İpucu persistence
  - _Requirements: 5.4, 6.5_

- [ ] 16. Checkpoint - Tüm testlerin çalıştığından emin ol
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 17. Animasyonlar ve polish
  - Tüm animasyonları ekle ve optimize et
  - Ses efektleri ekle (opsiyonel)
  - Haptic feedback ekle
  - Loading states ekle
  - _Requirements: 8.4_

- [ ] 18. Performans optimizasyonu
  - Kelime arama performansını test et
  - Gereksiz re-render'ları önle (useMemo, useCallback)
  - Animasyon performansını optimize et
  - _Requirements: 9.2_

- [ ]* 18.1 Write property test for database performance
  - **Property 10: Word Database Performance**
  - **Validates: Requirements 9.2**

- [ ] 19. Final testing ve bug fixes
  - End-to-end test senaryoları
  - Edge case testleri
  - UI/UX iyileştirmeleri
  - Bug fixes

- [ ] 20. Final Checkpoint - Tüm testlerin başarılı olduğundan emin ol
  - Ensure all tests pass, ask the user if questions arise.

