
import { Difficulty, DifficultySettings, ThemeType } from './types';

export const DIFFICULTY_CONFIG: Record<Difficulty, DifficultySettings> = {
  [Difficulty.EASY]: { rows: 4, cols: 4 },
  [Difficulty.MEDIUM]: { rows: 4, cols: 5 },
  [Difficulty.HARD]: { rows: 6, cols: 6 },
};

export const THEMES: Record<ThemeType, { icons: string[], color: string }> = {
  Animals: {
    icons: ['dog', 'cat', 'paw', 'horse', 'fish', 'frog', 'dragon', 'hippo', 'kiwi-bird', 'otter', 'dove', 'spider', 'crow', 'feather', 'shield-dog', 'cow', 'bugs', 'shrimp'],
    color: 'bg-orange-500'
  },
  Fruits: {
    icons: ['apple-whole', 'lemon', 'carrot', 'pepper-hot', 'eggplant', 'wheat-awn', 'cookie', 'pizza-slice', 'burger', 'ice-cream', 'mitten', 'seedling', 'tree', 'leaf', 'cannabis', 'fan', 'cloud-sun-rain', 'bolt'],
    color: 'bg-green-500'
  },
  Space: {
    icons: ['rocket', 'user-astronaut', 'moon', 'sun', 'star', 'satellite', 'shuttle-space', 'meteor', 'planet-ringed', 'galactic-republic', 'galactic-senate', 'jedi', 'old-republic', 'empire', 'rebel', 'space-awesome', 'globe', 'compass'],
    color: 'bg-indigo-600'
  },
  Food: {
    icons: ['burger', 'pizza-slice', 'hotdog', 'ice-cream', 'cookie', 'bacon', 'cheese', 'drumstick-bite', 'egg', 'fish-fins', 'bowl-rice', 'wheat-awn', 'apple-whole', 'carrot', 'lemon', 'mug-hot', 'glass-water', 'wine-glass'],
    color: 'bg-red-500'
  },
  Nature: {
    icons: ['tree', 'leaf', 'mountain', 'mountain-sun', 'water', 'wind', 'snowflake', 'fire', 'cloud', 'sun', 'moon', 'seedling', 'plant-wilt', 'cloud-rain', 'cloud-bolt', 'volcano', 'rainbow', 'earth-americas'],
    color: 'bg-blue-500'
  }
};

export const CARD_COLORS = [
  'text-red-500', 'text-blue-500', 'text-green-500', 'text-yellow-500', 
  'text-purple-500', 'text-pink-500', 'text-indigo-500', 'text-orange-500',
  'text-teal-500', 'text-cyan-500', 'text-rose-500', 'text-amber-500'
];
