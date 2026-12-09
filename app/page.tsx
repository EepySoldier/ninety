import Game from "@/app/components/Game";
import Header from "@/app/components/Header";

export default function Home() {
  return (
    <>
      <Header />
      <main className="mx-auto mt-4 max-w-160 px-6 pb-16">
        <Game />
        <p className="mt-6 text-center text-sm text-muted">New questions every day</p>
      </main>
    </>
  );
}
