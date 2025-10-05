import { styled } from "styled-components";

export const DefaultLayoutRoot = styled.div<{
  $theme: "light" | "dark";
}>`
  width: 100%;
  height: 300px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background: ${(p) =>
    p.$theme === "dark"
      ? "var(--colors-neutral-900)"
      : "var(--colors-neutral-50)"};
  color: ${(p) =>
    p.$theme === "dark"
      ? "var(--colors-neutral-50)"
      : "var(--colors-neutral-900)"};
`;

export const Footer = styled.footer`
  padding: var(--spacing-l);
  text-align: center;
`;
