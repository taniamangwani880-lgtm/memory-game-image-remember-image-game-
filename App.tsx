
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Difficulty, CardData, ThemeType } from './types';
import { DIFFICULTY_CONFIG, THEMES, CARD_COLORS } from './constants';
import Card from './components/Card';
import ScoreBoard from './components/ScoreBoard';
import Settings from './components/Settings';
import WinModal from './components/WinModal';

const App: React.FC = () => {
  const [difficulty, setDifficulty] = useState<Difficulty>(Difficulty.EASY);
  const [theme, setTheme] = useState<ThemeType>('Animals');
  const [cards, setCards] = useState<CardData[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [time, setTime] = useState(0);
  const [timerActive, setTimerActive] = useState(false);
  const [gameWon, setGameWon] = useState(false);
  const [bestMoves, setBestMoves] = useState<Record<string, number | null>>({
    [Difficulty.EASY]: null,
    [Difficulty.MEDIUM]: null,
    [Difficulty.HARD]: null
  });

  const timerRef = useRef<number | null>(null);

  // Initialize and persist best scores from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('memoryMatchBestMoves');
    if (saved) {
      try {
        setBestMoves(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse best scores", e);
      }
    }
  }, []);

  const initGame = useCallback(() => {
    const config = DIFFICULTY_CONFIG[difficulty];
    const totalCards = config.rows * config.cols;
    const pairsNeeded = totalCards / 2;
    
    // Pick unique icons from the selected theme
    const themeIcons = THEMES[theme].icons;
    const shuffledIcons = [...themeIcons].sort(() => Math.random() - 0.5).slice(0, pairsNeeded);
    
    // Create card pairs with random colors
    const gamePairs = shuffledIcons.flatMap((icon, idx) => {
      const colorClass = CARD_COLORS[idx % CARD_COLORS.length];
      return [
        { id: `a-${idx}`, value: icon, isFlipped: false, isMatched: false, colorClass },
        { id: `b-${idx}`, value: icon, isFlipped: false, isMatched: false, colorClass }
      ];
    });

    // Final shuffle
    const shuffledCards = gamePairs.sort(() => Math.random() - 0.5);
    
    setCards(shuffledCards);
    setFlippedCards([]);
    setMoves(0);
    setTime(0);
    setTimerActive(false);
    setGameWon(false);

    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, [difficulty, theme]);

  // Handle difficulty change
  useEffect(() => {
    initGame();
  }, [initGame]);

  // Timer logic
  useEffect(() => {
    if (timerActive && !gameWon) {
      timerRef.current = window.setInterval(() => {
        setTime(prev => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
      }
    }
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [timerActive, gameWon]);

  // Matching logic
  useEffect(() => {
    if (flippedCards.length === 2) {
      const [idx1, idx2] = flippedCards;
      const card1 = cards[idx1];
      const card2 = cards[idx2];

      if (card1.value === card2.value) {
        // Match found
        setTimeout(() => {
          setCards(prev => {
            const next = [...prev];
            next[idx1] = { ...next[idx1], isMatched: true };
            next[idx2] = { ...next[idx2], isMatched: true };
            return next;
          });
          setFlippedCards([]);
        }, 500);
      } else {
        // No match
        setTimeout(() => {
          setCards(prev => {
            const next = [...prev];
            next[idx1] = { ...next[idx1], isFlipped: false };
            next[idx2] = { ...next[idx2], isFlipped: false };
            return next;
          });
          setFlippedCards([]);
        }, 1000);
      }
    }
  }, [flippedCards, cards]);

  // Check for win
  useEffect(() => {
    if (cards.length > 0 && cards.every(c => c.isMatched)) {
      setGameWon(true);
      setTimerActive(false);
      
      // Update best moves
      setBestMoves(prev => {
        const currentBest = prev[difficulty];
        if (currentBest === null || moves < currentBest) {
          const updated = { ...prev, [difficulty]: moves };
          localStorage.setItem('memoryMatchBestMoves', JSON.stringify(updated));
          return updated;
        }
        return prev;
      });
    }
  }, [cards, difficulty, moves]);

  const handleCardClick = (index: number) => {
    if (cards[index].isFlipped || cards[index].isMatched || flippedCards.length >= 2 || gameWon) {
      return;
    }

    if (!timerActive) {
      setTimerActive(true);
    }

    const newCards = [...cards];
    newCards[index] = { ...newCards[index], isFlipped: true };
    setCards(newCards);

    const newFlipped = [...flippedCards, index];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(prev => prev + 1);
    }
  };

  const currentConfig = DIFFICULTY_CONFIG[difficulty];

  return (
    <div className="flex flex-col items-center min-h-screen p-4 sm:p-8 font-sans">
      <header className="text-center mb-8">
        <h1 className="text-4xl sm:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mb-2 drop-shadow-sm">
          MEMORY MATCH
        </h1>
        <p className="text-gray-500 font-medium tracking-wide">SHARPEN YOUR MIND, ONE PAIR AT A TIME</p>
      </header>

      <Settings 
        difficulty={difficulty} 
        theme={theme}
        onDifficultyChange={setDifficulty}
        onThemeChange={setTheme}
        onReset={initGame}
      />

      <ScoreBoard 
        moves={moves} 
        time={time} 
        bestMoves={bestMoves[difficulty]} 
      />

      <div 
        className="grid gap-3 sm:gap-4 w-full max-w-4xl px-2"
        style={{ 
          gridTemplateColumns: `repeat(${currentConfig.cols}, minmax(0, 1fr))` 
        }}
      >
        {cards.map((card, index) => (
          <Card 
            key={card.id} 
            card={card} 
            onClick={() => handleCardClick(index)}
            disabled={flippedCards.length >= 2}
          />
        ))}
      </div>

      {gameWon && (
        <WinModal 
          moves={moves} 
          time={time} 
          onRestart={initGame} 
        />
      )}

      <footer className="mt-12 text-gray-400 text-xs font-medium uppercase tracking-widest pb-8">
        Designed for Fun • 2024
      </footer>
    </div>
  );
};

export default App;
