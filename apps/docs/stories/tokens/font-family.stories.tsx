import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import allFFRaw from "@design-system/tokens/src/primitives/font-family.json";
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

function FontFamilyBox(): JSX.Element {
  return (
    <Section>
      <CategoryTitle>Font Family</CategoryTitle>

      <Grid>
        {Object.entries(allFFRaw.fontFamily).map(([name, data]) => {
          return (
            <Card key={name}>
              <Sample $family={data.$value}>
                The quick brown fox jumps over the lazy dog.
              </Sample>
              <Name>{name}</Name>
              <Value>{data.$value}</Value>
              <VarLabel>{`var(--font-family-${name})`}</VarLabel>
            </Card>
          );
        })}
      </Grid>
    </Section>
  );
}

const meta: Meta<typeof FontFamilyBox> = {
  title: "TOKENS/Font Family",
  component: FontFamilyBox,
  parameters: {
    layout: "padded",
  },
};

export default meta;

type Story = StoryObj<typeof FontFamilyBox>;

export const FontFamily: Story = { render: () => <FontFamilyBox /> };
