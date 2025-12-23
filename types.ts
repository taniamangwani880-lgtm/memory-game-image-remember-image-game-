
export enum Difficulty {
  EASY = 'Easy',
  MEDIUM = 'Medium',
  HARD = 'Hard'
}

export interface DifficultySettings {
  rows: number;
  cols: number;
}

export type ThemeType = 'Animals' | 'Fruits' | 'Space' | 'Food' | 'Nature';

export interface CardData {
  id: string;
  value: string;
  isFlipped: boolean;
  isMatched: boolean;
  colorClass: string;
}

export interface GameStats {
  moves: number;
  time: number;
  bestMoves: number | null;
}
