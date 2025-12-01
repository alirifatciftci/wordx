import React, { useRef, useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated, Dimensions, Image } from 'react-native';

const { width, height } = Dimensions.get('window');

const LevelSelect = ({ onSelectLevel, currentLevel = 1, newlyUnlockedLevel = null, completedLevels = new Set() }) => {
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
        {/* Sayfa göstergesi */}
        <View style={styles.pageIndicator}>
          <TouchableOpacity
            onPress={() => setCurrentPage(Math.max(0, currentPage - 1))}
            disabled={currentPage === 0}
            style={[styles.pageButton, currentPage === 0 && styles.pageButtonDisabled]}
          >
            <Text style={styles.pageButtonText}>←</Text>
          </TouchableOpacity>
          
          <Text style={styles.pageText}>
            Sayfa {currentPage + 1} / {totalPages}
          </Text>
          
          <TouchableOpacity
            onPress={() => setCurrentPage(Math.min(totalPages - 1, currentPage + 1))}
            disabled={currentPage === totalPages - 1}
            style={[styles.pageButton, currentPage === totalPages - 1 && styles.pageButtonDisabled]}
          >
            <Text style={styles.pageButtonText}>→</Text>
          </TouchableOpacity>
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
                  style={[
                    styles.levelCircle,
                    isLocked && styles.levelCircleLocked,
                    isNewlyUnlocked && styles.levelCircleUnlocked,
                    isCompleted && styles.levelCircleCompleted,
                  ]}
                  onPress={() => !isLocked && !isCompleted && handleLevelPress(item.level, item.wordLength)}
                  disabled={isLocked || isCompleted}
                  activeOpacity={0.8}
                >
                  {/* Altın çerçeve */}
                  <View style={[
                    styles.goldenFrame,
                    isLocked && styles.goldenFrameLocked,
                    isCompleted && styles.goldenFrameCompleted,
                  ]}>
                    {/* Mavi baloncuk iç daire */}
                    <View style={[
                      styles.blueBubble,
                      isLocked && styles.blueBubbleLocked,
                      isCompleted && styles.blueBubbleCompleted,
                    ]}>
                      {/* Yıldız - sadece aktif seviyeler için */}
                      {!isLocked && !isCompleted && (
                        <View style={styles.starContainer}>
                          <Text style={styles.starIcon}>⭐</Text>
                        </View>
                      )}
                      
                      {/* Seviye içeriği */}
                      {isLocked ? (
                        <Text style={styles.lockIcon}>🔒</Text>
                      ) : isCompleted ? (
                        <>
                          <Text style={styles.checkIcon}>✓</Text>
                          <Text style={[styles.levelNumber, styles.levelNumberCompleted]}>
                            {item.level}
                          </Text>
                        </>
                      ) : (
                        <Text style={styles.levelNumber}>
                          {item.level}
                        </Text>
                      )}
                    </View>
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
  pageIndicator: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
    paddingHorizontal: 20,
  },
  pageButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pageButtonDisabled: {
    opacity: 0.5,
  },
  pageButtonText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  pageText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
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
    marginBottom: 15,
    position: 'relative',
  },
  goldenFrame: {
    width: '100%',
    height: '100%',
    borderRadius: ((width - 80) / 3 - 10) / 2,
    borderWidth: 5,
    borderColor: '#F59E0B',
    backgroundColor: 'rgba(245, 158, 11, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    shadowColor: '#F59E0B',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.6,
    shadowRadius: 12,
    elevation: 10,
  },
  goldenFrameLocked: {
    borderColor: '#6B7280',
    backgroundColor: 'rgba(107, 114, 128, 0.2)',
    shadowColor: '#6B7280',
    shadowOpacity: 0.3,
    opacity: 0.6,
  },
  goldenFrameCompleted: {
    borderColor: '#9CA3AF',
    backgroundColor: 'rgba(156, 163, 175, 0.2)',
    shadowColor: '#9CA3AF',
    shadowOpacity: 0.3,
    opacity: 0.7,
  },
  blueBubble: {
    width: '78%',
    height: '78%',
    borderRadius: ((width - 80) / 3 - 10) * 0.78 / 2,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 8,
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.4)',
  },
  blueBubbleLocked: {
    backgroundColor: '#6B7280',
    borderColor: 'rgba(255, 255, 255, 0.2)',
    shadowColor: '#6B7280',
    opacity: 0.5,
  },
  blueBubbleCompleted: {
    backgroundColor: '#9CA3AF',
    borderColor: 'rgba(255, 255, 255, 0.2)',
    shadowColor: '#9CA3AF',
    opacity: 0.6,
  },
  starContainer: {
    position: 'absolute',
    top: -12,
    zIndex: 10,
  },
  starIcon: {
    fontSize: 28,
  },
  levelCircleLocked: {
    opacity: 0.7,
  },
  levelCircleCompleted: {
    opacity: 0.8,
  },
  levelCircleUnlocked: {
    // Yeni açılan seviye için özel stil
    transform: [{ scale: 1.05 }],
  },
  checkIcon: {
    fontSize: 28,
    color: '#10B981',
    fontWeight: 'bold',
    marginBottom: 2,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  levelNumberCompleted: {
    color: '#6B7280',
    fontSize: 20,
  },
  levelNumber: {
    fontSize: 40,
    fontWeight: '900',
    color: '#FFFFFF',
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 6,
    letterSpacing: 1,
  },
  levelNumberLocked: {
    color: '#9CA3AF',
  },
  levelNumberCompleted: {
    color: '#FFFFFF',
    fontSize: 30,
    opacity: 0.9,
  },
  lockIcon: {
    fontSize: 42,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  checkIcon: {
    fontSize: 30,
    color: '#10B981',
    fontWeight: 'bold',
    marginBottom: 4,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
});

export default LevelSelect;

