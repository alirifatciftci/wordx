# Harf Çorbası - Design Document

## Overview

Harf Çorbası, React Native ile geliştirilecek bir kelime oyunudur. Oyun, anagram mantığıyla çalışır ve oyunculara karışık harfler vererek bu harflerden anlamlı Türkçe kelimeler oluşturmalarını ister. Oyun, mevcut WordX oyunu ile aynı mimariyi kullanacak ve Home ekranından erişilebilir olacaktır.

## Architecture

### High-Level Architecture

```
App.js (Main Container)
├── Home (Oyun Seçimi)
├── HarfCorbasiLevelSelect (Seviye Seçimi)
└── HarfCorbasiGame (Ana Oyun)
    ├── LetterPool (Harf Havuzu)
    ├── WordInput (Kelime Oluşturma Alanı)
    ├── FoundWords (Bulunan Kelimeler Listesi)
    ├── GameControls (İpucu, Karıştır, Gönder)
    └── ProgressBar (İlerleme Göstergesi)
```

### Component Structure

1. **HarfCorbasiGame** - Ana oyun container'ı
2. **LetterPool** - Harf kartlarını gösteren component
3. **WordInput** - Seçilen harfleri gösteren alan
4. **FoundWords** - Bulunan kelimeleri listeleyen component
5. **GameControls** - Oyun kontrol butonları
6. **ProgressBar** - İlerleme çubuğu
7. **ResultScreen** - Seviye sonu ekranı
8. **HarfCorbasiLevelSelect** - Seviye seçim ekranı

## Components and Interfaces

### 1. HarfCorbasiGame Component

**Props:**
```typescript
interface HarfCorbasiGameProps {
  level: number;
  onComplete: (score: number, stars: number) => void;
  onBackToHome: () => void;
}
```

**State:**
```typescript
interface GameState {
  letterPool: Letter[];
  selectedLetters: Letter[];
  foundWords: string[];
  targetWords: string[];
  currentWord: string;
  score: number;
  hints: number;
  gameStatus: 'playing' | 'completed' | 'failed';
  showResult: boolean;
}

interface Letter {
  char: string;
  id: string;
  isUsed: boolean;
  isSelected: boolean;
}
```

### 2. LetterPool Component

**Props:**
```typescript
interface LetterPoolProps {
  letters: Letter[];
  onLetterPress: (letter: Letter) => void;
  disabled: boolean;
}
```

### 3. WordInput Component

**Props:**
```typescript
interface WordInputProps {
  selectedLetters: Letter[];
  onRemoveLetter: (index: number) => void;
  onClear: () => void;
}
```

### 4. FoundWords Component

**Props:**
```typescript
interface FoundWordsProps {
  words: string[];
  targetWord: string;
  groupByLength: boolean;
}
```

### 5. GameControls Component

**Props:**
```typescript
interface GameControlsProps {
  onSubmit: () => void;
  onShuffle: () => void;
  onHint: () => void;
  hints: number;
  canSubmit: boolean;
}
```

## Data Models

### Level Configuration

```typescript
interface LevelConfig {
  level: number;
  letterCount: number; // 6, 7, or 8
  targetWord: string; // Ana kelime (tüm harfleri kullanır)
  minWords: number; // Bulunması gereken minimum kelime sayısı
  difficulty: 'easy' | 'medium' | 'hard';
  hints: number; // Başlangıç ipucu sayısı
}
```

### Word Database

```typescript
interface WordDatabase {
  words: Map<number, string[]>; // Uzunluğa göre gruplandırılmış kelimeler
  getWordsByLength: (length: number) => string[];
  isValidWord: (word: string) => boolean;
  findAnagrams: (letters: string) => string[];
}
```

### Game Progress

