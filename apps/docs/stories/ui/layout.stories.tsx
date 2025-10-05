import type { Meta, StoryObj } from "@storybook/react";
import { DefaultLayout, type DefaultLayoutProps } from "@design-system/ui";
import { Card } from "@design-system/ui";

const meta: Meta<typeof DefaultLayout> = {
  title: "TEMPLATES/Layout",
  component: DefaultLayout,
  parameters: {
    controls: { expanded: true },
    layout: "centered",
    docs: {
      description: {
        component:
          "Layout padrão para páginas do Design System. Props disponíveis:\n- `children: React.ReactNode` — conteúdo principal da página.\n- `theme?: 'light' | 'dark'` — seleciona tema claro ou escuro.\n- `showFooter?: boolean` — exibe ou oculta o footer.\n- `siteTitle?: string` — título do site usado no footer e valores padrão.\nUse os controles/args abaixo para testar variações.",
      },
    },
  },
  argTypes: {
    children: { control: false },
    theme: { control: { type: "select" }, options: ["light", "dark"] },
    showFooter: { control: "boolean" },
    siteTitle: { control: "text" },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof DefaultLayout>;

export const DarkTheme: Story = {
  render: (props: Partial<DefaultLayoutProps>) => (
    <DefaultLayout {...props}>
      <div style={{ padding: 20 }}>
        <Card description="Dark theme content" title="Dark page" />
      </div>
    </DefaultLayout>
  ),
};
