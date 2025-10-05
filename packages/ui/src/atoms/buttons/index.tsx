import { forwardRef, type ReactNode, type ButtonHTMLAttributes } from "react";
import { ButtonRoot, ButtonContent } from "./styles";

export type Variant = "primary" | "secondary" | "tertiary";
export type Size = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Button content */
  children: ReactNode;
  /** Visual variant */
  variant?: Variant;
  /** Size */
  size?: Size;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(props, ref) {
    const { children, variant = "primary", size = "md", type, ...rest } = props;

    return (
      <ButtonRoot
        $size={size}
        $variant={variant}
        ref={ref}
        type={type ?? "button"}
        {...rest}
      >
        <ButtonContent>{children}</ButtonContent>
      </ButtonRoot>
    );
  }
);

Button.displayName = "Button";

export { Button };
