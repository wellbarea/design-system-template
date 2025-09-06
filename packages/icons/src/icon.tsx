import React from "react";
import { IconName } from "./types";

import "../styles.css";

type IconProps = {
  name: IconName;
  size?: number;
  color?: string;
};

export const Icon: React.FC<IconProps> = ({
  name,
  size = 24,
  color = "currentColor",
}) => {
  return (
    <i
      className={`icon-${name}`}
      style={{
        fontSize: size,
        color,
        display: "inline-block",
        lineHeight: 1,
      }}
    />
  );
};
