import { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement>;

export default function Button({ className = "", ...props }: Props) {
  return (
    <button
      className={`rounded-xl px-4 py-2 text-white bg-accent hover:bg-accent-hover transition-colors font-semibold shadow-sm shadow-accent/20 disabled:opacity-60 disabled:cursor-not-allowed ${className}`}
      {...props}
    />
  );
}
