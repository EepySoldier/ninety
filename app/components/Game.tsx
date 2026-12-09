"use client";

import { type Level } from "@/app/questions";
import { useState } from "react";
import QuestionCard from "./QuestionCard";

const question = {
  text: "How tall is the Burj Khalifa in Dubai?",
  answerUnit: "meters",
};

export default function Game() {
  const [level, setLevel] = useState<Level>("medium");
  const [answer, setAnswer] = useState<number | null>(0);
  const [currentQuestion, setCurrentQuestion] = useState<number>(1);

  return (
    <QuestionCard
      question={question}
      currentQuestion={currentQuestion}
      onQuestionChange={setCurrentQuestion}
      level={level}
      onLevelChange={setLevel}
      answer={answer}
      onAnswerChange={setAnswer}
    />
  );
}
