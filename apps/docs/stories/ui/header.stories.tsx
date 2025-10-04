import type { Meta, StoryObj } from "@storybook/react";
import { Header, type HeaderProps } from "@design-system/ui";
import { Button } from "@design-system/ui";

const meta: Meta<typeof Header> = {
  title: "ORGANISMS/Header",
  component: Header,
  parameters: { controls: { expanded: true }, layout: "centered" },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Header>;

export const Default: Story = {
  render: (props: Partial<HeaderProps>) => <Header {...props} />,
  args: {
    logo: <strong>Brand</strong>,
    navItems: [],
    sticky: false,
    variant: "default",
    height: 64,
  },
};

export const WithNav: Story = {
  render: (props: Partial<HeaderProps>) => (
    <Header
      {...props}
      logo={<strong>Brand</strong>}
      navItems={[
        { label: "Home", href: "/" },
        { label: "About", href: "/about" },
      ]}
    />
  ),
};

export const Sticky: Story = {
  render: (props: Partial<HeaderProps>) => (
    <Header logo={<strong>Brand</strong>} sticky {...props} />
  ),
  args: {
    sticky: true,
  },
};

export const Transparent: Story = {
  render: (props: Partial<HeaderProps>) => (
    <Header logo={<strong>Brand</strong>} variant="transparent" {...props} />
  ),
};

export const CustomActions: Story = {
  render: (props: Partial<HeaderProps>) => (
    <Header
      actions={<Button>Sign in</Button>}
      logo={<strong>Brand</strong>}
      navItems={[{ label: "Docs", href: "/docs" }]}
      {...props}
    />
  ),
};
