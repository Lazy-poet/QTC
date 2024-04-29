import type { Preview } from "@storybook/react";
import "../packages/ui/dist/index.css";
import "../apps/qtc-new/styles/index.css";
import { withThemeDecorator } from "./decorators";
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

export const decorators = [withThemeDecorator];

export default preview;
