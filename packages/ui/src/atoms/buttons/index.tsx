import type { ReactNode } from "react";

export interface ButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

function Button({ children, className, onClick }: ButtonProps) {
  return (
    <button className={className} onClick={() => onClick?.()}>
      {children}
    </button>
  );
}

export { Button };
