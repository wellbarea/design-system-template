import { styled } from "styled-components";

export const CardRoot = styled.div<{
  $boxShadow?: string | undefined;
}>`
  border: 1px solid rgba(0, 0, 0, 0.06);
  padding: 16px;
  border-radius: 8px;

  width: 500px;

  background: var(--colors-background-paper);
  box-shadow: ${(p) => p.$boxShadow ?? "none"};
`;

export const CardHeader = styled.div`
  display: flex;
  flex-direction: column;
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
