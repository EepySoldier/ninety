"use server";

import { questions, type Level } from "./questions";

export async function submitAnswer(id: number, level: Level, value: number): Promise<boolean> {
  const question = Number.isInteger(id) ? questions[id] : undefined;
  if (!question || !Object.hasOwn(question.intervals, level) || !Number.isFinite(value)) {
    throw new Error("Invalid answer");
  }
  const [min, max] = question.intervals[level];
  return value >= min && value <= max;
}
