import { View, Text, ScrollView, StyleSheet } from 'react-native';

const FoundWords = ({ words, targetWord }) => {
    // Kelimeleri uzunluğa göre grupla
    const groupedWords = words.reduce((acc, word) => {
        const length = word.length;
        if (!acc[length]) acc[length] = [];
        acc[length].push(word);
        return acc;
    }, {});

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Bulunan Kelimeler ({words.length})</Text>
            <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                {Object.keys(groupedWords)
                    .sort((a, b) => b - a)
                    .map((length) => (
                        <View key={length} style={styles.group}>
                            <Text style={styles.groupTitle}>{length} Harf</Text>
                            <View style={styles.wordsRow}>
                                {groupedWords[length].map((word, index) => {
                                    const isTarget = word === targetWord;
                                    return (
                                        <View
                                            key={`${word}-${index}`}
                                            style={[styles.wordChip, isTarget && styles.wordChipTarget]}
                                        >
                                            {isTarget && <Text style={styles.starIcon}>⭐</Text>}
                                            <Text style={[styles.wordText, isTarget && styles.wordTextTarget]}>
                                                {word}
                                            </Text>
                                        </View>
                                    );
                                })}
                            </View>
                        </View>
                    ))}
                {words.length === 0 && (
                    <Text style={styles.emptyText}>Henüz kelime bulunamadı</Text>
                )}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 24,
        paddingVertical: 16,
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
        color: '#FFFFFF',
        marginBottom: 16,
    },
    scrollView: {
        flex: 1,
    },
    group: {
        marginBottom: 16,
    },
    groupTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: 'rgba(255, 255, 255, 0.7)',
        marginBottom: 8,
    },
    wordsRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    wordChip: {
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    wordChipTarget: {
        backgroundColor: 'rgba(245, 158, 11, 0.3)',
        borderColor: 'rgba(245, 158, 11, 0.5)',
    },
    wordText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#FFFFFF',
    },
    wordTextTarget: {
        color: '#FCD34D',
        fontWeight: '800',
    },
    starIcon: {
        fontSize: 12,
    },
    emptyText: {
        fontSize: 14,
        color: 'rgba(255, 255, 255, 0.5)',
        textAlign: 'center',
        marginTop: 20,
        fontStyle: 'italic',
    },
});

export default FoundWords;
