import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Dimensions, Animated } from 'react-native';

const { width } = Dimensions.get('window');
const TILE_SIZE = (width - 80) / 5 - 12;
const TILE_MARGIN = 6;

const GameBoard = ({ wordLength, guesses, currentGuess, maxAttempts, getTileColor, animatingRow, tileColors, attempts }) => {
  const allGuesses = [...guesses];
  if (currentGuess && allGuesses.length < maxAttempts) {
    allGuesses.push(currentGuess);
  }

  // Eksik satırları doldur
  while (allGuesses.length < maxAttempts) {
    allGuesses.push('');
  }

  const Tile = ({ letter, rowIndex, colIndex, guess }) => {
    const animatedValue = useRef(new Animated.Value(0)).current;
    const isAnimating = animatingRow === rowIndex && guess && guess.length === wordLength;
    const colorKey = `${rowIndex}-${colIndex}`;
    const isCurrentGuess = rowIndex === guesses.length && currentGuess;
    const finalColor = tileColors[colorKey] || getTileColor(letter, colIndex, guess, isCurrentGuess);
    const defaultColor = isCurrentGuess ? '#FFFFFF' : '#E5E7EB';

    useEffect(() => {
      if (isAnimating && colIndex < guess.length) {
        // Her harf için sırayla animasyon - beyazdan renklere
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: 300,
          delay: colIndex * 150,
          useNativeDriver: false,
        }).start();
      } else if (!isAnimating) {
        // Animasyon değilse, eğer renk varsa direkt göster
        if (tileColors[colorKey] || (guess && !isCurrentGuess)) {
          animatedValue.setValue(1);
        } else {
          animatedValue.setValue(0);
        }
      }
    }, [isAnimating, colIndex, guess, finalColor, tileColors, colorKey, isCurrentGuess]);

    const backgroundColor = animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: ['#FFFFFF', finalColor], // Beyazdan renklere
    });

    const borderColor = animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: ['#D1D5DB', finalColor !== '#E5E7EB' && finalColor !== '#FFFFFF' ? finalColor : '#D1D5DB'],
    });

    const textColor = animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: ['#1F2937', '#FFFFFF'], // Beyazdan siyaha, renkliyken beyaz
    });

    if (isAnimating) {
      return (
        <Animated.View
          style={[
            styles.tile,
            {
              backgroundColor,
              borderColor,
            },
          ]}
        >
          {letter ? (
            <Animated.Text style={[styles.tileText, { color: textColor }]}>
              {letter}
            </Animated.Text>
          ) : null}
        </Animated.View>
      );
    }

    // Eğer bu satır animasyon bittiyse ve renkleri var, renkli göster
    if (tileColors[colorKey] && guess && guess.length === wordLength) {
      return (
        <View
          style={[
            styles.tile,
            {
              backgroundColor: finalColor,
              borderColor: finalColor !== '#E5E7EB' && finalColor !== '#FFFFFF' ? finalColor : '#D1D5DB',
            },
          ]}
        >
          {letter ? <Text style={styles.tileText}>{letter}</Text> : null}
        </View>
      );
    }

    // Eğer şu an yazılan kelime ise beyaz göster (animasyon başlamadan önce)
    if (isCurrentGuess && !tileColors[colorKey] && animatingRow !== rowIndex) {
      return (
        <View
          style={[
            styles.tile,
            {
              backgroundColor: '#FFFFFF',
              borderColor: '#D1D5DB',
            },
          ]}
        >
          {letter ? <Text style={[styles.tileText, { color: '#1F2937' }]}>{letter}</Text> : null}
        </View>
      );
    }

    return (
      <View
        style={[
          styles.tile,
          {
            backgroundColor: finalColor,
            borderColor: finalColor !== '#E5E7EB' && finalColor !== '#FFFFFF' ? finalColor : '#D1D5DB',
          },
        ]}
      >
        {letter ? <Text style={styles.tileText}>{letter}</Text> : null}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {allGuesses.map((guess, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {Array.from({ length: wordLength }).map((_, colIndex) => {
            const letter = guess[colIndex] || '';
            return (
              <Tile
                key={colIndex}
                letter={letter}
                rowIndex={rowIndex}
                colIndex={colIndex}
                guess={guess}
              />
            );
          })}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 30,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 8,
  },
  tile: {
    width: TILE_SIZE,
    height: TILE_SIZE,
    borderWidth: 2,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: TILE_MARGIN,
    borderColor: '#D1D5DB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  tileText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});

export default GameBoard;

