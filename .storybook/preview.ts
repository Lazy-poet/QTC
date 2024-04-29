import type { Preview } from "@storybook/react";
import "../packages/ui/dist/index.css";
import "../apps/qtc-new/styles/index.css";
import { ThemeDecorator } from "./themeDecorator";
import { INITIAL_VIEWPORTS } from "@storybook/addon-viewport";

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    viewport: { viewports: INITIAL_VIEWPORTS },
    docs: {
      toc: true,
    },
  },
};

export const decorators = [ThemeDecorator];

export default preview;
