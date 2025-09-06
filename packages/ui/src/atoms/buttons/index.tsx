import { forwardRef, type ReactNode, type ButtonHTMLAttributes } from "react";
import { ButtonRoot, ButtonContent, ButtonIcon } from "./styles";

export type Variant = "primary" | "secondary" | "tertiary" | "ghost";
export type Size = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Button content */
  children: ReactNode;
  /** Visual variant */
  variant?: Variant;
  /** Size */
  size?: Size;
  /** Show loading state and disable interactions */
  loading?: boolean;
  /** Expand to full width */
  fullWidth?: boolean;
  /** Icon shown before the content */
  startIcon?: ReactNode;
  /** Icon shown after the content */
  endIcon?: ReactNode;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(props, ref) {
    const {
      children,
      variant = "primary",
      size = "md",
      loading = false,
      fullWidth = false,
      startIcon,
      endIcon,
      disabled,
      type,
      ...rest
    } = props;

    const isDisabled = Boolean(disabled) || loading;

    const typeAttr =
      (type as "submit" | "reset" | "button" | undefined) ?? "button";

    return (
      <ButtonRoot
        $fullWidth={fullWidth}
        $isDisabled={isDisabled}
        $loading={Boolean(loading)}
        $size={size}
        $variant={variant}
        aria-busy={loading || undefined}
        disabled={isDisabled}
        ref={ref}
        type={typeAttr}
        {...rest}
      >
        {startIcon ? (
          <ButtonIcon $position="start">{startIcon}</ButtonIcon>
        ) : null}
        <ButtonContent>{children}</ButtonContent>
        {endIcon ? <ButtonIcon $position="end">{endIcon}</ButtonIcon> : null}
      </ButtonRoot>
    );
  }
);

Button.displayName = "Button";

export { Button };
