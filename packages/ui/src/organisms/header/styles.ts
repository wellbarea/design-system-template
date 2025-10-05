import { styled } from "styled-components";

export const HeaderRoot = styled.header<{
  $variant: "default" | "inverse";
}>`
  width: 500px;
  display: flex;
  justify-content: space-between;

  padding: var(--spacing-l);
  background: ${(p) => {
    switch (p.$variant) {
      case "inverse":
        return "var(--colors-background-transparent)";
      default:
        return "var(--colors-main-primary)";
    }
  }};
  color: ${(p) => {
    switch (p.$variant) {
      case "inverse":
        return "var(--colors-main-primary)";
      default:
        return "var(--colors-neutral-50)";
    }
  }};

  list-style: none;
`;

export const NavItem = styled.li``;
