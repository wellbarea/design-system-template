import type { Meta, StoryObj } from "@storybook/react";
import { Card, type CardProps } from "@design-system/ui";

const meta: Meta<typeof Card> = {
  title: "MOLECULES/Card",
  component: Card,
  parameters: {
    controls: { expanded: true },
    layout: "centered",
    docs: {
      description: {
        component:
          "Card componente para exibir conteúdo em bloco com título, descrição e opções visuais como sombra. Aceita props como `title`, `description`, `children`, `shadow` (boolean) e outras props de container. Use os `args` abaixo para ver variações e testar o conteúdo do `children`.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    title: { control: "text" },
    description: { control: "text" },
    shadow: { control: "boolean" },
  },
};

export default meta;

type Story = StoryObj<typeof Card>;

export const Default: Story = {
  render: (props: Partial<CardProps>) => (
    <Card
      description={props.description}
      title={props.title ?? "Card title"}
      shadow={Boolean(props.shadow)}
      {...props}
    />
  ),
  args: {
    title: "Card title",
    description: "This is a simple card.",
    shadow: false,
  },
};
