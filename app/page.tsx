import Game from "@/app/components/Game";
import Header from "@/app/components/Header";
import { MAXQUESTIONS } from "@/app/constants";
import { questions } from "@/app/questions";

const todaysQuestions = questions
  .slice(0, MAXQUESTIONS)
  .map(({ text, answerUnit }, id) => ({ id, text, answerUnit }));

export default function Home() {
  return (
    <>
      <Header />
      <main className="mx-auto mt-4 max-w-160 px-6 pb-16">
        <Game questions={todaysQuestions} />
        <p className="mt-6 text-center text-sm text-muted">New questions every day</p>
      </main>
    </>
  );
}
