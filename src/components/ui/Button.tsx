import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

function Button({ className = "", ...props }: ButtonProps) {
  return (
    <button
      className={`rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 disabled:bg-slate-400 ${className}`}
      {...props}
    />
  );
}

export default Button;