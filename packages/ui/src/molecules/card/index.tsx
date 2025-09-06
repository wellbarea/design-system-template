import React from "react";
import { Button } from "src/atoms/buttons";
import type { ColorType } from "@design-system/tokens/src/types";
import {
  CardRoot,
  CardHeader,
  CardTitle,
  CardDescription,
  CardAction,
} from "./styles";

export interface CardProps {
  title: string;
  description?: string;
  onAction?: () => void;
  href?: string;
  color?: ColorType;
  size?: "small" | "medium" | "large";
  shadow?: boolean;
  isInteractive?: boolean;
  icon?: React.ReactNode;
}

export function Card({
  title,
  description,
  onAction,
  href,
  color,
  size = "medium",
  shadow = false,
  isInteractive = false,
  icon,
}: CardProps): React.ReactElement {
  let padding = 16;

  if (size === "small") padding = 12;
  if (size === "large") padding = 24;

  const boxShadow = shadow ? "var(--shadow-02dp)" : undefined;

  const content = (
    <CardRoot
      $bg={color}
      $boxShadow={boxShadow}
      $isInteractive={Boolean(isInteractive)}
      $padding={padding}
    >
      <CardHeader>
        {icon ? <div>{icon}</div> : null}
        <div>
          <CardTitle>{title}</CardTitle>
          {description ? (
            <CardDescription>{description}</CardDescription>
          ) : null}
        </div>
      </CardHeader>
      {onAction ? (
        <CardAction>
          <Button onClick={onAction}>{href ? "Open" : "Action"}</Button>
        </CardAction>
      ) : null}
    </CardRoot>
  );

  if (href) {
    return (
      <a
        href={href}
        style={{ textDecoration: "none", display: "inline-block" }}
      >
        {content}
      </a>
    );
  }

  return content;
}
