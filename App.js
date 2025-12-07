// FormData polyfill for React Native
if (typeof global.FormData === 'undefined') {
  try {
    global.FormData = require('react-native/Libraries/Network/FormData');
  } catch (e) {
    // Fallback if FormData is not available
    global.FormData = class FormData {
      constructor() {
        this._parts = [];
      }
      append(name, value) {
        this._parts.push({ name, value });
      }
      getParts() {
        return this._parts;
      }
    };
  }
}

import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Alert, Dimensions, Animated } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import GameBoard from './components/GameBoard';
import Keyboard from './components/Keyboard';
import LevelSelect from './components/LevelSelect';
import Home from './components/Home';
import HarfCorbasiGame from './components/harfCorbasi/HarfCorbasiGame';
import HarfCorbasiLevelSelect from './components/harfCorbasi/HarfCorbasiLevelSelect';
import { getRandomWord, WORDS } from './utils/words';

const { width } = Dimensions.get('window');

// Türkçe büyük/küçük harf dönüşümü
const turkishToUpperCase = (str) => {
  return str
    .replace(/i/g, 'İ')
    .replace(/ı/g, 'I')
    .replace(/ş/g, 'Ş')
    .replace(/ğ/g, 'Ğ')
    .replace(/ü/g, 'Ü')
    .replace(/ö/g, 'Ö')
    .replace(/ç/g, 'Ç')
    .toUpperCase();
};

const turkishToLowerCase = (str) => {
  return str
    .replace(/İ/g, 'i')
    .replace(/I/g, 'ı')
    .replace(/Ş/g, 'ş')
    .replace(/Ğ/g, 'ğ')
    .replace(/Ü/g, 'ü')
    .replace(/Ö/g, 'ö')
    .replace(/Ç/g, 'ç')
    .toLowerCase();
};

