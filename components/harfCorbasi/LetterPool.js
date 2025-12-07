import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

const LetterPool = ({ letters, onLetterPress, disabled }) => {
    return (
        <View style={styles.container}>
            <View style={styles.grid}>
                {letters.map((letter) => (
                    <TouchableOpacity
                        key={letter.id}
                        onPress={() => !disabled && !letter.isUsed && onLetterPress(letter)}
                        disabled={disabled || letter.isUsed}
                        activeOpacity={0.7}
                        style={styles.letterWrapper}
                    >
                        <LinearGradient
                            colors={
                                letter.isUsed
                                    ? ['#9CA3AF', '#6B7280']
                                    : letter.isSelected
                                        ? ['#F59E0B', '#D97706']
                                        : ['#667eea', '#764ba2']
                            }
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={[
                                styles.letterCard,
                                letter.isUsed && styles.letterCardUsed,
                            ]}
                        >
                            <Text style={[
                                styles.letterText,
                                letter.isUsed && styles.letterTextUsed,
                            ]}>
                                {letter.char}
                            </Text>
                        </LinearGradient>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingVertical: 20,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: 12,
    },
    letterWrapper: {
        width: (width - 80) / 4,
        height: (width - 80) / 4,
    },
    letterCard: {
        width: '100%',
        height: '100%',
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6,
        borderWidth: 2,
        borderColor: 'rgba(255, 255, 255, 0.3)',
    },
    letterCardUsed: {
        opacity: 0.4,
    },
    letterText: {
        fontSize: 32,
        fontWeight: '900',
        color: '#FFFFFF',
        textShadowColor: 'rgba(0, 0, 0, 0.3)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    letterTextUsed: {
        opacity: 0.5,
    },
});

export default LetterPool;
