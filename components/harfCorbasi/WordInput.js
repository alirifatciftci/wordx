import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const WordInput = ({ selectedLetters, onRemoveLetter, onClear }) => {
    return (
        <View style={styles.container}>
            <Text style={styles.label}>Kelime</Text>
            <View style={styles.wordContainer}>
                {selectedLetters.length === 0 ? (
                    <Text style={styles.placeholder}>Harflere dokunarak kelime oluştur</Text>
                ) : (
                    <View style={styles.lettersRow}>
                        {selectedLetters.map((letter, index) => (
                            <TouchableOpacity
                                key={`${letter.id}-${index}`}
                                onPress={() => onRemoveLetter(index)}
                                style={styles.selectedLetter}
                            >
                                <Text style={styles.selectedLetterText}>{letter.char}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                )}
            </View>
            {selectedLetters.length > 0 && (
                <TouchableOpacity onPress={onClear} style={styles.clearButton}>
                    <Text style={styles.clearButtonText}>✕ Temizle</Text>
                </TouchableOpacity>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingVertical: 20,
        paddingHorizontal: 24,
    },
    label: {
        fontSize: 16,
        fontWeight: '700',
        color: '#FFFFFF',
        marginBottom: 12,
        textAlign: 'center',
    },
    wordContainer: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 16,
        padding: 20,
        minHeight: 80,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    placeholder: {
        fontSize: 14,
        color: 'rgba(255, 255, 255, 0.5)',
        fontWeight: '500',
    },
    lettersRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: 8,
    },
    selectedLetter: {
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 3,
    },
    selectedLetterText: {
        fontSize: 24,
        fontWeight: '800',
        color: '#667eea',
    },
    clearButton: {
        marginTop: 12,
        alignSelf: 'center',
        paddingHorizontal: 16,
        paddingVertical: 8,
        backgroundColor: 'rgba(239, 68, 68, 0.2)',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(239, 68, 68, 0.3)',
    },
    clearButtonText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#EF4444',
    },
});

export default WordInput;
