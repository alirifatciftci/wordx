import { View, Text, TouchableOpacity, StyleSheet, Dimensions, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

const Home = ({ onSelectGame }) => {
    const games = [
        {
            id: 'wordx',
            title: 'WordX',
            description: 'Kelime Bulmaca Oyunu',
            icon: '🎯',
            gradient: ['#8B5CF6', '#7C3AED', '#6D28D9'],
            image: require('../assets/images/bulmaca.jpg'),
        },
        // Buraya yeni oyunlar eklenecek
    ];

    return (
        <View style={styles.container}>
            <Image
                source={require('../assets/images/bulmaca.jpg')}
                style={styles.backgroundImage}
                resizeMode="cover"
            />

            <View style={styles.overlay}>
                {/* Başlık */}
                <View style={styles.header}>
                    <Text style={styles.title}>🎮 OYUNLAR</Text>
                    <Text style={styles.subtitle}>Oynamak için bir oyun seç</Text>
                </View>

                {/* Oyun Kartları */}
                <View style={styles.gamesContainer}>
                    {games.map((game) => (
                        <TouchableOpacity
                            key={game.id}
                            style={styles.gameCard}
                            onPress={() => onSelectGame(game.id)}
                            activeOpacity={0.8}
                        >
                            <View style={styles.cardGlow}>
                                <LinearGradient
                                    colors={game.gradient}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 1 }}
                                    style={styles.cardGradient}
                                >
                                    <View style={styles.cardContent}>
                                        <Text style={styles.gameIcon}>{game.icon}</Text>
                                        <Text style={styles.gameTitle}>{game.title}</Text>
                                        <Text style={styles.gameDescription}>{game.description}</Text>
                                        <View style={styles.playButton}>
                                            <Text style={styles.playButtonText}>OYNA ▶</Text>
                                        </View>
                                    </View>
                                </LinearGradient>
                            </View>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: width,
        height: height,
    },
    backgroundImage: {
        position: 'absolute',
        width: '100%',
        height: '100%',
    },
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
        paddingTop: 60,
        paddingHorizontal: 20,
    },
    header: {
        alignItems: 'center',
        marginBottom: 40,
    },
    title: {
        fontSize: 42,
        fontWeight: '900',
        color: '#FFFFFF',
        textShadowColor: 'rgba(0, 0, 0, 0.9)',
        textShadowOffset: { width: 0, height: 4 },
        textShadowRadius: 8,
        letterSpacing: 2,
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 18,
        fontWeight: '600',
        color: 'rgba(255, 255, 255, 0.9)',
        textShadowColor: 'rgba(0, 0, 0, 0.7)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    gamesContainer: {
        flex: 1,
        alignItems: 'center',
        paddingTop: 20,
    },
    gameCard: {
        width: width - 60,
        height: 220,
        marginBottom: 20,
    },
    cardGlow: {
        width: '100%',
        height: '100%',
        borderRadius: 25,
        backgroundColor: 'rgba(139, 92, 246, 0.2)',
        shadowColor: '#8B5CF6',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.8,
        shadowRadius: 20,
        elevation: 15,
    },
    cardGradient: {
        width: '100%',
        height: '100%',
        borderRadius: 25,
        borderWidth: 3,
        borderColor: 'rgba(255, 255, 255, 0.3)',
        overflow: 'hidden',
    },
    cardContent: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    gameIcon: {
        fontSize: 60,
        marginBottom: 15,
    },
    gameTitle: {
        fontSize: 32,
        fontWeight: '900',
        color: '#FFFFFF',
        textShadowColor: 'rgba(0, 0, 0, 0.8)',
        textShadowOffset: { width: 0, height: 3 },
        textShadowRadius: 6,
        letterSpacing: 2,
        marginBottom: 8,
    },
    gameDescription: {
        fontSize: 16,
        fontWeight: '600',
        color: 'rgba(255, 255, 255, 0.9)',
        textShadowColor: 'rgba(0, 0, 0, 0.6)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
        marginBottom: 20,
    },
    playButton: {
        backgroundColor: 'rgba(255, 255, 255, 0.25)',
        paddingHorizontal: 30,
        paddingVertical: 12,
        borderRadius: 25,
        borderWidth: 2,
        borderColor: 'rgba(255, 255, 255, 0.4)',
    },
    playButtonText: {
        fontSize: 18,
        fontWeight: '800',
        color: '#FFFFFF',
        textShadowColor: 'rgba(0, 0, 0, 0.6)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
        letterSpacing: 1,
    },
});

export default Home;
