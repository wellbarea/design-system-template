import { Button } from "src/atoms/buttons";
import React from "react";
import {
  HeaderRoot,
  HeaderLeft,
  LogoButton,
  Nav,
  NavList,
  NavItem,
  NavLink,
  NavButton,
  HeaderActions,
} from "./styles";

export interface NavItem {
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface HeaderProps {
  /** Optional logo element (image or component) */
  logo?: React.ReactNode;
  /** Navigation links shown in the header */
  navItems?: NavItem[];
  /** Action elements (buttons, icons) shown on the right */
  actions?: React.ReactNode;
  /** If true, header becomes sticky at the top */
  sticky?: boolean;
  /** Visual variant (affects background/color tokens) */
  variant?: "default" | "transparent" | "inverse";
  /** Fixed header height in px */
  height?: number;
  /** Click handler for the logo */
  onLogoClick?: () => void;
}

export function Header({
  logo,
  navItems = [],
  actions,
  sticky = false,
  variant = "default",
  height = 64,
  onLogoClick,
}: HeaderProps): React.ReactElement {
  return (
    <HeaderRoot $height={height} $sticky={sticky} $variant={variant}>
      <HeaderLeft>
        {onLogoClick ? (
          <LogoButton aria-label="Home" onClick={onLogoClick} type="button">
            {logo ?? <strong>Brand</strong>}
          </LogoButton>
        ) : (
          <div>{logo ?? <strong>Brand</strong>}</div>
        )}
        <Nav>
          <NavList>
            {navItems.map((item) => (
              <NavItem key={item.href ?? item.label}>
                {item.href ? (
                  <NavLink href={item.href} onClick={item.onClick}>
                    {item.label}
                  </NavLink>
                ) : (
                  <NavButton onClick={item.onClick} type="button">
                    {item.label}
                  </NavButton>
                )}
              </NavItem>
            ))}
          </NavList>
        </Nav>
      </HeaderLeft>

      <HeaderActions>{actions ?? <Button>Login</Button>}</HeaderActions>
    </HeaderRoot>
  );
}
