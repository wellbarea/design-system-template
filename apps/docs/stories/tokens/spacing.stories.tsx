import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import allSpacingRaw from "@design-system/tokens/src/primitives/spacing.json";
import {
  Section,
  CategoryTitle,
  Grid,
  Card,
  Bar,
  Info,
  Name,
  Value,
  VarLabel,
} from "./styled";

function SpacingBox(): JSX.Element {
  return (
    <Section>
      <CategoryTitle>Spacing</CategoryTitle>

      <Grid>
        {Object.entries(allSpacingRaw.spacing).map(([name, data]) => {
          const value = (data as any).$value ?? "0";
          return (
            <Card key={name}>
              <Bar $h={value} aria-hidden />
              <Name>{name}</Name>
              <Value>{value}</Value>
              <VarLabel>{`var(--spacing-${name})`}</VarLabel>
            </Card>
          );
        })}
      </Grid>
    </Section>
  );
}

const meta: Meta<typeof SpacingBox> = {
  title: "TOKENS/Spacing",
  component: SpacingBox,
  parameters: {
    layout: "padded",
  },
};

export default meta;

type Story = StoryObj<typeof SpacingBox>;

export const Spacing: Story = { render: () => <SpacingBox /> };
