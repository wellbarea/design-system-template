import React from "react";
import { CardRoot, CardHeader, CardTitle, CardDescription } from "./styles";

export interface CardProps {
  title: string;
  description?: string;
  shadow?: boolean;
}

export function Card({
  title,
  description,
  shadow = false,
}: CardProps): React.ReactElement {
  const boxShadow = shadow ? "var(--shadow-02dp)" : undefined;

  const content = (
    <CardRoot $boxShadow={boxShadow}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>

        {description ? <CardDescription>{description}</CardDescription> : null}
      </CardHeader>
    </CardRoot>
  );

  return content;
}
