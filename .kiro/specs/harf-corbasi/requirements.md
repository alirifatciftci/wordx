# Harf Çorbası - Requirements Document

## Introduction

Harf Çorbası, oyunculara karışık harfler vererek bu harflerden anlamlı Türkçe kelimeler oluşturmalarını isteyen bir kelime oyunudur. Oyun, anagram mantığıyla çalışır ve oyuncuların kelime dağarcığını test eder.

## Glossary

- **Harf Havuzu**: Oyuncuya verilen karışık harfler seti
- **Hedef Kelime**: Tüm harfleri kullanarak oluşturulabilecek en uzun kelime
- **Alt Kelime**: Harf havuzundan oluşturulabilecek daha kısa kelimeler
- **Minimum Kelime Uzunluğu**: Kabul edilebilecek en kısa kelime uzunluğu (genellikle 3-4 harf)
- **Seviye**: Belirli zorluk derecesine sahip oyun bölümü
- **İpucu Sistemi**: Oyuncuya kelime bulmada yardımcı olan özellik
- **Puan Sistemi**: Bulunan kelimelere göre hesaplanan skor

## Requirements

### Requirement 1: Oyun Başlatma ve Harf Havuzu

**User Story:** As a oyuncu, I want to başlangıçta karışık harfler görmek, so that bu harflerden kelimeler oluşturabilirim.

#### Acceptance Criteria

1. WHEN oyuncu bir seviye başlattığında THEN sistem SHALL 6-8 arasında rastgele harf göstermek
2. WHEN harfler gösterildiğinde THEN harfler SHALL karışık sırada ve görsel olarak çekici şekilde yerleştirilmiş olmak
3. WHEN harf havuzu oluşturulduğunda THEN sistem SHALL en az bir geçerli Türkçe kelime oluşturulabilir olmasını garanti etmek
4. WHEN seviye zorluğu arttığında THEN harf sayısı SHALL artmak (kolay: 6, orta: 7, zor: 8)
5. WHEN harf havuzu gösterildiğinde THEN her harf SHALL ayrı bir kart/tile içinde görünmek

### Requirement 2: Kelime Oluşturma Mekaniği

**User Story:** As a oyuncu, I want to harflere dokunarak kelime oluşturmak, so that tahminlerimi sisteme iletebilirim.

#### Acceptance Criteria

1. WHEN oyuncu bir harfe dokunduğunda THEN harf SHALL seçili duruma geçmek ve görsel feedback vermek
2. WHEN oyuncu harfleri seçerken THEN seçilen harfler SHALL sırayla bir kelime alanında görünmek
3. WHEN oyuncu yanlış harf seçtiğinde THEN oyuncu SHALL seçimi geri alabilmek (backspace/sil butonu)
4. WHEN oyuncu tüm kelimeyi oluşturduğunda THEN oyuncu SHALL "Gönder" butonuna basarak kelimeyi kontrol ettirebilmek
5. WHEN bir harf kullanıldığında THEN aynı harf SHALL tekrar kullanılamamak (harf havuzunda sadece bir kez varsa)

### Requirement 3: Kelime Doğrulama

**User Story:** As a oyuncu, I want to oluşturduğum kelimenin doğru olup olmadığını öğrenmek, so that ilerleme kaydedebilirim.

#### Acceptance Criteria

1. WHEN oyuncu kelime gönderdiğinde THEN sistem SHALL kelimeyi Türkçe kelime listesiyle karşılaştırmak
2. WHEN kelime geçerliyse THEN sistem SHALL kelimeyi bulunan kelimeler listesine eklemek ve görsel feedback vermek
3. WHEN kelime geçersizse THEN sistem SHALL hata mesajı göstermek ve harfleri sıfırlamak
4. WHEN kelime daha önce bulunmuşsa THEN sistem SHALL "Bu kelimeyi zaten buldunuz" mesajı göstermek
5. WHEN kelime minimum uzunluktan kısaysa THEN sistem SHALL "Kelime en az X harf olmalı" mesajı göstermek
6. WHEN kelime harf havuzunda olmayan harf içeriyorsa THEN sistem SHALL kelimeyi reddetmek

### Requirement 4: Hedef ve Alt Kelimeler

**User Story:** As a oyuncu, I want to kaç kelime bulmam gerektiğini görmek, so that seviyeyi tamamlama hedefimi bilebilirim.

#### Acceptance Criteria

1. WHEN seviye başladığında THEN sistem SHALL bulunması gereken minimum kelime sayısını göstermek
2. WHEN oyuncu kelime bulduğunda THEN ilerleme çubuğu SHALL güncellenmek
3. WHEN tüm harfler kullanılarak kelime oluşturulduğunda THEN sistem SHALL bonus puan vermek ve özel animasyon göstermek
4. WHEN oyuncu hedef kelime sayısına ulaştığında THEN seviye SHALL tamamlanmış sayılmak
5. WHEN seviye tamamlandığında THEN sistem SHALL bulunamayan kelimeleri göstermek (opsiyonel)

### Requirement 5: İpucu Sistemi