// Türkçe harf normalizasyonu - karşılaştırma için
const normalizeTurkish = (str) => {
  return str
    .replace(/İ/gi, 'i')
    .replace(/I/gi, 'ı')
    .replace(/Ş/gi, 'ş')
    .replace(/Ğ/gi, 'ğ')
    .replace(/Ü/gi, 'ü')
    .replace(/Ö/gi, 'ö')
    .replace(/Ç/gi, 'ç')
    .toLowerCase();
};

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('home'); // 'home', 'levelSelect', 'game', 'harfCorbasiLevelSelect', 'harfCorbasiGame'
  const [selectedGame, setSelectedGame] = useState(null);
  const [currentLevel, setCurrentLevel] = useState(1);
  const [completedLevels, setCompletedLevels] = useState(new Set()); // Tamamlanan seviyeler

  // Harf Çorbası state
  const [harfCorbasiLevel, setHarfCorbasiLevel] = useState(1);
  const [harfCorbasiCompletedLevels, setHarfCorbasiCompletedLevels] = useState(new Set());
  const [wordLength, setWordLength] = useState(5);
  const [targetWord, setTargetWord] = useState('');
  const [currentGuess, setCurrentGuess] = useState('');
  const [guesses, setGuesses] = useState([]);
  const [attempts, setAttempts] = useState(0);
  const [maxAttempts] = useState(6);
  const [gameOver, setGameOver] = useState(false);
  const [gameWon, setGameWon] = useState(false);
  const [letterStates, setLetterStates] = useState({});
  const [animatingRow, setAnimatingRow] = useState(null);
  const [tileColors, setTileColors] = useState({});

  useEffect(() => {
    if (currentScreen === 'game') {
      startNewGame();
    }
  }, [wordLength, currentScreen]);

  const startNewGame = () => {
    const word = getRandomWord(wordLength);
    setTargetWord(turkishToUpperCase(word));
    setCurrentGuess('');
    setGuesses([]);
    setAttempts(0);
    setGameOver(false);
    setGameWon(false);
    setLetterStates({});
    setTileColors({});
    setAnimatingRow(null);
  };

  const handleKeyPress = (key) => {
    if (gameOver || animatingRow !== null) return;

    if (key === 'ENTER') {
      if (currentGuess.length === wordLength) {
        submitGuess();
      }
    } else if (key === 'BACKSPACE') {
      setCurrentGuess(prev => prev.slice(0, -1));
    } else if (currentGuess.length < wordLength) {
      setCurrentGuess(prev => prev + key);
    }
  };

  const submitGuess = () => {
    const guess = turkishToUpperCase(currentGuess);

    // Kelime uzunluğu kontrolü yeterli, herhangi bir kelime kabul edilir
    if (guess.length !== wordLength) {
      return;
    }

    const newGuesses = [...guesses, guess];
    setGuesses(newGuesses);
    setCurrentGuess('');
    setAttempts(prev => prev + 1);

    // Animasyon için row index'i ayarla
    const rowIndex = guesses.length;
    setAnimatingRow(rowIndex);

    // Harf durumlarını güncelle
    updateLetterStates(guess);

    // Her harf için renk hesapla ve animasyonu başlat
    const targetArray = targetWord.split('');
    const guessArray = guess.split('');

    // Türkçe harf karşılaştırması için normalize edilmiş versiyonlar
    const targetNormalized = normalizeTurkish(targetWord);
    const guessNormalized = normalizeTurkish(guess);
    const colors = {};

    guessArray.forEach((letter, index) => {
      let color = '#6B7280'; // Varsayılan gri

      const letterNormalized = normalizeTurkish(letter);
      const targetLetterNormalized = normalizeTurkish(targetArray[index]);

      // Önce yeşil kontrolü (hem harf hem yer doğru) - Türkçe normalize edilmiş
      if (letterNormalized === targetLetterNormalized) {
        color = '#10B981'; // Yeşil
      } else {
        // Sarı kontrolü (harf doğru ama yer yanlış) - Türkçe normalize edilmiş
        const targetNormalizedArray = targetNormalized.split('');
        const guessNormalizedArray = guessNormalized.split('');

        if (targetNormalizedArray.includes(letterNormalized)) {
          const letterCount = targetNormalizedArray.filter(l => l === letterNormalized).length;
          const correctPositions = guessNormalizedArray
            .map((l, i) => l === letterNormalized && l === targetNormalizedArray[i])
            .filter(Boolean).length;
          const beforeIndex = guessNormalizedArray
            .slice(0, index)
            .filter((l, i) => l === letterNormalized && l !== targetNormalizedArray[i] && targetNormalizedArray.includes(l))
            .length;

          if (correctPositions + beforeIndex < letterCount) {
            color = '#F59E0B'; // Sarı
          } else {
            color = '#6B7280'; // Gri
          }
        }
      }

      colors[`${rowIndex}-${index}`] = color;
    });

    setTileColors(prev => ({ ...prev, ...colors }));

    // Animasyon bitince kontrol et
    setTimeout(() => {
      setAnimatingRow(null);

      // Oyun bitti mi kontrol et - Türkçe normalize edilmiş karşılaştırma
      if (normalizeTurkish(guess) === normalizeTurkish(targetWord)) {
        setGameWon(true);
        setGameOver(true);

        // Bu seviyeyi tamamlananlar listesine ekle
        setCompletedLevels(prev => {
          const newSet = new Set(prev);
          newSet.add(currentLevel);
          return newSet;
        });

        setTimeout(() => {
          // Bir sonraki seviyeyi aç
          const nextLevel = currentLevel + 1;
          setCurrentLevel(nextLevel);
          setNewlyUnlockedLevel(nextLevel);

          // Seviye seçim ekranına dön ve animasyonlu geçiş yap
          setCurrentScreen('levelSelect');
        }, 500);
      } else if (attempts + 1 >= maxAttempts) {
        setGameOver(true);
        setTimeout(() => {
          Alert.alert('Oyun Bitti', `Kelime: ${targetWord}`, [
            { text: 'Tekrar Dene', onPress: startNewGame },
            { text: 'Seviye Seç', onPress: () => setCurrentScreen('levelSelect') }
          ]);
        }, 500);
      }
    }, wordLength * 150 + 450); // Her harf 150ms delay + 300ms animasyon + 150ms ekstra
  };

  const updateLetterStates = (guess) => {
    const newStates = { ...letterStates };
    const targetArray = targetWord.split('');
    const guessArray = guess.split('');

    // Türkçe normalize edilmiş versiyonlar
    const targetNormalized = normalizeTurkish(targetWord);
    const guessNormalized = normalizeTurkish(guess);
    const targetNormalizedArray = targetNormalized.split('');
    const guessNormalizedArray = guessNormalized.split('');

    // Önce yeşil (doğru yerde) harfleri işaretle - Türkçe normalize edilmiş
    guessArray.forEach((letter, index) => {
      const letterNormalized = normalizeTurkish(letter);
      const targetLetterNormalized = normalizeTurkish(targetArray[index]);
      if (letterNormalized === targetLetterNormalized) {
        newStates[letter] = 'correct';
      }
    });

    // Sonra sarı (doğru harf yanlış yerde) harfleri işaretle - Türkçe normalize edilmiş
    guessArray.forEach((letter, index) => {
      const letterNormalized = normalizeTurkish(letter);
      const targetLetterNormalized = normalizeTurkish(targetArray[index]);

      if (letterNormalized !== targetLetterNormalized && targetNormalizedArray.includes(letterNormalized)) {
        // Kaç tane bu harften var kontrol et
        const targetCount = targetNormalizedArray.filter(l => l === letterNormalized).length;
        const correctCount = guessNormalizedArray.filter((l, i) => l === letterNormalized && l === targetNormalizedArray[i]).length;
        const yellowCount = guessNormalizedArray
          .slice(0, index)
          .filter((l, i) => l === letterNormalized && l !== targetNormalizedArray[i] && targetNormalizedArray.includes(l))
          .length;

        if (newStates[letter] !== 'correct' && (correctCount + yellowCount) < targetCount) {
          newStates[letter] = 'present';
        }
      } else if (!targetNormalizedArray.includes(letterNormalized)) {
        newStates[letter] = 'absent';
      }
    });

    setLetterStates(newStates);
  };

  const getTileColor = (letter, index, guess, isCurrentGuess = false) => {
    if (!guess) return '#E5E7EB';

    // Eğer bu şu an yazılan kelime ise beyaz döndür
    if (isCurrentGuess && guesses.length === attempts) {
      return '#FFFFFF';
    }

    const targetArray = targetWord.split('');
    const guessArray = guess.split('');

    // Türkçe normalize edilmiş versiyonlar
    const letterNormalized = normalizeTurkish(letter);
    const targetLetterNormalized = normalizeTurkish(targetArray[index]);
    const targetNormalized = normalizeTurkish(targetWord);
    const targetNormalizedArray = targetNormalized.split('');

    if (letterNormalized === targetLetterNormalized) {
      return '#10B981'; // Yeşil - hem harf hem yer doğru
    } else if (targetNormalizedArray.includes(letterNormalized)) {
      // Aynı harften kaç tane var kontrol et - Türkçe normalize edilmiş
      const guessNormalized = normalizeTurkish(guess);
      const guessNormalizedArray = guessNormalized.split('');
      const letterCount = targetNormalizedArray.filter(l => l === letterNormalized).length;
      const correctPositions = guessNormalizedArray
        .map((l, i) => l === letterNormalized && l === targetNormalizedArray[i])
        .filter(Boolean).length;
      const beforeIndex = guessNormalizedArray
        .slice(0, index)
        .filter((l, i) => l === letterNormalized && l !== targetNormalizedArray[i] && targetNormalizedArray.includes(l))
        .length;

      if (correctPositions + beforeIndex < letterCount) {
        return '#F59E0B'; // Sarı - harf doğru ama yer yanlış
      }
    }

    return '#6B7280'; // Gri - harf yanlış
  };

  const [newlyUnlockedLevel, setNewlyUnlockedLevel] = useState(null);

  const handleSelectGame = (gameId) => {
    setSelectedGame(gameId);
    if (gameId === 'wordx') {
      setCurrentScreen('levelSelect');
    } else if (gameId === 'harf-corbasi') {
      setCurrentScreen('harfCorbasiLevelSelect');
    }
  };

  const handleBackToHome = () => {
    setCurrentScreen('home');
    setSelectedGame(null);
  };

  const handleSelectLevel = (level, wordLength) => {
    // Tamamlanan seviyelere geri dönüş yok
    if (completedLevels.has(level)) {
      return;
    }
    // Smooth geçiş için animasyon bitiminde geçiş yap
    requestAnimationFrame(() => {
      setCurrentLevel(level);
      setWordLength(wordLength);
      setCurrentScreen('game');
      setNewlyUnlockedLevel(null);
    });
  };

  // Harf Çorbası handlers
  const handleHarfCorbasiSelectLevel = (level) => {
    if (harfCorbasiCompletedLevels.has(level)) {
      return;
    }
    setHarfCorbasiLevel(level);
    setCurrentScreen('harfCorbasiGame');
  };

  const handleHarfCorbasiComplete = (score, stars) => {
    // Seviyeyi tamamlanmış olarak işaretle
    setHarfCorbasiCompletedLevels(prev => {
      const newSet = new Set(prev);
      newSet.add(harfCorbasiLevel);
      return newSet;
    });

    // Bir sonraki seviyeyi aç
    setHarfCorbasiLevel(harfCorbasiLevel + 1);
    setCurrentScreen('harfCorbasiLevelSelect');
  };

  if (currentScreen === 'home') {
    return (
      <View style={styles.fullScreenContainer}>
        <StatusBar style="light" />
        <Home onSelectGame={handleSelectGame} />
      </View>
    );
  }

  if (currentScreen === 'levelSelect') {
    return (
      <View style={styles.fullScreenContainer}>
        <StatusBar style="light" />
        <LevelSelect
          onSelectLevel={handleSelectLevel}
          onBackToHome={handleBackToHome}
          currentLevel={currentLevel}
          newlyUnlockedLevel={newlyUnlockedLevel}
          completedLevels={completedLevels}
        />
      </View>
    );
  }

  if (currentScreen === 'harfCorbasiLevelSelect') {
    return (
      <View style={styles.fullScreenContainer}>
        <StatusBar style="light" />
        <HarfCorbasiLevelSelect
          onSelectLevel={handleHarfCorbasiSelectLevel}
          onBackToHome={handleBackToHome}
          currentLevel={harfCorbasiLevel}
          completedLevels={harfCorbasiCompletedLevels}
        />
      </View>
    );
  }

  if (currentScreen === 'harfCorbasiGame') {
    return (
      <View style={styles.fullScreenContainer}>
        <StatusBar style="light" />
        <HarfCorbasiGame
          level={harfCorbasiLevel}
          onComplete={handleHarfCorbasiComplete}
          onBackToHome={handleBackToHome}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      <View style={styles.gameContainer}>
        <View style={styles.gameHeader}>
          <TouchableOpacity
            onPress={handleBackToHome}
            style={styles.backButton}
          >
            <Text style={styles.backButtonText}>🏠 Anasayfa</Text>
          </TouchableOpacity>
          <Text style={styles.levelText}>Seviye {currentLevel}</Text>
          <Text style={styles.attemptsText}>
            Attempt {attempts}/{maxAttempts}
          </Text>
        </View>

        <GameBoard
          wordLength={wordLength}
          guesses={guesses}
          currentGuess={currentGuess}
          maxAttempts={maxAttempts}
          getTileColor={getTileColor}
          animatingRow={animatingRow}
          tileColors={tileColors}
          attempts={attempts}
        />

        {/* Test için doğru kelime gösterimi */}
        <View style={styles.testWordContainer}>
          <Text style={styles.testWordText}>Doğru Kelime: {targetWord}</Text>
        </View>

        <Keyboard
          onKeyPress={handleKeyPress}
          letterStates={letterStates}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    backgroundColor: '#FFFFFF',
  },
  fullScreenContainer: {
    flex: 1,
    backgroundColor: '#000000',
  },
  gameContainer: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 20,
    justifyContent: 'space-between',
    paddingBottom: 40,
  },
  gameHeader: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 10,
  },
  backButton: {
    position: 'absolute',
    left: 0,
    top: 0,
    padding: 10,
  },
  backButtonText: {
    fontSize: 16,
    color: '#6B7280',
    fontWeight: '600',
  },
  levelText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 5,
  },
  attemptsText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 20,
  },
  testWordContainer: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: '#FEF3C7',
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: '#F59E0B',
  },
  testWordText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#92400E',
    textAlign: 'center',
  },
});

