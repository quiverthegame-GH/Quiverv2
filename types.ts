export enum GameState {
  START,
  LOADING,
  QUESTION_DISPLAYED,
  ANSWER_DISPLAYED,
  ERROR,
}

export interface TriviaQuestion {
  question: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  difficulty: string;
}

export type GameMode = 'Blitz' | 'Standard';