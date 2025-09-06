import { styled } from "styled-components";

export const DefaultLayoutRoot = styled.div<{
  $background?: string;
  $theme?: "light" | "dark";
}>`
  background: ${(p) => p.$background ?? "transparent"};
  min-height: 100vh;
  color: ${(p) =>
    p.$theme === "dark"
      ? "var(--colors-text-on-primary, #ffffff)"
      : "var(--colors-text-on-background)"};
`;

export const Main = styled.main<{ $padding: string; $maxWidth: string }>`
  padding: ${(p) => p.$padding};
  max-width: ${(p) => p.$maxWidth};
  margin: 0 auto;
`;

export const Footer = styled.footer`
  padding: var(--spacing-l);
  text-align: center;
`;

export default DefaultLayoutRoot;
