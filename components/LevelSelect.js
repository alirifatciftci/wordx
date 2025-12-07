import { useRef, useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated, Dimensions, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

const LevelSelect = ({ onSelectLevel, onBackToHome, currentLevel = 1, newlyUnlockedLevel = null, completedLevels = new Set() }) => {
  // Her sayfada 9 seviye (3x3 grid)
  const levelsPerPage = 9;
  const totalLevels = 50; // Toplam seviye sayısı

  // Seviye yapılandırması
  const getLevelConfig = (level) => {
    if (level <= 20) return { wordLength: 5 };
    if (level <= 40) return { wordLength: 6 };
    return { wordLength: 7 };
  };

  const [currentPage, setCurrentPage] = useState(0);
  const totalPages = Math.ceil(totalLevels / levelsPerPage);

  const containerAnim = useRef(new Animated.Value(0)).current;
  const unlockAnimations = useRef({}).current;

  const handleLevelPress = (level, wordLength) => {
    // Smooth ve hızlı yukarı geçiş animasyonu
    Animated.timing(containerAnim, {
      toValue: -height,
      duration: 350,
      useNativeDriver: true,
    }).start(() => {
      // Animasyon bitince oyunu başlat
      onSelectLevel(level, wordLength);
      // Container'ı hemen sıfırla (geri dönüş için hazır)
      requestAnimationFrame(() => {
        containerAnim.setValue(0);
      });
    });
  };

  // Mevcut sayfadaki seviyeleri al
  const getCurrentPageLevels = () => {
    const startLevel = currentPage * levelsPerPage + 1;
    const endLevel = Math.min(startLevel + levelsPerPage - 1, totalLevels);
    const levels = [];

    for (let i = startLevel; i <= endLevel; i++) {
      const config = getLevelConfig(i);
      levels.push({
        level: i,
        wordLength: config.wordLength,
      });
    }

    return levels;
  };

  // Sayfa görseli belirleme (her sayfa için farklı görsel olabilir)
  const getPageImage = () => {
    // Sayfa numarasına göre farklı görseller kullanılabilir
    // Şimdilik tek görsel kullanıyoruz, assets/images/ klasörüne
    // bulmaca1.jpg, bulmaca2.jpg, bulmaca3.jpg gibi dosyalar eklenebilir

    const imageMap = {
      0: require('../assets/images/bulmaca.jpg'), // 1. sayfa
      1: require('../assets/images/bulmaca.jpg'), // 2. sayfa (şimdilik aynı)
      2: require('../assets/images/bulmaca.jpg'), // 3. sayfa (şimdilik aynı)
      // İleride: bulmaca2.jpg, bulmaca3.jpg gibi eklenebilir
    };

    return imageMap[currentPage] || imageMap[0];
  };

  // Yeni açılan seviye için animasyon
  useEffect(() => {
    if (newlyUnlockedLevel) {
      // Yeni açılan seviyenin sayfasına git
      const targetPage = Math.floor((newlyUnlockedLevel - 1) / levelsPerPage);
      setCurrentPage(targetPage);

      // Animasyon için
      const levelKey = `level-${newlyUnlockedLevel}`;
      if (!unlockAnimations[levelKey]) {
        unlockAnimations[levelKey] = new Animated.Value(0);
      }

      // Kilit açılma animasyonu
      Animated.sequence([
        Animated.delay(300),
        Animated.spring(unlockAnimations[levelKey], {
          toValue: 1,
          friction: 3,
          tension: 40,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [newlyUnlockedLevel]);

  const currentLevels = getCurrentPageLevels();

  return (
    <View style={styles.wrapper}>
      <Animated.View
        style={[
          styles.container,
          {
            transform: [{ translateY: containerAnim }],
          },
        ]}
      >
        <Image
          source={getPageImage()}
          style={styles.backgroundImage}
          resizeMode="cover"
        />

        <View style={styles.overlay}>
          {/* Üst Bar - Anasayfaya Dön ve Sayfa Butonları */}
          <View style={styles.topBar}>
            <TouchableOpacity
              onPress={onBackToHome}
              style={styles.homeButton}
              activeOpacity={0.8}
            >
              <View style={styles.homeButtonIcon}>
                <Text style={styles.homeIcon}>←</Text>
              </View>
              <Text style={styles.homeButtonText}>Anasayfa</Text>
            </TouchableOpacity>

            <View style={styles.pageNavigation}>
              <TouchableOpacity
                onPress={() => setCurrentPage(Math.max(0, currentPage - 1))}
                disabled={currentPage === 0}
                style={[styles.pageButton, currentPage === 0 && styles.pageButtonDisabled]}
              >
                <Text style={styles.pageButtonText}>←</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setCurrentPage(Math.min(totalPages - 1, currentPage + 1))}
                disabled={currentPage === totalPages - 1}
                style={[styles.pageButton, currentPage === totalPages - 1 && styles.pageButtonDisabled]}
              >
                <Text style={styles.pageButtonText}>→</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Seviye Grid */}
          <View style={styles.levelsGrid}>
            {currentLevels.map((item) => {
              const isCompleted = completedLevels.has(item.level);
              const isLocked = item.level > currentLevel; // Sadece henüz açılmamış seviyeler kilitli
              const isNewlyUnlocked = item.level === newlyUnlockedLevel;
              const levelKey = `level-${item.level}`;

              // Animasyon değerini oluştur veya al
              if (!unlockAnimations[levelKey]) {
                unlockAnimations[levelKey] = new Animated.Value(isLocked ? 0 : 1);
              }

              const animValue = unlockAnimations[levelKey];

              const scale = animValue.interpolate({
                inputRange: [0, 1],
                outputRange: [0.3, 1],
              });

              const opacity = animValue.interpolate({
                inputRange: [0, 1],
                outputRange: [0, 1],
              });

              return (
                <Animated.View
                  key={item.level}
                  style={{
                    transform: [{ scale }],
                    opacity,
                  }}
                >
                  <TouchableOpacity
                    style={styles.levelCircle}
                    onPress={() => !isLocked && !isCompleted && handleLevelPress(item.level, item.wordLength)}
                    disabled={isLocked || isCompleted}
                    activeOpacity={0.7}
                  >
                    {/* Dış glow efekti */}
                    <View style={[
                      styles.glowOuter,
                      isLocked && styles.glowOuterLocked,
                      isCompleted && styles.glowOuterCompleted,
                    ]}>
                      {/* Ana gradient daire */}
                      <LinearGradient
                        colors={
                          isLocked
                            ? ['#4B5563', '#374151', '#1F2937']
                            : isCompleted
                              ? ['#10B981', '#059669', '#047857']
                              : ['#8B5CF6', '#7C3AED', '#6D28D9']
                        }
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.gradientCircle}
                      >
                        {/* İç parlak halka */}
                        <View style={[
                          styles.innerRing,
                          isLocked && styles.innerRingLocked,
                          isCompleted && styles.innerRingCompleted,
                        ]}>
                          {/* İçerik alanı */}
                          <View style={styles.contentArea}>
                            {/* Üst dekoratif yıldızlar - sadece aktif seviyeler için */}
                            {!isLocked && !isCompleted && (
                              <View style={styles.starsRow}>
                                <Text style={styles.miniStar}>✦</Text>
                                <Text style={styles.miniStar}>✦</Text>
                                <Text style={styles.miniStar}>✦</Text>
                              </View>
                            )}

                            {/* Ana içerik */}
                            <View style={styles.mainContent}>
                              {isLocked ? (
                                <Text style={styles.lockIcon}>🔒</Text>
                              ) : isCompleted ? (
                                <>
                                  <Text style={styles.checkIcon}>✓</Text>
                                  <Text style={styles.levelNumberSmall}>{item.level}</Text>
                                </>
                              ) : (
                                <>
                                  <Text style={styles.levelNumber}>{item.level}</Text>
                                  <Text style={styles.levelLabel}>SEVİYE</Text>
                                </>
                              )}
                            </View>
                          </View>
                        </View>
                      </LinearGradient>
                    </View>
                  </TouchableOpacity>
                </Animated.View>
              );
            })}
          </View>
        </View>
      </Animated.View>
      <View style={styles.backgroundFiller} />
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    width: width,
    height: height,
    backgroundColor: '#000000',
    overflow: 'hidden',
  },
  container: {
    flex: 1,
    width: width,
    height: height,
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: 1,
  },
  backgroundFiller: {
    position: 'absolute',
    top: height,
    left: 0,
    right: 0,
    bottom: -height * 2,
    backgroundColor: '#000000',
    zIndex: 0,
  },
  backgroundImage: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
    paddingHorizontal: 20,
  },
  homeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  homeButtonIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(102, 126, 234, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  homeIcon: {
    fontSize: 18,
    fontWeight: '800',
    color: '#667eea',
  },
  homeButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#667eea',
    letterSpacing: 0.3,
  },
  pageNavigation: {
    flexDirection: 'row',
    gap: 10,
  },
  pageButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  pageButtonDisabled: {
    opacity: 0.4,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
  pageButtonText: {
    fontSize: 20,
    fontWeight: '800',
    color: '#667eea',
  },
  levelsGrid: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    alignItems: 'flex-start',
    paddingHorizontal: 10,
  },
  levelCircle: {
    width: (width - 80) / 3 - 10,
    height: (width - 80) / 3 - 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    position: 'relative',
  },
  glowOuter: {
    width: '100%',
    height: '100%',
    borderRadius: ((width - 80) / 3 - 10) / 2,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(139, 92, 246, 0.2)',
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.8,
    shadowRadius: 16,
    elevation: 12,
  },
  glowOuterLocked: {
    backgroundColor: 'rgba(75, 85, 99, 0.15)',
    shadowColor: '#4B5563',
    shadowOpacity: 0.4,
  },
  glowOuterCompleted: {
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
    shadowColor: '#10B981',
    shadowOpacity: 0.7,
  },
  gradientCircle: {
    width: '92%',
    height: '92%',
    borderRadius: ((width - 80) / 3 - 10) * 0.92 / 2,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  innerRing: {
    width: '85%',
    height: '85%',
    borderRadius: ((width - 80) / 3 - 10) * 0.92 * 0.85 / 2,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.4)',
  },
  innerRingLocked: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  innerRingCompleted: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
  contentArea: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 8,
  },
  starsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4,
    marginBottom: 4,
  },
  miniStar: {
    fontSize: 10,
    color: '#FCD34D',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  mainContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  levelNumber: {
    fontSize: 36,
    fontWeight: '900',
    color: '#FFFFFF',
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 6,
    letterSpacing: 1,
  },
  levelLabel: {
    fontSize: 9,
    fontWeight: '700',
    color: 'rgba(255, 255, 255, 0.8)',
    letterSpacing: 1.5,
    marginTop: 2,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  levelNumberSmall: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
    textShadowColor: 'rgba(0, 0, 0, 0.6)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
    marginTop: 4,
  },
  lockIcon: {
    fontSize: 38,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  checkIcon: {
    fontSize: 36,
    color: '#FFFFFF',
    fontWeight: 'bold',
    textShadowColor: 'rgba(0, 0, 0, 0.6)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
});

export default LevelSelect;

