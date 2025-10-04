import type { Meta, StoryObj } from "@storybook/react";
import { DefaultLayout, type DefaultLayoutProps } from "@design-system/ui";
import { Card } from "@design-system/ui";

const meta: Meta<typeof DefaultLayout> = {
  title: "TEMPLATES/Layout",
  component: DefaultLayout,
  parameters: { controls: { expanded: true }, layout: "centered" },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof DefaultLayout>;

export const Playground: Story = {
  render: (props: Partial<DefaultLayoutProps>) => (
    <DefaultLayout {...props}>
      <div style={{ padding: 20 }}>
        <Card description="Content inside layout" title="Page content" />
      </div>
    </DefaultLayout>
  ),
  args: {
    containerWidth: "1000px",
    padding: 24,
    showFooter: true,
    siteTitle: "Design System",
    theme: "light",
  },
};

export const DarkTheme: Story = {
  render: (props: Partial<DefaultLayoutProps>) => (
    <DefaultLayout {...props} theme="dark">
      <div style={{ padding: 20 }}>
        <Card description="Dark theme content" title="Dark page" />
      </div>
    </DefaultLayout>
  ),
};

export const NoFooter: Story = {
  render: (props: Partial<DefaultLayoutProps>) => (
    <DefaultLayout {...props} showFooter={false}>
      <div style={{ padding: 20 }}>
        <Card description="Footer hidden" title="No footer" />
      </div>
    </DefaultLayout>
  ),
};

export const CustomHeader: Story = {
  render: (props: Partial<DefaultLayoutProps>) => (
    <DefaultLayout
      {...props}
      header={{ navItems: [{ label: "Home", href: "/" }], sticky: false }}
    >
      <div style={{ padding: 20 }}>
        <Card description="Header overridden" title="Custom header" />
      </div>
    </DefaultLayout>
  ),
};
