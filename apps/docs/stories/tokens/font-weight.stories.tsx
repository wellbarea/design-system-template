import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import allFWRaw from "@design-system/tokens/src/primitives/font-weight.json";
import {
  Section,
  CategoryTitle,
  Grid,
  Card,
  Sample,
  Name,
  Value,
  VarLabel,
} from "./styled";

function FontWeightBox(): JSX.Element {
  return (
    <Section>
      <CategoryTitle>Font Weight</CategoryTitle>

      <Grid>
        {Object.entries(allFWRaw.fontWeight).map(([name, data]) => {
          const value = (data as any).$value;
          return (
            <Card key={name}>
              <Sample $weight={value}>{"The quick brown fox"}</Sample>
              <Name>{name}</Name>
              <Value>{String(value)}</Value>
              <VarLabel>{`var(--font-weight-${name})`}</VarLabel>
            </Card>
          );
        })}
      </Grid>
    </Section>
  );
}

const meta: Meta<typeof FontWeightBox> = {
  title: "TOKENS/Font Weight",
  component: FontWeightBox,
  parameters: {
    layout: "padded",
  },
};

export default meta;

type Story = StoryObj<typeof FontWeightBox>;

export const FontWeight: Story = { render: () => <FontWeightBox /> };
