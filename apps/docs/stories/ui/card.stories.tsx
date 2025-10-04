import type { Meta, StoryObj } from "@storybook/react";
import { Card, type CardProps } from "@design-system/ui";
import { Icon } from "@design-system/icons";

const meta: Meta<typeof Card> = {
  title: "MOLECULES/Card",
  component: Card,
  parameters: {
    controls: { expanded: true },
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Card>;

export const Default: Story = {
  render: (props: Partial<CardProps>) => (
    <Card description="This is a simple card." title="Card title" {...props} />
  ),
  args: {
    description: "This is a simple card.",
    isInteractive: false,
    shadow: false,
    size: "medium",
    title: "Card title",
  },
};

export const Interactive: Story = {
  render: (props: Partial<CardProps>) => (
    <Card
      description="Clicking the action triggers a callback"
      onAction={() => {
        // demo callback
        // eslint-disable-next-line no-console -- demo
        console.log("Card action clicked");
      }}
      title="Interactive card"
      {...props}
    />
  ),
  args: {
    isInteractive: true,
    shadow: true,
  },
};

export const WithLink: Story = {
  render: (props: Partial<CardProps>) => (
    <Card
      description="This card links to example.com"
      href="https://example.com"
      title="Card link"
      {...props}
    />
  ),
};

export const Sizes: Story = {
  render: (props: Partial<CardProps>) => (
    <div style={{ display: "grid", gap: 16 }}>
      <Card {...props} size="small" title="Small" />
      <Card {...props} size="medium" title="Medium" />
      <Card {...props} size="large" title="Large" />
    </div>
  ),
};

export const WithIcon: Story = {
  render: (props: Partial<CardProps>) => (
    <Card
      description="Icon on the left"
      icon={<Icon name="star-full" />}
      title="Card with icon"
      {...props}
    />
  ),
};
