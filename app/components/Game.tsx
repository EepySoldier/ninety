"use client";

import { submitAnswer } from "@/app/actions";
import type { Level } from "@/app/questions";
import { useState, useTransition } from "react";
import QuestionCard from "./QuestionCard";

export type PublicQuestion = { id: number; text: string; answerUnit: string };

export default function Game({ questions }: { questions: PublicQuestion[] }) {
  const [index, setIndex] = useState(0);
  const [level, setLevel] = useState<Level>("medium");
  const [answer, setAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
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
    if (answer === null) return;
    startTransition(async () => {
      const correct = await submitAnswer(question.id, level, answer);
      if (correct) setScore((s) => s + 1);
      setIndex((i) => i + 1);
      setAnswer(null);
    });
  }

  return (
    <QuestionCard
      question={question}
      currentQuestion={index + 1}
      level={level}
      onLevelChange={setLevel}
      answer={answer}
      onAnswerChange={setAnswer}
      onSubmit={handleSubmit}
      submitting={submitting}
    />
  );
}
