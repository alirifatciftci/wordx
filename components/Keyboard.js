import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

const Keyboard = ({ onKeyPress, letterStates }) => {
  const topRow = ['Q', 'E', 'R', 'T', 'Y', 'U', 'İ', 'O', 'P', 'Ğ', 'Ü'];
  const middleRow = ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'Ş'];
  const bottomRow = ['Z', 'C', 'V', 'B', 'N', 'M', 'Ö', 'Ç'];

  const getKeyColor = (letter) => {
    const state = letterStates[letter];
    switch (state) {
      case 'correct':
        return '#10B981';
      case 'present':
        return '#F59E0B';
      case 'absent':
        return '#6B7280';
      default:
        return '#F3F4F6';
    }
  };

  const getKeyTextColor = (letter) => {
    const state = letterStates[letter];
    return state ? '#FFFFFF' : '#1F2937';
  };

  const renderKey = (key, isSpecial = false) => {
    const backgroundColor = isSpecial ? (key === 'ENTER' ? '#10B981' : '#9CA3AF') : getKeyColor(key);
    const textColor = isSpecial ? '#FFFFFF' : getKeyTextColor(key);

    return (
      <TouchableOpacity
        key={key}
        style={[
          styles.key,
          { backgroundColor },
          isSpecial && styles.specialKey,
        ]}
        onPress={() => onKeyPress(key)}
      >
        <Text style={[styles.keyText, { color: textColor }]}>
          {key === 'BACKSPACE' ? '⌫' : key === 'ENTER' ? '✓' : key}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {topRow.map(key => renderKey(key))}
      </View>
      <View style={styles.row}>
        {middleRow.map(key => renderKey(key))}
      </View>
      <View style={styles.row}>
        {renderKey('ENTER', true)}
        {bottomRow.map(key => renderKey(key))}
        {renderKey('BACKSPACE', true)}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingHorizontal: 8,
    paddingBottom: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    width: '100%',
  },
  key: {
    flex: 1,
    maxWidth: 58,
    height: 56,
    marginHorizontal: 4,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  specialKey: {
    flex: 1.5,
    maxWidth: 90,
    backgroundColor: '#9CA3AF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  keyText: {
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});

export default Keyboard;

