import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
};

export default function Button({ children, className = "", ...props }: ButtonProps) {
  return (
    <button className={`rounded-md px-4 py-2 font-medium ${className}`} {...props}>
      {children}
    </button>
  );
}
