import { useRef, useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated, Dimensions, Image, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

const HarfCorbasiLevelSelect = ({ onSelectLevel, onBackToHome, currentLevel = 1, completedLevels = new Set() }) => {
    const levelsPerPage = 9;
    const totalLevels = 50;
    const [currentPage, setCurrentPage] = useState(0);
    const totalPages = Math.ceil(totalLevels / levelsPerPage);

    const getCurrentPageLevels = () => {
        const startLevel = currentPage * levelsPerPage + 1;
        const endLevel = Math.min(startLevel + levelsPerPage - 1, totalLevels);
        const levels = [];

        for (let i = startLevel; i <= endLevel; i++) {
            let difficulty, letterCount;
            if (i <= 15) {
                difficulty = 'Kolay';
                letterCount = 6;
            } else if (i <= 35) {
                difficulty = 'Orta';
                letterCount = 7;
            } else {
                difficulty = 'Zor';
                letterCount = 8;
            }

            levels.push({
                level: i,
                difficulty,
                letterCount,
            });
        }

        return levels;
    };

    const currentLevels = getCurrentPageLevels();

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#0f0c29', '#302b63', '#24243e']}
                style={styles.background}
            />

            <View style={styles.header}>
                <TouchableOpacity onPress={onBackToHome} style={styles.backButton}>
                    <View style={styles.backButtonIcon}>
                        <Text style={styles.backIcon}>←</Text>
                    </View>
                    <Text style={styles.backButtonText}>Anasayfa</Text>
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

            <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
                <Text style={styles.title}>Seviye Seç</Text>

                <View style={styles.levelsGrid}>
                    {currentLevels.map((item) => {
                        const isCompleted = completedLevels.has(item.level);
                        const isLocked = item.level > currentLevel;

                        return (
                            <TouchableOpacity
                                key={item.level}
                                style={styles.levelCard}
                                onPress={() => !isLocked && !isCompleted && onSelectLevel(item.level)}
                                disabled={isLocked || isCompleted}
                                activeOpacity={0.8}
                            >
                                <LinearGradient
                                    colors={
                                        isLocked
                                            ? ['#4B5563', '#374151']
                                            : isCompleted
                                                ? ['#10B981', '#059669']
                                                : ['#f093fb', '#f5576c']
                                    }
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 1 }}
                                    style={styles.cardGradient}
                                >
                                    <View style={styles.cardContent}>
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
                                                <Text style={styles.difficultyText}>{item.difficulty}</Text>
                                                <Text style={styles.letterCountText}>{item.letterCount} harf</Text>
                                            </>
                                        )}
                                    </View>
                                </LinearGradient>
                            </TouchableOpacity>
                        );
                    })}
                </View>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    background: {
        position: 'absolute',
        width: '100%',
        height: '100%',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 60,
        paddingHorizontal: 24,
        paddingBottom: 16,
    },
    backButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 14,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 6,
        elevation: 4,
    },
    backButtonIcon: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: 'rgba(102, 126, 234, 0.15)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 6,
    },
    backIcon: {
        fontSize: 16,
        fontWeight: '800',
        color: '#667eea',
    },
    backButtonText: {
        fontSize: 13,
        fontWeight: '700',
        color: '#667eea',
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
    },
    pageButtonDisabled: {
        opacity: 0.4,
    },
    pageButtonText: {
        fontSize: 20,
        fontWeight: '800',
        color: '#667eea',
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingHorizontal: 24,
        paddingBottom: 40,
    },
    title: {
        fontSize: 32,
        fontWeight: '800',
        color: '#FFFFFF',
        marginBottom: 24,
        textAlign: 'center',
    },
    levelsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: 16,
    },
    levelCard: {
        width: (width - 80) / 3,
        height: (width - 80) / 3,
        borderRadius: 20,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6,
    },
    cardGradient: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    cardContent: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    levelNumber: {
        fontSize: 32,
        fontWeight: '900',
        color: '#FFFFFF',
        marginBottom: 4,
    },
    levelNumberSmall: {
        fontSize: 20,
        fontWeight: '800',
        color: '#FFFFFF',
        marginTop: 4,
    },
    difficultyText: {
        fontSize: 11,
        fontWeight: '600',
        color: 'rgba(255, 255, 255, 0.9)',
        marginBottom: 2,
    },
    letterCountText: {
        fontSize: 10,
        fontWeight: '500',
        color: 'rgba(255, 255, 255, 0.7)',
    },
    lockIcon: {
        fontSize: 32,
    },
    checkIcon: {
        fontSize: 32,
        color: '#FFFFFF',
    },
});

export default HarfCorbasiLevelSelect;
