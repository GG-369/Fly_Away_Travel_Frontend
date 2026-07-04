import type { InputHTMLAttributes } from "react";

type TextInputProps = InputHTMLAttributes<HTMLInputElement>;

function TextInput({ className = "", ...props }: TextInputProps) {
  return (
    <input
      className={`w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500 ${className}`}
      {...props}
    />
  );
}

export default TextInput;