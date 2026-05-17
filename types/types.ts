export type RootStackParamList = {
  GameHome: undefined,
  GamePlay: {operation: Operation}
  GameOver: {score: number}
}

export  type Operation = 'addition' | 'subtraction' | 'multiplication'

export type GamePhase = 'playing' | 'correct' | 'incorrect' | 'timeout'

export type Question = {
  expression: string;
  answer: number;
};