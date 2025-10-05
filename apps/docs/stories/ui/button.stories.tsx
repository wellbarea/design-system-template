import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "@design-system/ui";

const meta: Meta<typeof Button> = {
  title: "ATOMS/Button",
  component: Button,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Button primário usado para ações principais. Aceita props como `children`, `type`, `onClick`, `disabled`, `variant` e `size`. Use o `args` abaixo para ver variações.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    type: {
      control: { type: "select" },
      options: ["button", "submit", "reset"],
    },
    children: { control: "text" },
    variant: {
      control: { type: "select" },
      options: ["primary", "secondary", "tertiary"],
    },
    size: {
      control: { type: "select" },
      options: ["sm", "md", "lg"],
    },
  },
};

export default meta;

type Story = StoryObj<typeof Button>;

/*
 *👇 Render functions are a framework specific feature to allow you control on how the component renders.
 * See https://storybook.js.org/docs/react/api/csf
 * to learn how to use render functions.
 */
export const Primary: Story = {
  render: (props) => (
    <Button
      {...props}
      onClick={(): void => {
        alert("Hello from Turborepo!");
      }}
    >
      {props.children}
    </Button>
  ),
  name: "Button",
  args: {
    children: "Hello",
    type: "button",
    variant: "primary",
    size: "md",
    style: {},
  },
};
