import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import allShadowsRaw from "@design-system/tokens/src/primitives/shadown.json";
import {
  Section,
  CategoryTitle,
  ItemGrid as Grid,
  Item,
  Card,
  VarLabel,
  Box,
  Label,
} from "./styled";

function ShadowBox(): JSX.Element {
  const shadows = allShadowsRaw.shadow as Record<string, { $value: string }>;

  return (
    <Section>
      <CategoryTitle>Shadows</CategoryTitle>

      <Grid>
        {Object.entries(shadows).map(([name, shadow]) => (
          <Item key={name}>
            <Box style={{ boxShadow: shadow.$value }} />
            <Label>{name}</Label>
            <VarLabel>{`var(--shadow-${name})`}</VarLabel>
          </Item>
        ))}
      </Grid>
    </Section>
  );
}

const meta: Meta<typeof ShadowBox> = {
  title: "TOKENS/Shadows",
  component: ShadowBox,
  parameters: {
    layout: "padded",
  },
};

export default meta;

export const Shadows: StoryObj<typeof ShadowBox> = {
  render: () => <ShadowBox />,
};
