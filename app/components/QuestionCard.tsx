import { type Level } from "../questions";
import { Button } from "./Button";

const LEVELS: readonly Level[] = ["easy", "medium", "hard"];

const MAXQUESTIONS = 5;

type QuestionCardProps = {
  question: { text: string; answerUnit: string };
  currentQuestion: number;
  onQuestionChange: (question: number) => void;
  level: (typeof LEVELS)[number];
  onLevelChange: (level: Level) => void;
  answer: number | null;
  onAnswerChange: (answer: number | null) => void;
};

export default function QuestionCard({
  question,
  currentQuestion,
  onQuestionChange,
  level,
  onLevelChange,
  answer,
  onAnswerChange,
}: QuestionCardProps) {
  return (
    <section className="flex flex-col gap-6 rounded-3xl border-[3px] border-ink bg-white p-6 shadow-card sm:p-10">
      <div
        role="progressbar"
        aria-label="Question progress"
        aria-valuemin={1}
        aria-valuenow={currentQuestion}
        aria-valuetext={`Question ${currentQuestion} of ${MAXQUESTIONS}`}
        aria-valuemax={MAXQUESTIONS}
        className="flex items-center gap-3.5"
      >
        <span className="text-sm font-bold">
          {currentQuestion} / {MAXQUESTIONS}
        </span>
        <div className="flex flex-1 gap-1.5">
          {Array.from({ length: MAXQUESTIONS }, (_, i) => (
            <span
              key={i}
              className={`h-2.5 flex-1 rounded-md border-2 border-ink ${
                i < currentQuestion ? "bg-sun" : "bg-white"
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

      <div role="group" aria-label="Difficulty" className="flex gap-2">
        {LEVELS.map((l) => (
          <Button
            key={l}
            active={l === level}
            aria-pressed={l === level}
            //setLevel
            onClick={() => onLevelChange(l)}
            className="h-11 flex-1 capitalize"
          >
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
            id="answer"
            aria-describedby="answer-unit"
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            autoComplete="off"
            value={answer ?? ""}
            onChange={(e) => {
              const digits = e.target.value.replace(/\D/g, "");
              //setAnswer
              onAnswerChange(digits === "" ? null : Number(digits));
            }}
            className="min-w-0 flex-1 bg-transparent text-[40px] font-extrabold outline-none placeholder:text-ink/45"
          />
          <span
            id="answer-unit"
            className="rounded-full border-2 border-ink bg-cream px-4 py-1.5 text-[15px] font-semibold"
          >
            {question.answerUnit}
          </span>
        </div>
      </div>

      <Button
        variant="primary"
        onClick={() => onQuestionChange(Math.min(currentQuestion + 1, MAXQUESTIONS))}
      >
        Lock it in
      </Button>
    </section>
  );
}
