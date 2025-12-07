import { View, Text, StyleSheet, Dimensions, PanResponder } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Line } from 'react-native-svg';
import { useRef, useState, useMemo, useCallback } from 'react';

const { width } = Dimensions.get('window');
const CENTER_X = width / 2;
const CENTER_Y = 280;

const LetterPoolCircle = ({ letters, onWordComplete, disabled }) => {
    const [selectedPath, setSelectedPath] = useState([]);
    const [currentTouch, setCurrentTouch] = useState(null);
    const containerRef = useRef(null);
    const layoutRef = useRef(null);
    const selectedPathRef = useRef([]);

    // selectedPath değiştiğinde ref'i güncelle
    selectedPathRef.current = selectedPath;

    const findLetterAtPosition = useCallback((pageX, pageY) => {
        if (!layoutRef.current) return null;

        const localX = pageX - layoutRef.current.x;
        const localY = pageY - layoutRef.current.y;

        return letters.find(letter => {
            const letterX = CENTER_X + letter.x;
            const letterY = CENTER_Y + letter.y;
            const distance = Math.sqrt(
                Math.pow(localX - letterX, 2) + Math.pow(localY - letterY, 2)
            );
            return distance < 45;
        });
    }, [letters]);

    const panResponder = useMemo(() => PanResponder.create({
        onStartShouldSetPanResponder: () => !disabled,
        onMoveShouldSetPanResponder: () => !disabled,

        onPanResponderGrant: (evt) => {
            const { pageX, pageY } = evt.nativeEvent;
            const letter = findLetterAtPosition(pageX, pageY);
            if (letter) {
                selectedPathRef.current = [letter];
                setSelectedPath([letter]);
            }
        },

        onPanResponderMove: (evt) => {
            const { pageX, pageY } = evt.nativeEvent;

            if (layoutRef.current) {
                const localX = pageX - layoutRef.current.x;
                const localY = pageY - layoutRef.current.y;
                setCurrentTouch({ x: localX, y: localY });
            }

            const letter = findLetterAtPosition(pageX, pageY);
            if (letter && !selectedPathRef.current.find(l => l.id === letter.id)) {
                const newPath = [...selectedPathRef.current, letter];
                selectedPathRef.current = newPath;
                setSelectedPath(newPath);
            }
        },

        onPanResponderRelease: () => {
            if (selectedPathRef.current.length >= 3) {
                const word = selectedPathRef.current.map(l => l.char).join('');
                onWordComplete(word);
            }
            selectedPathRef.current = [];
            setSelectedPath([]);
            setCurrentTouch(null);
        },
    }), [disabled, findLetterAtPosition, onWordComplete]);

    const onLayout = () => {
        containerRef.current?.measureInWindow((x, y, w, h) => {
            layoutRef.current = { x, y, width: w, height: h };
        });
    };

    return (
        <View
            ref={containerRef}
            style={styles.container}
            onLayout={onLayout}
            {...panResponder.panHandlers}
        >
            {/* SVG Lines */}
            <Svg style={styles.svg}>
                {selectedPath.map((letter, index) => {
                    if (index === 0) return null;
                    const prevLetter = selectedPath[index - 1];
                    return (
                        <Line
                            key={`line-${index}`}
                            x1={CENTER_X + prevLetter.x}
                            y1={CENTER_Y + prevLetter.y}
                            x2={CENTER_X + letter.x}
                            y2={CENTER_Y + letter.y}
                            stroke="#F59E0B"
                            strokeWidth="4"
                            strokeLinecap="round"
                        />
                    );
                })}
                {currentTouch && selectedPath.length > 0 && (
                    <Line
                        x1={CENTER_X + selectedPath[selectedPath.length - 1].x}
                        y1={CENTER_Y + selectedPath[selectedPath.length - 1].y}
                        x2={currentTouch.x}
                        y2={currentTouch.y}
                        stroke="#F59E0B"
                        strokeWidth="4"
                        strokeLinecap="round"
                        opacity="0.5"
                    />
                )}
            </Svg>

            {/* Letters */}
            {letters.map((letter) => {
                const isSelected = selectedPath.find(l => l.id === letter.id);
                return (
                    <View
                        key={letter.id}
                        style={[
                            styles.letterWrapper,
                            {
                                left: CENTER_X + letter.x - 35,
                                top: CENTER_Y + letter.y - 35,
                            },
                        ]}
                        pointerEvents="none"
                    >
                        <LinearGradient
                            colors={
                                isSelected
                                    ? ['#F59E0B', '#D97706']
                                    : ['#667eea', '#764ba2']
                            }
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.letterCircle}
                        >
                            <Text style={styles.letterText}>{letter.char}</Text>
                        </LinearGradient>
                    </View>
                );
            })}

            {/* Center circle decoration */}
            <View style={styles.centerCircle} pointerEvents="none">
                <Text style={styles.centerText}>✦</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        height: 560,
        position: 'relative',
    },
    svg: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
    },
    letterWrapper: {
        position: 'absolute',
        width: 70,
        height: 70,
    },
    letterCircle: {
        width: '100%',
        height: '100%',
        borderRadius: 35,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6,
        borderWidth: 3,
        borderColor: 'rgba(255, 255, 255, 0.4)',
    },
    letterText: {
        fontSize: 32,
        fontWeight: '900',
        color: '#FFFFFF',
        textShadowColor: 'rgba(0, 0, 0, 0.3)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    centerCircle: {
        position: 'absolute',
        left: CENTER_X - 20,
        top: CENTER_Y - 20,
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 2,
        borderColor: 'rgba(255, 255, 255, 0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    centerText: {
        fontSize: 20,
        color: 'rgba(255, 255, 255, 0.5)',
    },
});

export default LetterPoolCircle;
