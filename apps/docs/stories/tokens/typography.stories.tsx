import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import allTypographyRaw from "@design-system/tokens/src/primitives/typography.json";
import {
  Section,
  CategoryTitle,
  Grid,
  Card,
  Sample,
  Info,
  Name,
  Value,
  VarLabel,
  GridTypography,
  CardTypography,
} from "./styled";

function TypographyBox(): JSX.Element {
  return (
    <Section>
      <CategoryTitle>Typography</CategoryTitle>
      <GridTypography>
        {Object.entries(allTypographyRaw.typography).map(([name, data]) => {
          const token = data as any;
          const size = token.size?.$value ?? "16px";
          const lineHeight = token.lineHeight?.$value ?? "24px";

          return (
            <CardTypography key={name}>
              <Sample $lineHeight={lineHeight} $size={size}>
                The quick brown fox jumps over the lazy dog.
              </Sample>
              <VarLabel>{`var(--typography-${name})`}</VarLabel>
            </CardTypography>
          );
        })}
      </GridTypography>
    </Section>
  );
}

const meta: Meta<typeof TypographyBox> = {
  title: "TOKENS/Typography",
  component: TypographyBox,
  parameters: {
    layout: "padded",
  },
};

export default meta;

type Story = StoryObj<typeof TypographyBox>;

export const Typography: Story = { render: () => <TypographyBox /> };
