type RangeBarProps = { interval: [number, number]; answer: number; guess: number };

function position(value: number, [min, max]: [number, number]) {
  const percent = ((value - min) / (max - min)) * 50 + 25;
  return Math.min(97, Math.max(3, percent));
}

function labelAlign(percent: number) {
  if (percent < 15) return "";
  if (percent > 85) return "-translate-x-full";
  return "-translate-x-1/2";
}

export default function RangeBar({ interval, answer, guess }: RangeBarProps) {
  const answerPercent = position(answer, interval);
  const guessPercent = position(guess, interval);

  return (
    <div aria-hidden className="py-8">
      <div className="relative h-4 rounded-full border-2 border-ink bg-cream">
        <span className="absolute inset-y-0 left-1/4 w-1/2 border-x-2 border-ink bg-sun" />

        <span
          className="absolute -inset-y-2 w-1 -translate-x-1/2 rounded-full bg-ink"
          style={{ left: `${answerPercent}%` }}
        />
        <span
          className={`absolute top-full mt-3 text-sm font-bold whitespace-nowrap ${labelAlign(answerPercent)}`}
          style={{ left: `${answerPercent}%` }}
        >
          Answer {answer}
        </span>

        <span
          className="absolute top-1/2 size-5 -translate-1/2 rounded-full border-2 border-ink bg-white"
          style={{ left: `${guessPercent}%` }}
        />
        <span
          className={`absolute bottom-full mb-3 text-sm font-bold whitespace-nowrap ${labelAlign(guessPercent)}`}
          style={{ left: `${guessPercent}%` }}
        >
          You {guess}
        </span>
      </div>
    </div>
  );
}
