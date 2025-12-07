import { View, Text, TouchableOpacity, StyleSheet, Dimensions, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

const Home = ({ onSelectGame }) => {
    const games = [
        {
            id: 'wordx',
            title: 'WordX',
            description: 'Kelime tahmin oyunu',
            subtitle: '50 seviye • Günlük bulmaca',
            icon: 'W',
            gradient: ['#667eea', '#764ba2'],
            stats: { levels: 50, players: '10K+' },
        },
        {
            id: 'harf-corbasi',
            title: 'Harf Çorbası',
            description: 'Harflerden kelime oluştur',
            subtitle: '50 seviye • Anagram bulmaca',
            icon: 'H',
            gradient: ['#f093fb', '#f5576c'],
            stats: { levels: 50, players: '5K+' },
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
                    <View style={styles.headerTop}>
                        <View>
                            <Text style={styles.greeting}>Hoş Geldin</Text>
                            <Text style={styles.appName}>Puzzle Games</Text>
                        </View>
                        <View style={styles.profileCircle}>
                            <Text style={styles.profileIcon}>👤</Text>
                        </View>
                    </View>
                </View>

                {/* Featured Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Öne Çıkanlar</Text>

                    {games.map((game) => (
                        <TouchableOpacity
                            key={game.id}
                            style={styles.featuredCard}
                            onPress={() => onSelectGame(game.id)}
                            activeOpacity={0.95}
                        >
                            <LinearGradient
                                colors={game.gradient}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 1 }}
                                style={styles.cardGradient}
                            >
                                {/* Background Pattern */}
                                <View style={styles.patternContainer}>
                                    <View style={[styles.patternDot, { top: 20, left: 30 }]} />
                                    <View style={[styles.patternDot, { top: 60, right: 40 }]} />
                                    <View style={[styles.patternDot, { bottom: 40, left: 50 }]} />
                                    <View style={[styles.patternCircle, { top: 30, right: 30 }]} />
                                    <View style={[styles.patternCircle, { bottom: 30, left: 40 }]} />
                                </View>

                                <View style={styles.cardContent}>
                                    {/* Left Side - Icon */}
                                    <View style={styles.leftContent}>
                                        <View style={styles.iconContainer}>
                                            <Text style={styles.iconLetter}>{game.icon}</Text>
                                        </View>
                                    </View>

                                    {/* Right Side - Info */}
                                    <View style={styles.rightContent}>
                                        <View style={styles.badge}>
                                            <Text style={styles.badgeText}>YENİ</Text>
                                        </View>
                                        <Text style={styles.cardTitle}>{game.title}</Text>
                                        <Text style={styles.cardDescription}>{game.description}</Text>
                                        <Text style={styles.cardSubtitle}>{game.subtitle}</Text>

                                        {/* Stats */}
                                        <View style={styles.statsRow}>
                                            <View style={styles.statItem}>
                                                <Text style={styles.statValue}>{game.stats.levels}</Text>
                                                <Text style={styles.statLabel}>Seviye</Text>
                                            </View>
                                            <View style={styles.statDivider} />
                                            <View style={styles.statItem}>
                                                <Text style={styles.statValue}>{game.stats.players}</Text>
                                                <Text style={styles.statLabel}>Oyuncu</Text>
                                            </View>
                                        </View>

                                        {/* Play Button */}
                                        <View style={styles.playButtonWrapper}>
                                            <View style={styles.playButton}>
                                                <Text style={styles.playButtonText}>Başla</Text>
                                                <Text style={styles.playArrow}>→</Text>
                                            </View>
                                        </View>
                                    </View>
                                </View>
                            </LinearGradient>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Coming Soon Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Yakında</Text>
                    <View style={styles.comingSoonGrid}>
                        {[1, 2].map((item) => (
                            <View key={item} style={styles.comingSoonCard}>
                                <View style={styles.comingSoonIcon}>
                                    <Text style={styles.lockIcon}>🔒</Text>
                                </View>
                                <Text style={styles.comingSoonText}>Çok Yakında</Text>
                            </View>
                        ))}
                    </View>
                </View>

                <View style={styles.bottomSpacer} />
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
        paddingTop: 60,
        paddingHorizontal: 24,
        marginBottom: 32,
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    greeting: {
        fontSize: 16,
        color: 'rgba(255, 255, 255, 0.6)',
        marginBottom: 4,
        fontWeight: '500',
    },
    appName: {
        fontSize: 32,
        fontWeight: '800',
        color: '#FFFFFF',
        letterSpacing: 0.5,
    },
    profileCircle: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    profileIcon: {
        fontSize: 24,
    },
    section: {
        paddingHorizontal: 24,
        marginBottom: 32,
    },
    sectionTitle: {
        fontSize: 22,
        fontWeight: '700',
        color: '#FFFFFF',
        marginBottom: 16,
        letterSpacing: 0.3,
    },
    featuredCard: {
        width: '100%',
        height: 280,
        borderRadius: 24,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 0.4,
        shadowRadius: 24,
        elevation: 12,
    },
    cardGradient: {
        flex: 1,
        position: 'relative',
    },
    patternContainer: {
        position: 'absolute',
        width: '100%',
        height: '100%',
    },
    patternDot: {
        position: 'absolute',
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
    },
    patternCircle: {
        position: 'absolute',
        width: 40,
        height: 40,
        borderRadius: 20,
        borderWidth: 2,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    cardContent: {
        flex: 1,
        flexDirection: 'row',
        padding: 24,
    },
    leftContent: {
        width: 100,
        justifyContent: 'center',
        alignItems: 'center',
    },
    iconContainer: {
        width: 80,
        height: 80,
        borderRadius: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: 'rgba(255, 255, 255, 0.3)',
    },
    iconLetter: {
        fontSize: 48,
        fontWeight: '900',
        color: '#FFFFFF',
    },
    rightContent: {
        flex: 1,
        paddingLeft: 16,
        justifyContent: 'space-between',
    },
    badge: {
        alignSelf: 'flex-start',
        backgroundColor: 'rgba(255, 255, 255, 0.25)',
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
        marginBottom: 8,
    },
    badgeText: {
        fontSize: 11,
        fontWeight: '800',
        color: '#FFFFFF',
        letterSpacing: 1,
    },
    cardTitle: {
        fontSize: 28,
        fontWeight: '900',
        color: '#FFFFFF',
        marginBottom: 4,
        letterSpacing: 0.5,
    },
    cardDescription: {
        fontSize: 15,
        color: 'rgba(255, 255, 255, 0.85)',
        marginBottom: 4,
        fontWeight: '500',
    },
    cardSubtitle: {
        fontSize: 13,
        color: 'rgba(255, 255, 255, 0.7)',
        marginBottom: 16,
        fontWeight: '500',
    },
    statsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    statItem: {
        flex: 1,
    },
    statValue: {
        fontSize: 20,
        fontWeight: '800',
        color: '#FFFFFF',
        marginBottom: 2,
    },
    statLabel: {
        fontSize: 12,
        color: 'rgba(255, 255, 255, 0.7)',
        fontWeight: '500',
    },
    statDivider: {
        width: 1,
        height: 30,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        marginHorizontal: 16,
    },
    playButtonWrapper: {
        alignItems: 'flex-start',
    },
    playButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 4,
    },
    playButtonText: {
        fontSize: 16,
        fontWeight: '800',
        color: '#667eea',
        marginRight: 8,
        letterSpacing: 0.3,
    },
    playArrow: {
        fontSize: 18,
        fontWeight: '800',
        color: '#667eea',
    },
    comingSoonGrid: {
        flexDirection: 'row',
        gap: 16,
    },
    comingSoonCard: {
        flex: 1,
        height: 140,
        borderRadius: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderWidth: 2,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        borderStyle: 'dashed',
    },
    comingSoonIcon: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: 'rgba(255, 255, 255, 0.08)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    lockIcon: {
        fontSize: 24,
    },
    comingSoonText: {
        fontSize: 13,
        fontWeight: '600',
        color: 'rgba(255, 255, 255, 0.5)',
        letterSpacing: 0.3,
    },
    bottomSpacer: {
        height: 20,
    },
});

export default Home;
