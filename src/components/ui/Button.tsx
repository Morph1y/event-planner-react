import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "danger";
};

export function Button({
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  const variantClass =
    variant === "primary"
      ? "border-orange-700 bg-orange-700 text-white hover:border-orange-800 hover:bg-orange-800"
      : variant === "danger"
        ? "border-red-700 bg-red-700 text-white hover:border-red-800 hover:bg-red-800"
        : "border-stone-300 bg-white text-stone-800 hover:bg-stone-100";

  return (
    <button
      {...props}
      className={`pressable inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-45 ${variantClass} ${className}`}
    />
  );
}