```typescript
interface GameProgress {
  currentLevel: number;
  completedLevels: Set<number>;
  totalScore: number;
  achievements: Achievement[];
}

interface Achievement {
  id: string;
  name: string;
  description: string;
  unlocked: boolean;
}
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Letter Pool Generation
*For any* level, when a letter pool is generated, it should contain the correct number of letters based on difficulty (6 for easy, 7 for medium, 8 for hard) and at least one valid Turkish word should be formable from those letters.
**Validates: Requirements 1.1, 1.3, 1.4**

### Property 2: Letter Selection Uniqueness
*For any* letter in the pool, once selected, it should not be selectable again until deselected, ensuring each letter can only be used once per word attempt.
**Validates: Requirements 2.5**

### Property 3: Word Validation
*For any* submitted word, it should be accepted if and only if: (a) it exists in the Turkish word database, (b) it uses only available letters from the pool, (c) it meets minimum length requirements, and (d) it hasn't been found before.
**Validates: Requirements 3.1, 3.4, 3.5, 3.6**

### Property 4: Score Calculation
*For any* found word, the score should be calculated based on word length: 3 letters = 10 points, 4 letters = 20 points, 5+ letters = 30 points, with bonus points (50-100) added when the target word (using all letters) is found.
**Validates: Requirements 6.1, 6.2**

### Property 5: Progress Tracking
*For any* game state, the progress percentage should equal (found words count / minimum required words) * 100, and the level should be marked complete when this reaches 100%.
**Validates: Requirements 4.2, 4.4**

### Property 6: Hint System
*For any* hint usage, the hint count should decrease by 1, and when hints reach 0, the hint button should be disabled. Unused hints should carry over to the next level.
**Validates: Requirements 5.2, 5.3, 5.4**

### Property 7: Letter Shuffle Invariant
*For any* shuffle operation, the resulting letter pool should contain exactly the same letters (same characters, same count) but in a different order than before the shuffle.
**Validates: Requirements 5.5**

### Property 8: Level Difficulty Progression
*For any* level number, the letter count should be: 6 if level ≤ 15, 7 if 16 ≤ level ≤ 35, 8 if 36 ≤ level ≤ 50.
**Validates: Requirements 7.2, 7.3, 7.4**

### Property 9: Star Rating Consistency
*For any* completed level, the star rating (1-3) should be deterministic based on score thresholds, and the same score should always produce the same star rating.
**Validates: Requirements 6.3**

### Property 10: Word Database Performance
*For any* word validation request, the lookup operation should complete in less than 100ms to ensure smooth gameplay.
**Validates: Requirements 9.2**

## Error Handling

### User Input Errors

1. **Invalid Word Submission**
   - Display: "Bu kelime geçerli değil"
   - Action: Clear selected letters, shake animation

2. **Duplicate Word**
   - Display: "Bu kelimeyi zaten buldunuz"
   - Action: Clear selected letters, highlight found word

3. **Too Short Word**
   - Display: "Kelime en az X harf olmalı"
   - Action: Clear selected letters

4. **Invalid Letters**
   - Display: "Sadece verilen harfleri kullanabilirsiniz"
   - Action: Clear selected letters

### System Errors

1. **Word Database Load Failure**
   - Fallback: Use embedded word list
   - Display: Warning message to user

2. **Level Data Missing**
   - Fallback: Generate random valid level
   - Log error for debugging

## Testing Strategy

### Unit Testing

We will use **Jest** and **React Native Testing Library** for unit tests:

1. **Component Tests**
   - LetterPool rendering and interaction
   - WordInput display and letter removal
   - FoundWords list rendering
   - GameControls button states

2. **Logic Tests**
   - Word validation function
   - Score calculation
   - Level configuration
   - Hint system

3. **Integration Tests**
   - Full game flow (select letters → submit → validate)
   - Level completion flow
   - Progress persistence

### Property-Based Testing

We will use **fast-check** library for property-based testing. Each property-based test should run a minimum of 100 iterations.

**Test Tagging Format:** `// Feature: harf-corbasi, Property X: [property text]`

1. **Property 1 Test: Letter Pool Generation**
   ```javascript
   // Feature: harf-corbasi, Property 1: Letter Pool Generation
   fc.assert(
     fc.property(
       fc.integer({ min: 1, max: 50 }),
       (level) => {
         const config = getLevelConfig(level);
         const pool = generateLetterPool(config);
         const expectedCount = level <= 15 ? 6 : level <= 35 ? 7 : 8;
         return pool.length === expectedCount && 
                hasValidWord(pool, wordDatabase);
       }
     ),
     { numRuns: 100 }
   );
   ```

2. **Property 3 Test: Word Validation**
   ```javascript
   // Feature: harf-corbasi, Property 3: Word Validation
   fc.assert(
     fc.property(
       fc.array(fc.char(), { minLength: 3, maxLength: 8 }),
       fc.array(fc.char(), { minLength: 6, maxLength: 8 }),
       (word, pool) => {
         const isValid = validateWord(word.join(''), pool, wordDatabase);
         const inDatabase = wordDatabase.isValidWord(word.join(''));
         const usesOnlyPoolLetters = word.every(char => 
           pool.filter(p => p === char).length >= 
           word.filter(w => w === char).length
         );
         return isValid === (inDatabase && usesOnlyPoolLetters && word.length >= 3);
       }
     ),
     { numRuns: 100 }
   );
   ```

3. **Property 4 Test: Score Calculation**
   ```javascript
   // Feature: harf-corbasi, Property 4: Score Calculation
   fc.assert(
     fc.property(
       fc.array(fc.string({ minLength: 3, maxLength: 8 })),
       fc.boolean(),
       (words, isTargetWord) => {
         const score = calculateScore(words, isTargetWord);
         const expectedBase = words.reduce((sum, w) => {
           if (w.length === 3) return sum + 10;
           if (w.length === 4) return sum + 20;
           return sum + 30;
         }, 0);
         const expectedBonus = isTargetWord ? 50 : 0;
         return score === expectedBase + expectedBonus;
       }
     ),
     { numRuns: 100 }
   );
   ```

4. **Property 7 Test: Letter Shuffle Invariant**
   ```javascript
   // Feature: harf-corbasi, Property 7: Letter Shuffle Invariant
   fc.assert(
     fc.property(
       fc.array(fc.char(), { minLength: 6, maxLength: 8 }),
       (letters) => {
         const shuffled = shuffleLetters([...letters]);
         const sameLetters = letters.every(l => 
           shuffled.filter(s => s === l).length === 
           letters.filter(orig => orig === l).length
         );
         const differentOrder = JSON.stringify(letters) !== 
                               JSON.stringify(shuffled);
         return sameLetters && (letters.length <= 1 || differentOrder);
       }
     ),
     { numRuns: 100 }
   );
   ```

