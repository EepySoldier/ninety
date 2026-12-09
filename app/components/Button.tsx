import type { ButtonHTMLAttributes } from "react";

const variants = {
  pill: "rounded-full border-2 border-ink text-[15px] font-semibold",
  icon: "grid size-12 place-items-center rounded-full border-2 border-ink bg-white",
  primary:
    "h-[60px] w-full rounded-2xl border-[3px] border-ink bg-sun text-xl font-bold shadow-press transition-[transform,box-shadow] active:translate-x-0.5 active:translate-y-0.5 active:shadow-pressed disabled:opacity-50",
};

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof variants;
  active?: boolean;
};

export function Button({
  variant = "pill",
  active = false,
  className = "",
  ...props
}: ButtonProps) {
  const tone = variant === "pill" ? (active ? "bg-ink text-cream" : "bg-white") : "";

  return (
    <button type="button" className={`${variants[variant]} ${tone} ${className}`} {...props} />
  );
}
