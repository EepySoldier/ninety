import Header from "@/app/components/Header";
import QuestionCard from "@/app/components/QuestionCard";

const question = {
  text: "How tall is the Burj Khalifa in Dubai?",
  answerUnit: "meters",
};

export default function Home() {
  return (
    <>
      <Header />
      <main className="mx-auto mt-4 max-w-160 px-6 pb-16">
        <QuestionCard question={question} current={2} total={5} level="medium" />
        <p className="mt-6 text-center text-sm text-muted">New questions every day</p>
      </main>
    </>
  );
}
