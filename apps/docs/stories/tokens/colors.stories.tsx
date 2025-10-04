import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import allColorsRaw from "@design-system/tokens/src/primitives/colors.json";
import {
  Section,
  CategoryTitle,
  ItemGrid as Grid,
  Card,
  Swatch,
  Info,
  Name,
  Value as Hex,
  VarLabel,
} from "./styled";

function ColorBox(): JSX.Element {
  return (
    <>
      {Object.entries(allColorsRaw.colors).map(([category, data]) => {
        const colorData = data as Record<string, { $value: string }>;

        return (
          <Section key={category}>
            <CategoryTitle>{category}</CategoryTitle>

            <Grid>
              {Object.entries(colorData).map(([name, item]) => (
                <Card key={name}>
                  <Swatch $color={item.$value} aria-hidden />
                  <Info>
                    <Name>{name}</Name>
                    <Hex>{item.$value}</Hex>
                    <VarLabel>{`var(--colors-${category}-${name})`}</VarLabel>
                  </Info>
                </Card>
              ))}
            </Grid>
          </Section>
        );
      })}
    </>
  );
}

const meta: Meta<typeof ColorBox> = {
  title: "TOKENS/Colors",
  component: ColorBox,
  parameters: {
    layout: "padded",
  },
};

export default meta;

type Story = StoryObj<typeof ColorBox>;

export const Colors: Story = {
  render: () => <ColorBox />,
};
