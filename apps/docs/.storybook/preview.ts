import type { Preview } from "@storybook/react";
import { INITIAL_VIEWPORTS } from "@storybook/addon-viewport";

import "@design-system/reset-css/dist/index.css";
import "@design-system/icons/styles.css";
import "@design-system/tokens/dist/variables.css";

const preview: Preview = {
  parameters: {
    options: {
      storySort: {
        order: ["TOKENS", "ATOMS", "MOLECULES", "ORGANISMS", "TEMPLATES", "*"],
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
      docs: {
        source: {
          language: "tsx",
        },
      },
    },
    backgrounds: {
      default: "light",
      values: [
        { name: "light", value: "#ffffff" },
        { name: "dark", value: "#333333" },
      ],
    },
    viewport: {
      viewports: INITIAL_VIEWPORTS,
    },
  },
};

export default preview;