5. **Property 8 Test: Level Difficulty Progression**
   ```javascript
   // Feature: harf-corbasi, Property 8: Level Difficulty Progression
   fc.assert(
     fc.property(
       fc.integer({ min: 1, max: 50 }),
       (level) => {
         const config = getLevelConfig(level);
         if (level <= 15) return config.letterCount === 6;
         if (level <= 35) return config.letterCount === 7;
         return config.letterCount === 8;
       }
     ),
     { numRuns: 100 }
   );
   ```

## Game Flow

### 1. Level Start
```
1. Load level configuration
2. Generate letter pool from target word
3. Shuffle letters
4. Initialize game state (hints, score, found words)
5. Render game screen
```

### 2. Gameplay Loop
```
1. Player selects letters
2. Letters appear in word input area
3. Player can:
   - Continue selecting
   - Remove letters (backspace)
   - Shuffle letters
   - Use hint
   - Submit word
4. On submit:
   - Validate word
   - If valid: Add to found words, update score, check completion
   - If invalid: Show error, clear selection
5. Repeat until level complete or player quits
```

### 3. Level Completion
```
1. Check if minimum words found
2. Calculate final score
3. Determine star rating (1-3)
4. Show result screen with:
   - Score
   - Stars
   - Found words
   - Missed words
   - Next level button
5. Unlock next level
6. Save progress
```

## UI/UX Design

### Color Scheme
- Primary: `#667eea` (Purple-Blue)
- Secondary: `#764ba2` (Purple)
- Success: `#10B981` (Green)
- Error: `#EF4444` (Red)
- Warning: `#F59E0B` (Orange)
- Background: Dark gradient `['#0f0c29', '#302b63', '#24243e']`

### Layout Structure

```
┌─────────────────────────────────┐
│  ← Anasayfa    Seviye X    ⭐⭐⭐ │
├─────────────────────────────────┤
│                                 │
│  [K] [A] [R] [E] [L] [İ]       │  ← Letter Pool
│                                 │
├─────────────────────────────────┤
│                                 │
│     K  A  R  E                  │  ← Word Input
│     ▔  ▔  ▔  ▔                  │
│                                 │
├─────────────────────────────────┤
│  Bulunan Kelimeler (3/5)        │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │  ← Progress
│                                 │
│  ✓ KARE (20p)                   │
│  ✓ KALE (20p)                   │  ← Found Words
│  ✓ KREM (20p)                   │
│                                 │
├─────────────────────────────────┤
│  [💡 İpucu] [🔄 Karıştır]       │  ← Controls
│         [✓ Gönder]              │
└─────────────────────────────────┘
```

### Animations

1. **Letter Selection**: Scale + color change
2. **Word Submit**: Slide up animation
3. **Invalid Word**: Shake animation
4. **Level Complete**: Confetti + star animation
5. **Hint Reveal**: Fade in + pulse

## Performance Considerations

1. **Word Database**
   - Use Map for O(1) lookup
   - Index by word length for faster filtering
   - Lazy load if database is large

2. **Letter Pool Generation**
   - Pre-compute valid combinations
   - Cache level configurations

3. **Animations**
   - Use `useNativeDriver: true` for smooth animations
   - Limit concurrent animations

4. **State Management**
   - Use React hooks (useState, useEffect)
   - Memoize expensive calculations (useMemo)
   - Debounce rapid user inputs

## Data Storage

### AsyncStorage Schema

```javascript
{
  "harfCorbasi": {
    "currentLevel": 1,
    "completedLevels": [1, 2, 3],
    "totalScore": 1250,
    "hints": 5,
    "achievements": ["first_word", "perfect_level"],
    "settings": {
      "soundEnabled": true,
      "vibrationEnabled": true
    }
  }
}
```

## Integration with Existing App

### Home Screen Update

Add new game card to `Home.js`:

```javascript
{
  id: 'harf-corbasi',
  title: 'Harf Çorbası',
  description: 'Harflerden kelime oluştur',
  subtitle: '50 seviye • Anagram bulmaca',
  icon: 'H',
  gradient: ['#f093fb', '#f5576c'],
  stats: { levels: 50, players: '5K+' },
}
```

### App.js Navigation

Add new screens:
- `harfCorbasiLevelSelect`
- `harfCorbasiGame`

Handle game selection and navigation between screens.

## Future Enhancements

1. **Multiplayer Mode**: Real-time word competition
2. **Daily Challenge**: Special puzzle each day
3. **Leaderboards**: Global and friend rankings
4. **Achievements**: Unlock badges and rewards
5. **Themes**: Different visual themes
6. **Sound Effects**: Audio feedback for actions
7. **Tutorial**: Interactive first-time user guide
8. **Offline Mode**: Play without internet
9. **Word Definitions**: Show meanings of found words
10. **Time Challenge**: Speed mode with timer

