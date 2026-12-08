import { IoIosStats } from "react-icons/io";
import { Button } from "./Button";

export default function Header() {
  return (
    <header className="mx-auto flex max-w-[1100px] items-center justify-between px-6 py-6 sm:px-8">
      <div className="flex items-center gap-2.5 text-[28px] font-extrabold tracking-[-0.03em]">
        Ninety
        <span className="rounded-full border-2 border-ink bg-sun px-2.5 py-0.5 text-[15px] font-bold tracking-normal">
          90%
        </span>
      </div>

      <div className="flex items-center gap-3">
        <Button className="h-12 bg-white px-5">Sign in</Button>
        <Button variant="icon" aria-label="Your stats">
          <IoIosStats size={22} />
        </Button>
      </div>
    </header>
  );
}
