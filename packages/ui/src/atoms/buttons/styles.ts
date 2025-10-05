import { styled, css } from "styled-components";

interface StyledProps {
  $variant: "primary" | "secondary" | "tertiary";
  $size: "sm" | "md" | "lg";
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
    color: var(--colors-neutral-50);
  `,
  secondary: css`
    background: var(--colors-main-secondary);
    color: var(--colors-neutral-50);
  `,
  tertiary: css`
    background: transparent;
    color: var(--colors-main-primary);
  `,
};

export const ButtonRoot = styled.button<StyledProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  transition:
    background 120ms ease,
    box-shadow 120ms ease,
    opacity 120ms ease;
  user-select: none;
  white-space: nowrap;

  ${(p) => sizeStyles[p.$size]}

  ${(p) => variantStyles[p.$variant]}
`;

export const ButtonContent = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;

export default ButtonRoot;
