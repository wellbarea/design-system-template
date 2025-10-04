import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Icon } from "@design-system/icons";
import ICON_NAMES from "@design-system/icons/src/types";
import { Grid, Cell, Label } from "./styled";

const meta: Meta<typeof Icon> = {
  title: "TOKENS/Icons",
  component: Icon,
  parameters: {
    layout: "padded",
  },
};

export default meta;

type Story = StoryObj<typeof Icon>;

export const Icons: Story = {
  render: (args) => (
    <Grid>
      {ICON_NAMES.map((name) => (
        <Cell key={name}>
          <Icon name={name as any} size={args.size} color={args.color} />
          <Label>{name}</Label>
        </Cell>
      ))}
    </Grid>
  ),
  args: {
    size: 28,
    color: "currentColor",
  },
};