**User Story:** As a oyuncu, I want to takıldığımda ipucu alabilmek, so that oyuna devam edebilirim.

#### Acceptance Criteria

1. WHEN oyuncu ipucu butonuna bastığında THEN sistem SHALL bir kelimenin ilk harfini göstermek
2. WHEN ipucu kullanıldığında THEN ipucu sayısı SHALL azalmak
3. WHEN ipucu sayısı sıfırsa THEN ipucu butonu SHALL devre dışı olmak
4. WHEN seviye tamamlandığında THEN kullanılmayan ipuçları SHALL bir sonraki seviyeye taşınmak
5. WHEN oyuncu "Harfleri Karıştır" butonuna bastığında THEN harfler SHALL yeni bir düzende gösterilmek (ipucu sayılmaz)

### Requirement 6: Puan ve İlerleme Sistemi

**User Story:** As a oyuncu, I want to puanımı ve ilerlemeyi görmek, so that başarımı takip edebilirim.

#### Acceptance Criteria

1. WHEN oyuncu kelime bulduğunda THEN puan SHALL kelime uzunluğuna göre hesaplanmak (3 harf: 10p, 4 harf: 20p, 5+ harf: 30p)
2. WHEN hedef kelime bulunduğunda THEN bonus puan SHALL eklenmek (50-100p)
3. WHEN seviye tamamlandığında THEN toplam puan SHALL gösterilmek ve yıldız derecesi verilmek (1-3 yıldız)
4. WHEN oyuncu yüksek puan aldığında THEN sistem SHALL başarı rozeti vermek
5. WHEN seviye tamamlandığında THEN bir sonraki seviye SHALL açılmak

### Requirement 7: Seviye Tasarımı

**User Story:** As a oyuncu, I want to farklı zorluk seviyelerinde oynamak, so that oyun benim seviyeme uygun olsun.

#### Acceptance Criteria

1. WHEN oyun başladığında THEN sistem SHALL 50 farklı seviye sunmak
2. WHEN seviye 1-15 arasındaysa THEN harf sayısı SHALL 6 olmak (kolay)
3. WHEN seviye 16-35 arasındaysa THEN harf sayısı SHALL 7 olmak (orta)
4. WHEN seviye 36-50 arasındaysa THEN harf sayısı SHALL 8 olmak (zor)
5. WHEN zorluk arttığında THEN bulunması gereken kelime sayısı SHALL artmak

### Requirement 8: Kullanıcı Arayüzü

**User Story:** As a oyuncu, I want to temiz ve anlaşılır bir arayüz görmek, so that oyunu rahatça oynayabilirim.

#### Acceptance Criteria

1. WHEN oyun ekranı gösterildiğinde THEN harf kartları SHALL ekranın üst kısmında grid düzeninde olmak
2. WHEN kelime oluşturulurken THEN seçilen harfler SHALL ekranın ortasında büyük ve net görünmek
3. WHEN bulunan kelimeler listelendiğinde THEN kelimeler SHALL kategorize edilmiş şekilde (harf sayısına göre) gösterilmek
4. WHEN animasyonlar oynatıldığında THEN animasyonlar SHALL akıcı ve kullanıcı deneyimini engellemeyecek şekilde olmak
5. WHEN oyuncu geri dönmek istediğinde THEN "Anasayfa" butonu SHALL her zaman erişilebilir olmak

### Requirement 9: Kelime Veritabanı

**User Story:** As a sistem, I want to geçerli Türkçe kelimeleri saklamak, so that oyuncu tahminlerini doğrulayabilirim.

#### Acceptance Criteria

1. WHEN sistem başlatıldığında THEN kelime veritabanı SHALL yüklenmek
2. WHEN kelime doğrulanırken THEN arama işlemi SHALL 100ms'den kısa sürmek
3. WHEN kelime listesi güncellendiğinde THEN yeni kelimeler SHALL otomatik olarak sisteme eklenmek
4. WHEN harf havuzu oluşturulurken THEN sistem SHALL veritabanından uygun kelimeleri seçmek
5. WHEN kelime uzunluğu 3-8 harf arasındaysa THEN kelime SHALL veritabanında bulunmak

### Requirement 10: Oyun Sonu ve Tekrar Oynama

**User Story:** As a oyuncu, I want to seviye bittiğinde sonuçlarımı görmek, so that performansımı değerlendirebilirim.

#### Acceptance Criteria

1. WHEN seviye tamamlandığında THEN sistem SHALL sonuç ekranı göstermek (puan, bulunan kelimeler, yıldız)
2. WHEN sonuç ekranında THEN oyuncu SHALL "Sonraki Seviye" veya "Anasayfa" seçeneklerini görmek
3. WHEN oyuncu seviyeyi tamamlayamazsa THEN "Tekrar Dene" butonu SHALL görünmek
4. WHEN oyuncu vazgeçmek isterse THEN "Pes Et" butonu SHALL mevcut olmak ve tüm kelimeleri göstermek
5. WHEN seviye tamamlandığında THEN bulunamayan kelimeler SHALL gösterilmek (öğrenme amaçlı)

