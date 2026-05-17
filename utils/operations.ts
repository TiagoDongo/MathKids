import type { Operation, GamePhase, Question } from "../types/types";

const rand  = (min: number, max: number) => {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export const  generateQuestion = (operation: Operation): Question => {
  switch (operation) {
    case 'addition': {
      const a = rand(1, 99), b = rand(1, 99)
      return {expression: `${a} +  ${b}`, answer: a+b}
    }

    case 'subtraction': {
      const a = rand(1, 99), b = rand(1, 99)
      return {expression: `${a} -  ${b}`, answer: a-b}
    }

    case 'multiplication': {
      const a = rand(1, 12), b = rand(1, 12)
      return {expression: `${a} x  ${b}`, answer: a*b}
    }
  }
}

export const FEEDBACK: Record<Exclude<GamePhase, 'playing'>, string> = {
  correct:   'Parabéns, a sua resposta está correta!',
  incorrect: 'A sua resposta está incorreta!',
  timeout:   'Desculpe! O seu tempo terminou!',
};

export type AnswerResult = 'correct' | 'incorrect';

/**
 * Verifica se a resposta do utilizador está correta
 * @param input - resposta do utilizador em string
 * @param question - pergunta atual com a resposta correta
 * @returns 'correct' se estiver certa, 'incorrect' se estiver errada
 */
export function checkAnswer(input: string, question: Question): AnswerResult {
  return parseInt(input, 10) === question.answer ? 'correct' : 'incorrect';
}