import { styled, css } from "styled-components";

export const CardRoot = styled.div<{
  $padding: number;
  $isInteractive: boolean;
  $boxShadow?: string | undefined;
  $bg?: string | undefined;
}>`
  border: 1px solid var(--colors-background-divider, rgba(0, 0, 0, 0.06));
  padding: ${(p) => `calc(${p.$padding}px)`};
  border-radius: 8px;
  max-width: 320px;
  background: ${(p) => p.$bg ?? "var(--colors-background-paper)"};
  box-shadow: ${(p) => p.$boxShadow ?? "none"};
  ${(p) =>
    p.$isInteractive &&
    css`
      cursor: pointer;
      transition:
        box-shadow 120ms ease,
        transform 120ms ease;
      &:hover {
        transform: translateY(-2px);
        box-shadow: var(--shadow-02dp);
      }
    `}
`;

export const CardHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const CardTitle = styled.h3`
  margin: 0;
  color: var(--colors-text-on-background);
`;

export const CardDescription = styled.p`
  margin: var(--spacing-s) 0 0;
  color: var(--colors-text-on-background-medium);
`;

export const CardAction = styled.div`
  margin-top: 12px;
`;

export default CardRoot;
