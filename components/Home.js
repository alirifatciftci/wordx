import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const Home = ({ onSelectGame }) => {
    const games = [
        {
            id: 'wordx',
            title: 'WordX',
            description: 'Kelime tahmin oyunu',
            icon: 'W',
            gradient: ['#667eea', '#764ba2'],
            color: '#667eea',
        },
        {
            id: 'harf-corbasi',
            title: 'Harf Çorbası',
            description: 'Harflerden kelime oluştur',
            icon: 'H',
            gradient: ['#f093fb', '#f5576c'],
            color: '#f093fb',
        },
    ];

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#0f0c29', '#302b63', '#24243e']}
                style={styles.background}
            />

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.appName}>Puzzle Games</Text>
                    <Text style={styles.subtitle}>Oynamak için bir oyun seç</Text>
                </View>

                {/* Games Grid */}
                <View style={styles.gamesContainer}>
                    {games.map((game, index) => (
                        <TouchableOpacity
                            key={game.id}
                            style={[styles.gameCard, index > 0 && styles.gameCardSpacing]}
                            onPress={() => onSelectGame(game.id)}
                            activeOpacity={0.9}
                        >
                            <LinearGradient
                                colors={game.gradient}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 1 }}
                                style={styles.cardGradient}
                            >
                                {/* Decorative circles */}
                                <View style={[styles.decorCircle, styles.decorCircle1]} />
                                <View style={[styles.decorCircle, styles.decorCircle2]} />

                                <View style={styles.cardContent}>
                                    {/* Icon */}
                                    <View style={styles.iconCircle}>
                                        <Text style={styles.iconText}>{game.icon}</Text>
                                    </View>

                                    {/* Info */}
                                    <View style={styles.gameInfo}>
                                        <Text style={styles.gameTitle}>{game.title}</Text>
                                        <Text style={styles.gameDescription}>{game.description}</Text>
                                    </View>

                                    {/* Arrow */}
                                    <View style={styles.arrowContainer}>
                                        <Text style={styles.arrow}>→</Text>
                                    </View>
                                </View>
                            </LinearGradient>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Coming Soon */}
                <View style={styles.comingSoonSection}>
                    <Text style={styles.comingSoonTitle}>Yakında</Text>
                    <View style={styles.comingSoonGrid}>
                        {[1, 2].map((item) => (
                            <View key={item} style={styles.comingSoonCard}>
                                <Text style={styles.lockIcon}>🔒</Text>
                                <Text style={styles.comingSoonText}>Yeni Oyun</Text>
                            </View>
                        ))}
                    </View>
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
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 40,
    },
    header: {
        paddingTop: 70,
        paddingHorizontal: 28,
        marginBottom: 40,
        alignItems: 'center',
    },
    appName: {
        fontSize: 36,
        fontWeight: '900',
        color: '#FFFFFF',
        letterSpacing: 1,
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        fontWeight: '500',
        color: 'rgba(255, 255, 255, 0.6)',
        letterSpacing: 0.3,
    },
    gamesContainer: {
        paddingHorizontal: 28,
    },
    gameCard: {
        width: '100%',
        height: 140,
        borderRadius: 24,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 16,
        elevation: 10,
    },
    gameCardSpacing: {
        marginTop: 20,
    },
    cardGradient: {
        flex: 1,
        position: 'relative',
    },
    decorCircle: {
        position: 'absolute',
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: 'rgba(255, 255, 255, 0.08)',
    },
    decorCircle1: {
        top: -30,
        right: -20,
    },
    decorCircle2: {
        bottom: -40,
        left: -30,
    },
    cardContent: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingVertical: 20,
    },
    iconCircle: {
        width: 70,
        height: 70,
        borderRadius: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.25)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: 'rgba(255, 255, 255, 0.4)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
    },
    iconText: {
        fontSize: 40,
        fontWeight: '900',
        color: '#FFFFFF',
    },
    gameInfo: {
        flex: 1,
        marginLeft: 20,
    },
    gameTitle: {
        fontSize: 24,
        fontWeight: '900',
        color: '#FFFFFF',
        marginBottom: 4,
        letterSpacing: 0.5,
    },
    gameDescription: {
        fontSize: 14,
        fontWeight: '500',
        color: 'rgba(255, 255, 255, 0.85)',
        letterSpacing: 0.2,
    },
    arrowContainer: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: 'rgba(255, 255, 255, 0.3)',
    },
    arrow: {
        fontSize: 24,
        fontWeight: '800',
        color: '#FFFFFF',
    },
    comingSoonSection: {
        paddingHorizontal: 28,
        marginTop: 40,
    },
    comingSoonTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#FFFFFF',
        marginBottom: 16,
        letterSpacing: 0.3,
    },
    comingSoonGrid: {
        flexDirection: 'row',
        gap: 16,
    },
    comingSoonCard: {
        flex: 1,
        height: 120,
        borderRadius: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderWidth: 2,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        borderStyle: 'dashed',
    },
    lockIcon: {
        fontSize: 32,
        marginBottom: 8,
    },
    comingSoonText: {
        fontSize: 13,
        fontWeight: '600',
        color: 'rgba(255, 255, 255, 0.5)',
        letterSpacing: 0.3,
    },
});

export default Home;
