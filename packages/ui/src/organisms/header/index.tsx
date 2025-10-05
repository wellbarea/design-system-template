import React from "react";
import { HeaderRoot, NavItem } from "./styles";

export interface HeaderProps {
  /** Visual variant (affects background/color tokens) */
  variant?: "default" | "inverse";
}

export function Header({
  variant = "default",
}: HeaderProps): React.ReactElement {
  return (
    <HeaderRoot $variant={variant}>
      <NavItem>Teste</NavItem>
      <NavItem>Teste</NavItem>
      <NavItem>Teste</NavItem>
      <NavItem>Teste</NavItem>
      <NavItem>Teste</NavItem>
    </HeaderRoot>
  );
}
