import type { Meta, StoryObj } from "@storybook/react";
import { Header, type HeaderProps } from "@design-system/ui";

const meta: Meta<typeof Header> = {
  title: "ORGANISMS/Header",
  component: Header,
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
    variant: {
      control: { type: "select" },
      options: ["default", "inverse"],
    },
  },
};

export default meta;

type Story = StoryObj<typeof Header>;

export const Default: Story = {
  render: (props: Partial<HeaderProps>) => <Header {...props} />,
  args: {
    variant: "default",
  },
};

export const Inverse: Story = {
  render: (props: Partial<HeaderProps>) => (
    <Header variant="inverse" {...props} />
  ),
};
