export type Level = "easy" | "medium" | "hard";

type Interval = [min: number, max: number];

type Intervals = Record<Level, Interval>;

type Question = {
  text: string;
  answer: number;
  answerUnit: string;
  intervals: Intervals;
};

export const questions: Question[] = [
  {
    text: "How tall is the Burj Khalifa in Dubai?",
    answer: 828,
    answerUnit: "meters",
    intervals: {
      easy: [580, 1100],
      medium: [700, 950],
      hard: [780, 880],
    },
  },
  {
    text: "In what year did the Titanic sink?",
    answer: 1912,
    answerUnit: "year",
    intervals: {
      easy: [1895, 1935],
      medium: [1904, 1923],
      hard: [1910, 1915],
    },
  },
  {
    text: "How long is the Nile river (approximately)?",
    answer: 6650,
    answerUnit: "km",
    intervals: {
      easy: [4600, 8800],
      medium: [5600, 7700],
      hard: [6250, 7000],
    },
  },
  {
    text: "How many keys does a standard modern piano have?",
    answer: 88,
    answerUnit: "keys",
    intervals: {
      easy: [60, 120],
      medium: [72, 104],
      hard: [82, 94],
    },
  },
  {
    text: "In what year did humans first land on the Moon?",
    answer: 1969,
    answerUnit: "year",
    intervals: {
      easy: [1952, 1992],
      medium: [1961, 1978],
      hard: [1966, 1972],
    },
  },
  {
    text: "What is the average distance from the Earth to the Sun?",
    answer: 149.6,
    answerUnit: "million km",
    intervals: {
      easy: [105, 195],
      medium: [127, 172],
      hard: [140, 158],
    },
  },
  {
    text: "How tall is the Eiffel Tower including its antennas?",
    answer: 330,
    answerUnit: "meters",
    intervals: {
      easy: [230, 430],
      medium: [282, 375],
      hard: [313, 348],
    },
  },
  {
    text: "What is the approximate population of Poland (2023)?",
    answer: 37.6,
    answerUnit: "million people",
    intervals: {
      easy: [26, 49],
      medium: [32, 43],
      hard: [35.5, 39.5],
    },
  },
  {
    text: "In what year did the Berlin Wall fall?",
    answer: 1989,
    answerUnit: "year",
    intervals: {
      easy: [1970, 2010],
      medium: [1981, 1997],
      hard: [1986, 1992],
    },
  },
  {
    text: "How deep is the Challenger Deep in the Mariana Trench (approximately)?",
    answer: 10935,
    answerUnit: "meters",
    intervals: {
      easy: [7500, 14500],
      medium: [9300, 12600],
      hard: [10300, 11500],
    },
  },
];
