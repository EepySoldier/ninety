"use server";

import { questions, type Level } from "./questions";

export type AnswerResult = { correct: boolean; answer: number; interval: [number, number] };

export async function submitAnswer(id: number, level: Level, guess: number): Promise<AnswerResult> {
  const question = Number.isInteger(id) ? questions[id] : undefined;
  if (!question || !Object.hasOwn(question.intervals, level) || !Number.isFinite(guess)) {
    throw new Error("Invalid answer");
  }
  const interval = question.intervals[level];
  const [min, max] = interval;
  return { correct: guess >= min && guess <= max, answer: question.answer, interval };
}
