export enum Difficulty {
  EASY = 'Easy', // Sums up to 10
  MEDIUM = 'Medium', // Sums up to 20
  HARD = 'Hard', // Sums up to 50
}

export enum Theme {
  SPACE = 'Space',
  ANIMALS = 'Animals',
  SUPERHEROES = 'Superheroes',
  OCEAN = 'Ocean',
  MAGIC = 'Magic',
}

export interface MathProblem {
  questionText: string;
  number1: number;
  number2: number;
  answer: number;
  visualEmoji: string;
  encouragement: string;
}

export type GameState = 'MENU' | 'PLAYING' | 'GAME_OVER';
