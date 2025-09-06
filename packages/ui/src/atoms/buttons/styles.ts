import { styled, css } from "styled-components";

interface StyledProps {
  $variant: "primary" | "secondary" | "tertiary" | "ghost";
  $size: "sm" | "md" | "lg";
  $fullWidth: boolean;
  $isDisabled: boolean;
  $loading: boolean;
}

const sizeStyles = {
  sm: css`
    padding: var(--spacing-s) var(--spacing-m);
    font-size: var(--typography-button2-size, 0.875rem);
  `,
  md: css`
    padding: var(--spacing-m) 14px;
    font-size: var(--typography-button1-size, 1rem);
  `,
  lg: css`
    padding: var(--spacing-l) var(--spacing-xl);
    font-size: 1.125rem;
  `,
};

const variantStyles = {
  primary: css`
    background: var(--colors-main-primary);
    color: var(--colors-text-on-primary);
    border: 1px solid transparent;
  `,
  secondary: css`
    background: var(--colors-background-paper);
    color: var(--colors-text-on-background);
    border: 1px solid var(--colors-primary-100);
  `,
  tertiary: css`
    background: transparent;
    color: var(--colors-main-primary);
    border: 1px solid transparent;
  `,
  ghost: css`
    background: transparent;
    color: var(--colors-text-on-background);
    border: 1px dashed transparent;
  `,
};

export const ButtonRoot = styled.button<StyledProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: 6px;
  cursor: pointer;
  transition:
    background 120ms ease,
    box-shadow 120ms ease,
    opacity 120ms ease;
  user-select: none;
  white-space: nowrap;
  ${(p) => sizeStyles[p.$size]}
  ${(p) => variantStyles[p.$variant]}
  ${(p) =>
    p.$fullWidth &&
    css`
      width: 100%;
    `}
  ${(p) =>
    p.$isDisabled &&
    css`
      opacity: 0.6;
      cursor: not-allowed;
    `}
  ${(p) =>
    p.$loading &&
    css`
      pointer-events: none;
    `}

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px var(--shadow-02dp);
  }
`;

export const ButtonContent = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;

export const ButtonIcon = styled.span<{ $position: "start" | "end" }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  line-height: 0;
`;

export default ButtonRoot;
