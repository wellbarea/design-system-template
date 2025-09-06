import { styled } from "styled-components";

export const HeaderRoot = styled.header<{
  $sticky: boolean;
  $height: number;
  $variant: "default" | "transparent" | "inverse";
}>`
  position: ${(p) => (p.$sticky ? "sticky" : "static")};
  top: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 var(--spacing-l);
  height: ${(p) => `calc(${p.$height}px)`};
  background: ${(p) => {
    switch (p.$variant) {
      case "transparent":
        return "var(--colors-background-transparent)";
      case "inverse":
        return "var(--colors-primary-700)";
      default:
        return "var(--colors-background-paper)";
    }
  }};
  color: ${(p) =>
    p.$variant === "inverse"
      ? "var(--colors-text-on-primary)"
      : "var(--colors-text-on-background)"};
  box-shadow: ${(p) =>
    p.$sticky ? `0 1px 0 var(--colors-background-divider)` : "none"};
  z-index: ${(p) => (p.$sticky ? 50 : "auto")};
`;

export const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: var(--spacing-l);
`;

export const LogoButton = styled.button`
  background: transparent;
  border: none;
  padding: 0;
  cursor: pointer;
  color: inherit;
`;

export const Nav = styled.nav``;

export const NavList = styled.ul`
  display: flex;
  gap: var(--spacing-m);
  list-style: none;
  margin: 0;
  padding: 0;
`;

export const NavItem = styled.li``;

export const NavLink = styled.a`
  color: inherit;
  text-decoration: none;
`;

export const NavButton = styled.button`
  background: transparent;
  border: none;
  color: inherit;
  cursor: pointer;
`;

export const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: var(--spacing-m);
`;

export default HeaderRoot;
