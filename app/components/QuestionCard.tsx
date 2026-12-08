"use client";

import { useState } from "react";
import { type Level } from "../questions";
import { Button } from "./Button";

const LEVELS: readonly Level[] = ["easy", "medium", "hard"];

type QuestionCardProps = {
  question: { text: string; answerUnit: string };
  current: number;
  total: number;
  level: (typeof LEVELS)[number];
};

export default function QuestionCard({ question, current, total, level }: QuestionCardProps) {
  const [answer, setAnswer] = useState<number | null>(0);

  return (
    <section className="flex flex-col gap-6 rounded-3xl border-[3px] border-ink bg-white p-6 shadow-card sm:p-10">
      <div
        role="progressbar"
        aria-label="Question progress"
        aria-valuemin={1}
        aria-valuenow={current}
        aria-valuemax={total}
        className="flex items-center gap-3.5"
      >
        <span className="text-sm font-bold">
          {current} / {total}
        </span>
        <div className="flex flex-1 gap-1.5">
          {Array.from({ length: total }, (_, i) => (
            <span
              key={i}
              className={`h-2.5 flex-1 rounded-md border-2 border-ink ${
                i < current ? "bg-sun" : "bg-white"
              }`}
            />
          ))}
        </div>
      </div>

      <div>
        <h1 className="text-[32px] leading-[1.1] font-extrabold tracking-[-0.03em] sm:text-[44px]">
          {question.text}
        </h1>
        <p className="mt-3 leading-snug text-muted">Take a guess.</p>
      </div>

      <div className="flex gap-2">
        {LEVELS.map((l) => (
          <Button key={l} active={l === level} className="h-11 flex-1 capitalize">
            {l}
          </Button>
        ))}
      </div>

      <div>
        <label htmlFor="answer" className="block text-sm font-bold">
          Your answer
        </label>
        <div className="mt-2 flex items-center gap-3 rounded-2xl border-[3px] border-ink bg-white py-2.5 pr-3 pl-5">
          <input
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            autoComplete="off"
            value={answer ?? ""}
            onChange={(e) => {
              const digits = e.target.value.replace(/\D/g, "");
              setAnswer(digits === "" ? null : Number(digits));
            }}
            className="min-w-0 flex-1 bg-transparent text-[40px] font-extrabold outline-none placeholder:text-ink/45"
          />
          <span className="rounded-full border-2 border-ink bg-cream px-4 py-1.5 text-[15px] font-semibold">
            {question.answerUnit}
          </span>
        </div>
      </div>

      <Button variant="primary">Lock it in</Button>
    </section>
  );
}
