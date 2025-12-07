import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const ProgressBar = ({ current, target }) => {
    const progress = Math.min((current / target) * 100, 100);

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.label}>İlerleme</Text>
                <Text style={styles.count}>{current} / {target}</Text>
            </View>
            <View style={styles.barContainer}>
                <View style={styles.barBackground}>
                    <LinearGradient
                        colors={['#667eea', '#764ba2']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={[styles.barFill, { width: `${progress}%` }]}
                    />
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 24,
        paddingVertical: 16,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: 'rgba(255, 255, 255, 0.8)',
    },
    count: {
        fontSize: 16,
        fontWeight: '800',
        color: '#FFFFFF',
    },
    barContainer: {
        height: 12,
        borderRadius: 6,
        overflow: 'hidden',
    },
    barBackground: {
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 6,
    },
    barFill: {
        height: '100%',
        borderRadius: 6,
    },
});

export default ProgressBar;
