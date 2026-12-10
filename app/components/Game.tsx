"use client";

import { submitAnswer, type AnswerResult } from "@/app/actions";
import type { Level } from "@/app/questions";
import { useState, useTransition } from "react";
import QuestionCard from "./QuestionCard";

export type PublicQuestion = { id: number; text: string; answerUnit: string };

export default function Game({ questions }: { questions: PublicQuestion[] }) {
  const [index, setIndex] = useState(0);
  const [level, setLevel] = useState<Level>("medium");
  const [guess, setGuess] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [result, setResult] = useState<AnswerResult | null>(null);
  const [submitting, startTransition] = useTransition();

  if (index >= questions.length) {
    return (
      <section className="flex flex-col gap-3 rounded-3xl border-[3px] border-ink bg-white p-6 text-center shadow-card sm:p-10">
        <h1 className="text-[32px] leading-[1.1] font-extrabold tracking-[-0.03em] sm:text-[44px]">
          All done!
        </h1>
        <p className="text-lg">
          You got {score} / {questions.length} right.
        </p>
      </section>
    );
  }

  const question = questions[index];

  function handleSubmit() {
    if (guess === null) return;
    startTransition(async () => {
      const outcome = await submitAnswer(question.id, level, guess);
      if (outcome.correct) setScore((prev) => prev + 1);
      setResult(outcome);
    });
  }

  function handleNext() {
    setResult(null);
    setGuess(null);
    setIndex((i) => i + 1);
  }

  return (
    <QuestionCard
      question={question}
      currentQuestion={index + 1}
      level={level}
      onLevelChange={setLevel}
      guess={guess}
      onGuessChange={setGuess}
      onSubmit={handleSubmit}
      submitting={submitting}
      result={result}
      onNext={handleNext}
      isLast={index + 1 >= questions.length}
    />
  );
}
