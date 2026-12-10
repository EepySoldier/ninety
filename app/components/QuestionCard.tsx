import type { AnswerResult } from "../actions";
import { MAXQUESTIONS } from "../constants";
import type { Level } from "../questions";
import { Button } from "./Button";
import RangeBar from "./RangeBar";

const LEVELS: readonly Level[] = ["easy", "medium", "hard"];

type QuestionCardProps = {
  question: { text: string; answerUnit: string };
  currentQuestion: number;
  level: (typeof LEVELS)[number];
  onLevelChange: (level: Level) => void;
  guess: number | null;
  onGuessChange: (guess: number | null) => void;
  onSubmit: () => void;
  submitting: boolean;
  result: AnswerResult | null;
  onNext: () => void;
  isLast: boolean;
};

export default function QuestionCard({
  question,
  currentQuestion,
  level,
  onLevelChange,
  guess,
  onGuessChange,
  onSubmit,
  submitting,
  result,
  onNext,
  isLast,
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
        <p role="status" className="mt-3 leading-snug text-muted">
          {result ? (
            <>
              <strong className="text-ink">{result.correct ? "Got it!" : "Not quite."}</strong> The
              answer is {result.answer}.
            </>
          ) : (
            "Take a guess."
          )}
        </p>
      </div>

      <div role="group" aria-label="Difficulty" className="flex gap-2">
        {LEVELS.map((option) => (
          <Button
            key={option}
            active={option === level}
            aria-pressed={option === level}
            //setLevel
            onClick={() => onLevelChange(option)}
            disabled={result !== null}
            className="h-11 flex-1 capitalize"
          >
            {option}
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
            readOnly={result !== null}
            value={guess ?? ""}
            onChange={(e) => {
              const digits = e.target.value.replace(/\D/g, "");
              //setGuess
              onGuessChange(digits === "" ? null : Number(digits));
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

      {result && guess !== null && (
        <div>
          <RangeBar interval={result.interval} answer={result.answer} guess={guess} />
          <p className="text-sm text-muted">
            <span className="capitalize">{level}</span> range: {result.interval[0]}–
            {result.interval[1]}
          </p>
        </div>
      )}

      {result ? (
        <Button key="next" variant="primary" onClick={onNext} autoFocus>
          {isLast ? "See results" : "Next question"}
        </Button>
      ) : (
        <Button
          key="lock"
          variant="primary"
          onClick={onSubmit}
          disabled={guess === null || submitting}
        >
          Lock it in
        </Button>
      )}
    </section>
  );
}
