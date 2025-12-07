import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Alert, TouchableOpacity, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import LetterPool from './LetterPool';
import WordInput from './WordInput';
import FoundWords from './FoundWords';
import GameControls from './GameControls';
import ProgressBar from './ProgressBar';
import {
    getLevelConfig,
    generateLetterPool,
    isValidWord,
    canFormWord,
    shuffleLetters,
    findPossibleWords,
    calculateScore,
    calculateStars,
} from '../../utils/harfCorbasiWords';

const { height } = Dimensions.get('window');

const HarfCorbasiGame = ({ level, onComplete, onBackToHome }) => {
    const [config, setConfig] = useState(null);
    const [letterPool, setLetterPool] = useState([]);
    const [selectedLetters, setSelectedLetters] = useState([]);
    const [foundWords, setFoundWords] = useState([]);
    const [hints, setHints] = useState(3);
    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
        startLevel();
    }, [level]);

    const startLevel = () => {
        const levelConfig = getLevelConfig(level);
        setConfig(levelConfig);
        setLetterPool(generateLetterPool(levelConfig.targetWord));
        setSelectedLetters([]);
        setFoundWords([]);
        setHints(levelConfig.hints);
        setErrorMessage('');
    };

    const handleLetterPress = (letter) => {
        setErrorMessage('');
        setSelectedLetters([...selectedLetters, letter]);

        // Harfi kullanılmış olarak işaretle
        setLetterPool(letterPool.map(l =>
            l.id === letter.id ? { ...l, isUsed: true } : l
        ));
    };

    const handleRemoveLetter = (index) => {
        const removedLetter = selectedLetters[index];
        setSelectedLetters(selectedLetters.filter((_, i) => i !== index));

        // Harfi tekrar kullanılabilir yap
        setLetterPool(letterPool.map(l =>
            l.id === removedLetter.id ? { ...l, isUsed: false } : l
        ));
    };

    const handleClear = () => {
        // Tüm harfleri serbest bırak
        setLetterPool(letterPool.map(l => ({ ...l, isUsed: false })));
        setSelectedLetters([]);
        setErrorMessage('');
    };

    const handleSubmit = () => {
        const word = selectedLetters.map(l => l.char).join('');

        // Minimum uzunluk kontrolü
        if (word.length < 3) {
            setErrorMessage('Kelime en az 3 harf olmalı');
            return;
        }

        // Daha önce bulunmuş mu?
        if (foundWords.includes(word)) {
            setErrorMessage('Bu kelimeyi zaten buldunuz');
            handleClear();
            return;
        }

        // Kelime geçerli mi?
        if (!isValidWord(word)) {
            setErrorMessage('Bu kelime geçerli değil');
            handleClear();
            return;
        }

        // Kelimeyi ekle
        setFoundWords([...foundWords, word]);
        handleClear();
        setErrorMessage('');

        // Seviye tamamlandı mı kontrol et
        const newFoundWords = [...foundWords, word];
        if (newFoundWords.length >= config.minWords) {
            setTimeout(() => {
                handleLevelComplete(newFoundWords);
            }, 500);
        }
    };

    const handleLevelComplete = (words) => {
        const foundTarget = words.includes(config.targetWord);
        const score = calculateScore(words, foundTarget);
        const stars = calculateStars(words.length, config.minWords, foundTarget);

        Alert.alert(
            'Seviye Tamamlandı! 🎉',
            `Puan: ${score}\nYıldız: ${'⭐'.repeat(stars)}\nBulunan Kelimeler: ${words.length}`,
            [
                {
                    text: 'Sonraki Seviye',
                    onPress: () => onComplete(score, stars),
                },
                {
                    text: 'Anasayfa',
                    onPress: onBackToHome,
                    style: 'cancel',
                },
            ]
        );
    };

    const handleShuffle = () => {
        const chars = letterPool.map(l => l.char);
        const shuffled = shuffleLetters(chars);
        setLetterPool(shuffled.map((char, index) => ({
            char,
            id: `${char}-${index}`,
            isUsed: letterPool[index].isUsed,
            isSelected: false,
        })));
    };

    const handleHint = () => {
        if (hints === 0) return;

        // Henüz bulunmamış kelimeleri bul
        const allPossible = findPossibleWords(config.targetWord);
        const notFound = allPossible.filter(w => !foundWords.includes(w));

        if (notFound.length === 0) {
            Alert.alert('İpucu', 'Tüm kelimeleri buldunuz!');
            return;
        }

        // Rastgele bir kelime seç ve ilk harfini göster
        const randomWord = notFound[Math.floor(Math.random() * notFound.length)];
        Alert.alert('İpucu 💡', `${randomWord.length} harfli bir kelime: ${randomWord[0]}...`);
        setHints(hints - 1);
    };

    if (!config) return null;

    return (
        <View style={styles.container}>
            <StatusBar style="light" />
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
                <Text style={styles.levelText}>Seviye {level}</Text>
                <View style={styles.placeholder} />
            </View>

            <LetterPool
                letters={letterPool}
                onLetterPress={handleLetterPress}
                disabled={false}
            />

            <WordInput
                selectedLetters={selectedLetters}
                onRemoveLetter={handleRemoveLetter}
                onClear={handleClear}
            />

            {errorMessage !== '' && (
                <View style={styles.errorContainer}>
                    <Text style={styles.errorText}>{errorMessage}</Text>
                </View>
            )}

            <ProgressBar current={foundWords.length} target={config.minWords} />

            <FoundWords words={foundWords} targetWord={config.targetWord} />

            <GameControls
                onSubmit={handleSubmit}
                onShuffle={handleShuffle}
                onHint={handleHint}
                hints={hints}
                canSubmit={selectedLetters.length >= 3}
            />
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
    levelText: {
        fontSize: 20,
        fontWeight: '800',
        color: '#FFFFFF',
    },
    placeholder: {
        width: 100,
    },
    errorContainer: {
        marginHorizontal: 24,
        marginVertical: 8,
        padding: 12,
        backgroundColor: 'rgba(239, 68, 68, 0.2)',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(239, 68, 68, 0.3)',
    },
    errorText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#EF4444',
        textAlign: 'center',
    },
});

export default HarfCorbasiGame;
