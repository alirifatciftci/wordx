import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const GameControls = ({ onSubmit, onShuffle, onHint, hints, canSubmit }) => {
    return (
        <View style={styles.container}>
            <View style={styles.topRow}>
                <TouchableOpacity
                    onPress={onHint}
                    disabled={hints === 0}
                    style={[styles.button, styles.hintButton, hints === 0 && styles.buttonDisabled]}
                >
                    <Text style={styles.buttonIcon}>💡</Text>
                    <Text style={styles.buttonText}>İpucu ({hints})</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={onShuffle}
                    style={[styles.button, styles.shuffleButton]}
                >
                    <Text style={styles.buttonIcon}>🔄</Text>
                    <Text style={styles.buttonText}>Karıştır</Text>
                </TouchableOpacity>
            </View>

            <TouchableOpacity
                onPress={onSubmit}
                disabled={!canSubmit}
                style={[styles.submitButton, !canSubmit && styles.buttonDisabled]}
            >
                <Text style={styles.submitButtonText}>Gönder</Text>
                <Text style={styles.submitButtonIcon}>→</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 24,
        paddingVertical: 20,
        gap: 12,
    },
    topRow: {
        flexDirection: 'row',
        gap: 12,
    },
    button: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 14,
        borderRadius: 16,
        gap: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 3,
    },
    hintButton: {
        backgroundColor: 'rgba(245, 158, 11, 0.2)',
        borderWidth: 2,
        borderColor: 'rgba(245, 158, 11, 0.4)',
    },
    shuffleButton: {
        backgroundColor: 'rgba(139, 92, 246, 0.2)',
        borderWidth: 2,
        borderColor: 'rgba(139, 92, 246, 0.4)',
    },
    buttonIcon: {
        fontSize: 20,
    },
    buttonText: {
        fontSize: 15,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    submitButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        paddingVertical: 16,
        borderRadius: 16,
        gap: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6,
    },
    submitButtonText: {
        fontSize: 18,
        fontWeight: '800',
        color: '#667eea',
        letterSpacing: 0.5,
    },
    submitButtonIcon: {
        fontSize: 20,
        fontWeight: '800',
        color: '#667eea',
    },
    buttonDisabled: {
        opacity: 0.4,
    },
});

export default GameControls;
